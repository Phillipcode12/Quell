import { describe, expect, it } from 'vitest'
import {
  AUTH_MAIL_LIMITS,
  MIN_ACCOUNT_AGE_MS,
  REGISTRATION_LIMITS,
  authMailDecision,
  canonicalEmail,
  registrationDecision,
  type AuthMailCounts,
} from './auth-mail-guard'

const NOW = new Date('2026-12-01T12:00:00Z')
const ago = (ms: number) => new Date(NOW.getTime() - ms)
const NONE: AuthMailCounts = { addressLastHour: 0, addressLastDay: 0, siteLastHour: 0, siteLastDay: 0 }
const CUSTOMER = { hasPaidOrder: true, isAdmin: false, counts: NONE, now: NOW }

describe('the September chain', () => {
  it('refuses an account with no order, however old', () => {
    // The bot can register any address but cannot pay for an order under it.
    expect(
      authMailDecision({ ...CUSTOMER, hasPaidOrder: false, accountCreatedAt: ago(30 * 86_400_000) }),
    ).toEqual({ send: false, reason: 'no-order' })
  })

  it('allows an admin with no orders', () => {
    expect(
      authMailDecision({ ...CUSTOMER, hasPaidOrder: false, isAdmin: true, accountCreatedAt: ago(86_400_000) }),
    ).toEqual({ send: true })
  })

  it('refuses right up to the age limit and allows immediately after', () => {
    expect(
      authMailDecision({ ...CUSTOMER, accountCreatedAt: ago(MIN_ACCOUNT_AGE_MS - 1000) }),
    ).toEqual({ send: false, reason: 'account-too-new' })
    expect(authMailDecision({ ...CUSTOMER, accountCreatedAt: ago(MIN_ACCOUNT_AGE_MS + 1000) })).toEqual({
      send: true,
    })
  })

  it('refuses an account dated in the future', () => {
    expect(authMailDecision({ ...CUSTOMER, accountCreatedAt: new Date(NOW.getTime() + 86_400_000) }).send).toBe(
      false,
    )
  })

  it('says no-account when there is none', () => {
    expect(authMailDecision({ ...CUSTOMER, accountCreatedAt: null })).toEqual({
      send: false,
      reason: 'no-account',
    })
  })
})

describe('the limits', () => {
  const old = ago(30 * 86_400_000)

  it('stops at the per-inbox hourly and daily limits', () => {
    for (const counts of [
      { ...NONE, addressLastHour: AUTH_MAIL_LIMITS.perAddressPerHour },
      { ...NONE, addressLastDay: AUTH_MAIL_LIMITS.perAddressPerDay },
    ]) {
      expect(authMailDecision({ ...CUSTOMER, accountCreatedAt: old, counts })).toEqual({
        send: false,
        reason: 'address-limit',
      })
    }
    expect(
      authMailDecision({
        ...CUSTOMER,
        accountCreatedAt: old,
        counts: { ...NONE, addressLastHour: AUTH_MAIL_LIMITS.perAddressPerHour - 1 },
      }).send,
    ).toBe(true)
  })

  it('stops the whole site at its limits, admins included', () => {
    for (const counts of [
      { ...NONE, siteLastHour: AUTH_MAIL_LIMITS.sitePerHour },
      { ...NONE, siteLastDay: AUTH_MAIL_LIMITS.sitePerDay },
    ]) {
      expect(authMailDecision({ ...CUSTOMER, isAdmin: true, accountCreatedAt: old, counts })).toEqual({
        send: false,
        reason: 'site-limit',
      })
    }
  })

  it('caps sign-ups site-wide', () => {
    expect(registrationDecision({ createdLastHour: 0, createdLastDay: 0 })).toEqual({ allow: true })
    expect(registrationDecision({ createdLastHour: REGISTRATION_LIMITS.sitePerHour, createdLastDay: 0 }).allow).toBe(
      false,
    )
    expect(registrationDecision({ createdLastHour: 0, createdLastDay: REGISTRATION_LIMITS.sitePerDay }).allow).toBe(
      false,
    )
  })
})

describe('canonicalEmail', () => {
  it('folds Gmail dot and plus variants into one inbox', () => {
    expect(canonicalEmail('Jane.Doe+shop@gmail.com')).toBe('janedoe@gmail.com')
    expect(canonicalEmail('j.a.n.e.doe@googlemail.com')).toBe('janedoe@gmail.com')
  })

  it('keeps dots elsewhere but strips plus tags', () => {
    expect(canonicalEmail('first.last+x@example.com')).toBe('first.last@example.com')
  })

  it('leaves odd input alone rather than throwing', () => {
    expect(canonicalEmail('not-an-email')).toBe('not-an-email')
  })
})
