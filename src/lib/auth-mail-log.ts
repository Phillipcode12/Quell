import 'server-only'
import { prisma } from '@/lib/db'
import type { User } from '@/generated/prisma/client'
import { adminEmails, isAdminEmail } from '@/lib/admin'
import { sendSecurityAlertEmail } from '@/lib/email'
import {
  ALERT_EVERY_MS,
  WINDOWS,
  authMailDecision,
  canonicalEmail,
  registrationDecision,
  type AuthMailDecision,
} from '@/lib/auth-mail-guard'

/**
 * The database side of lib/auth-mail-guard.ts: counting what was sent,
 * recording each send, and telling an admin when a limit is reached.
 */

const PAID = ['paid', 'shipped']

/** Advisory-lock id for claimAuthMail; any constant unused elsewhere. */
const AUTH_MAIL_LOCK = 7_253_001

export type AuthMailKind = 'reset' | 'signin-code'

/** The guard's answer, plus 'busy': another request held the lock. */
export type ClaimDecision = AuthMailDecision | { send: false; reason: 'busy' }

/**
 * Decides whether `email` may be sent a reset link or sign-in code, and if so
 * records the send before returning.
 *
 * The count and the record happen inside one transaction holding a Postgres
 * advisory lock, so two requests can never both count "0 sent" and both go
 * out. It is a *try* lock: a request that arrives while another is mid-check
 * is refused on the spot (no email, same response) rather than queueing.
 * Queueing would hold a database connection per waiting request, and a flood
 * could then starve checkout of connections. A real person never sends two of
 * these in the same instant, so refusing the overlap costs nobody anything.
 *
 * Runs inside `after()` in the routes, so none of its timing reaches the
 * caller.
 *
 * Returns the user alongside the decision so the caller does not look it up
 * twice.
 */
export async function claimAuthMail(
  email: string,
  kind: AuthMailKind,
): Promise<{ user: User | null; decision: ClaimDecision }> {
  const emailKey = canonicalEmail(email)
  const sent = { kind: { in: ['reset', 'signin-code'] } }

  // Outside the lock: neither changes between requests in a way that matters,
  // and keeping the locked section short is the point.
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return { user: null, decision: { send: false, reason: 'no-account' } }
  const paidOrders = await prisma.order.count({
    where: { status: { in: PAID }, OR: [{ userId: user.id }, { email: user.email }] },
  })

  const result = await prisma.$transaction(async (tx) => {
    const lock = await tx.$queryRaw<{ locked: boolean }[]>`
      SELECT pg_try_advisory_xact_lock(${AUTH_MAIL_LOCK}) AS locked`
    if (!lock[0]?.locked) return null

    // Read after taking the lock, so the counts include every send that
    // finished before this one.
    const now = new Date()
    const hourAgo = new Date(now.getTime() - WINDOWS.hour)
    const dayAgo = new Date(now.getTime() - WINDOWS.day)
    const addressLastHour = await tx.authEmail.count({
      where: { ...sent, emailKey, createdAt: { gte: hourAgo } },
    })
    const addressLastDay = await tx.authEmail.count({
      where: { ...sent, emailKey, createdAt: { gte: dayAgo } },
    })
    const siteLastHour = await tx.authEmail.count({ where: { ...sent, createdAt: { gte: hourAgo } } })
    const siteLastDay = await tx.authEmail.count({ where: { ...sent, createdAt: { gte: dayAgo } } })

    const decision = authMailDecision({
      accountCreatedAt: user.createdAt,
      hasPaidOrder: paidOrders > 0,
      isAdmin: isAdminEmail(user.email),
      counts: { addressLastHour, addressLastDay, siteLastHour, siteLastDay },
      now,
    })

    if (decision.send) await tx.authEmail.create({ data: { kind, emailKey } })
    return { decision, siteLastHour, siteLastDay }
  })

  if (!result) {
    console.warn(`[auth-mail] ${kind} suppressed`, { emailKey, reason: 'busy' })
    return { user, decision: { send: false, reason: 'busy' } }
  }

  const { decision, siteLastHour, siteLastDay } = result

  if (!decision.send && decision.reason !== 'no-account') {
    // Invisible to the caller. Last time the chain ran for three days before
    // anyone noticed (§32), so the serious case also emails Phillip.
    console.warn(`[auth-mail] ${kind} suppressed`, { emailKey, reason: decision.reason })
    if (decision.reason === 'site-limit') {
      await alertAdmins(
        `The site-wide limit on password-reset and sign-in-code emails was reached ` +
          `(${siteLastHour} in the last hour, ${siteLastDay} in the last day). ` +
          `Further requests are being refused until the count drops.`,
      )
    }
  }

  return { user, decision }
}

/** Whether another account may be created now, site-wide. */
export async function claimRegistration(): Promise<boolean> {
  const now = Date.now()
  const [createdLastHour, createdLastDay] = await Promise.all([
    prisma.user.count({ where: { createdAt: { gte: new Date(now - WINDOWS.hour) } } }),
    prisma.user.count({ where: { createdAt: { gte: new Date(now - WINDOWS.day) } } }),
  ])
  const decision = registrationDecision({ createdLastHour, createdLastDay })
  if (decision.allow) return true

  console.warn('[register] site-wide limit reached', { createdLastHour, createdLastDay })
  await alertAdmins(
    `The site-wide limit on new accounts was reached (${createdLastHour} in the last ` +
      `hour, ${createdLastDay} in the last day). New sign-ups are being refused ` +
      `until the count drops.`,
  )
  return false
}

/**
 * Emails Phillip (see sendSecurityAlertEmail), at most once per ALERT_EVERY_MS however many times it is
 * called. Never throws: a failed alert must not break the request it rides on.
 */
async function alertAdmins(detail: string) {
  try {
    const since = new Date(Date.now() - ALERT_EVERY_MS)
    const recent = await prisma.authEmail.count({
      where: { kind: 'alert', createdAt: { gte: since } },
    })
    if (recent > 0) return
    await prisma.authEmail.create({ data: { kind: 'alert', emailKey: 'admins' } })
    await sendSecurityAlertEmail(detail, adminEmails())
  } catch (error) {
    console.error('[auth-mail] could not send the admin alert', error)
  }
}
