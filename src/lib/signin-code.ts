import 'server-only'
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto'

/**
 * Emailed six-digit sign-in codes.
 *
 * Six digits is a million possibilities, which is safe only because of the
 * limits around it: a code lives ten minutes, five wrong guesses burn it, and
 * lib/auth-mail-guard.ts caps how many can be sent to one inbox. Together
 * that is at most 25 guesses a day against a million.
 */

export const CODE_TTL_MS = 10 * 60_000
export const MAX_CODE_ATTEMPTS = 5

export function newSignInCode(): string {
  return randomInt(0, 1_000_000).toString().padStart(6, '0')
}

/**
 * HMAC with AUTH_SECRET rather than a plain hash: a plain SHA-256 of six
 * digits is reversed by trying all million, so a leaked database would leak
 * live codes. Bound to the user id so a code is only ever good for one account.
 */
export function hashSignInCode(userId: string, code: string): string {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error('AUTH_SECRET is not set')
  return createHmac('sha256', secret).update(`${userId}:${code}`).digest('hex')
}

export function codeMatches(userId: string, code: string, storedHash: string): boolean {
  const a = Buffer.from(hashSignInCode(userId, code), 'hex')
  const b = Buffer.from(storedHash, 'hex')
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Accepts "123 456" or "123-456" as typed or pasted; null if not six digits. */
export function normalizeCode(input: string): string | null {
  const digits = input.replace(/[\s-]/g, '')
  return /^\d{6}$/.test(digits) ? digits : null
}
