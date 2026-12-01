import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { codeMatches, hashSignInCode, newSignInCode, normalizeCode } from './signin-code'

describe('sign-in codes', () => {
  const saved = process.env.AUTH_SECRET
  beforeEach(() => {
    process.env.AUTH_SECRET = 'test-secret-for-codes'
  })
  afterEach(() => {
    process.env.AUTH_SECRET = saved
  })

  it('makes six digits, keeping leading zeros', () => {
    for (let i = 0; i < 200; i++) expect(newSignInCode()).toMatch(/^\d{6}$/)
  })

  it('matches only the right code for the right account', () => {
    const hash = hashSignInCode('user-a', '012345')
    expect(codeMatches('user-a', '012345', hash)).toBe(true)
    expect(codeMatches('user-a', '012346', hash)).toBe(false)
    expect(codeMatches('user-b', '012345', hash)).toBe(false)
  })

  it('depends on the secret', () => {
    const hash = hashSignInCode('user-a', '123456')
    process.env.AUTH_SECRET = 'a-different-secret'
    expect(codeMatches('user-a', '123456', hash)).toBe(false)
  })

  it('accepts spaces and dashes as typed, nothing else', () => {
    expect(normalizeCode('123 456')).toBe('123456')
    expect(normalizeCode('123-456')).toBe('123456')
    expect(normalizeCode('12345')).toBeNull()
    expect(normalizeCode('12345a')).toBeNull()
  })
})
