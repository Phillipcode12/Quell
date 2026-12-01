import { describe, expect, it } from 'vitest'
import { safeNextPath } from './safe-next'

describe('safeNextPath', () => {
  it('keeps same-site paths', () => {
    expect(safeNextPath('/orders?x=1')).toBe('/orders?x=1')
  })

  it('falls back to /account for anything that could leave the site', () => {
    for (const bad of [null, '', 'https://evil.com', '//evil.com', '/\\evil.com', '/\t/evil.com', 'evil.com']) {
      expect(safeNextPath(bad)).toBe('/account')
    }
  })
})
