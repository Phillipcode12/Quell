import 'server-only'
import { prisma } from '@/lib/db'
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

export type AuthMailKind = 'reset' | 'signin-code'

/**
 * Decides whether `email` may be sent a reset link or sign-in code, and if so
 * records the send before returning, so concurrent requests count it.
 *
 * Returns the user alongside the decision so the caller does not look it up
 * twice.
 */
export async function claimAuthMail(email: string, kind: AuthMailKind) {
  const now = new Date()
  const emailKey = canonicalEmail(email)
  const hourAgo = new Date(now.getTime() - WINDOWS.hour)
  const dayAgo = new Date(now.getTime() - WINDOWS.day)
  const sent = { kind: { in: ['reset', 'signin-code'] } }

  const user = await prisma.user.findUnique({ where: { email } })

  const [addressLastHour, addressLastDay, siteLastHour, siteLastDay, paidOrders] =
    await Promise.all([
      prisma.authEmail.count({ where: { ...sent, emailKey, createdAt: { gte: hourAgo } } }),
      prisma.authEmail.count({ where: { ...sent, emailKey, createdAt: { gte: dayAgo } } }),
      prisma.authEmail.count({ where: { ...sent, createdAt: { gte: hourAgo } } }),
      prisma.authEmail.count({ where: { ...sent, createdAt: { gte: dayAgo } } }),
      user
        ? prisma.order.count({
            where: {
              status: { in: PAID },
              OR: [{ userId: user.id }, { email: user.email }],
            },
          })
        : Promise.resolve(0),
    ])

  const decision: AuthMailDecision = authMailDecision({
    accountCreatedAt: user?.createdAt ?? null,
    hasPaidOrder: paidOrders > 0,
    isAdmin: user ? isAdminEmail(user.email) : false,
    counts: { addressLastHour, addressLastDay, siteLastHour, siteLastDay },
    now,
  })

  if (decision.send) {
    await prisma.authEmail.create({ data: { kind, emailKey } })
  } else if (decision.reason !== 'no-account') {
    // Invisible to the caller. Last time the chain ran for three days before
    // anyone noticed (§32), so the serious cases also email an admin.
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
