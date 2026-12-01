/**
 * Who may be sent a password-reset link or a sign-in code, and how many
 * accounts may be created, before the site stops.
 *
 * Pure, so it can be tested directly. The routes gather the facts and act on
 * the answer; `lib/auth-mail-log.ts` does the counting.
 *
 * ### What it is defending against
 *
 * The September bot (§26, §32): register with a stranger's address, then ask
 * for a reset so quelldrop.com mails the stranger. Turnstile alone did not stop
 * it, because it bought solved tokens. Two things here do:
 *
 * 1. **Only an account that has bought something can be emailed.** A bot can
 *    register any address, but it cannot place a paid order under a
 *    stranger's email without paying for it. An account with no orders has
 *    nothing in it to recover, so a real person loses nothing: they can still
 *    sign in with their password, and buying has never needed an account.
 *    Admins (ADMIN_EMAILS) are always allowed, so Phillip and Ryan are never
 *    locked out.
 * 2. **Hard limits that count in the database**, per inbox and for the whole
 *    site, so even a hole in rule 1 can only send a handful of emails before
 *    it stops and alerts an admin. The old per-address limit lived in the
 *    in-memory rate limiter, which counts per Vercel instance and so was not
 *    really a limit.
 *
 * Every refusal is invisible to the caller: the routes answer identically
 * whatever this decides, so none of it reveals which addresses have accounts.
 */

/** A reset or code is never sent to an account younger than this (§32). */
export const MIN_ACCOUNT_AGE_MS = 60 * 60_000

/**
 * Limits on emails sent from public forms (resets and sign-in codes share
 * them). Generous for a shop this size: in its whole history the site has had
 * two real account holders. Raise them here if real customers ever hit them;
 * the admin alert will say when that happens.
 */
export const AUTH_MAIL_LIMITS = {
  perAddressPerHour: 3,
  perAddressPerDay: 5,
  sitePerHour: 10,
  sitePerDay: 20,
} as const

/** Limits on new accounts, counted across the whole site. */
export const REGISTRATION_LIMITS = {
  sitePerHour: 5,
  sitePerDay: 15,
} as const

/** Admin alerts are sent at most this often, so a flood is one email. */
export const ALERT_EVERY_MS = 6 * 60 * 60_000

const HOUR = 60 * 60_000
const DAY = 24 * HOUR
export const WINDOWS = { hour: HOUR, day: DAY } as const

/**
 * One key per real inbox. Gmail ignores dots and anything after a plus, and
 * the bot used exactly that to register one mailbox several times. Plus
 * addressing is stripped for every domain, since most providers support it.
 */
export function canonicalEmail(email: string): string {
  const lower = email.trim().toLowerCase()
  const at = lower.lastIndexOf('@')
  if (at < 1) return lower
  let local = lower.slice(0, at)
  let domain = lower.slice(at + 1)
  const plus = local.indexOf('+')
  if (plus > 0) local = local.slice(0, plus)
  if (domain === 'googlemail.com') domain = 'gmail.com'
  if (domain === 'gmail.com') local = local.replace(/\./g, '')
  return `${local}@${domain}`
}

export type AuthMailCounts = {
  addressLastHour: number
  addressLastDay: number
  siteLastHour: number
  siteLastDay: number
}

export type AuthMailDecision =
  | { send: true }
  | {
      send: false
      reason: 'no-account' | 'no-order' | 'account-too-new' | 'address-limit' | 'site-limit'
    }

export function authMailDecision(input: {
  /** Null when no account exists for the address. */
  accountCreatedAt: Date | null
  /** Has a paid or shipped order under this account or its email. */
  hasPaidOrder: boolean
  /** Listed in ADMIN_EMAILS. */
  isAdmin: boolean
  counts: AuthMailCounts
  now?: Date
}): AuthMailDecision {
  const { accountCreatedAt, hasPaidOrder, isAdmin, counts } = input
  const now = input.now ?? new Date()

  if (!accountCreatedAt) return { send: false, reason: 'no-account' }

  // The site-wide limit comes first: it is the one that triggers an alert, and
  // it applies to admins too, so a flood cannot hide behind an admin address.
  if (
    counts.siteLastHour >= AUTH_MAIL_LIMITS.sitePerHour ||
    counts.siteLastDay >= AUTH_MAIL_LIMITS.sitePerDay
  ) {
    return { send: false, reason: 'site-limit' }
  }

  if (
    counts.addressLastHour >= AUTH_MAIL_LIMITS.perAddressPerHour ||
    counts.addressLastDay >= AUTH_MAIL_LIMITS.perAddressPerDay
  ) {
    return { send: false, reason: 'address-limit' }
  }

  if (!hasPaidOrder && !isAdmin) return { send: false, reason: 'no-order' }

  const age = now.getTime() - accountCreatedAt.getTime()
  // A future-dated row (clock skew, a bad import) must not read as "very old".
  if (age < MIN_ACCOUNT_AGE_MS) return { send: false, reason: 'account-too-new' }

  return { send: true }
}

export type RegistrationDecision = { allow: true } | { allow: false; reason: 'site-limit' }

export function registrationDecision(counts: {
  createdLastHour: number
  createdLastDay: number
}): RegistrationDecision {
  if (
    counts.createdLastHour >= REGISTRATION_LIMITS.sitePerHour ||
    counts.createdLastDay >= REGISTRATION_LIMITS.sitePerDay
  ) {
    return { allow: false, reason: 'site-limit' }
  }
  return { allow: true }
}

/** Shown when the site-wide sign-up limit is reached. */
export const REGISTRATION_BUSY_MESSAGE =
  'We’re getting an unusual number of sign-ups right now, so new accounts are paused for a little while. You can still order as a guest; checkout does not need an account.'
