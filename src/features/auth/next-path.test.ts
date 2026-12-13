import { describe, expect, it } from 'vitest'

import { toSafeNextPath } from '@/features/auth/next-path'

describe('toSafeNextPath', () => {
  it('USER-AUTH-S44 ignores a target outside the app', () => {
    expect(toSafeNextPath('https://evil.example')).toBeNull()
  })

  it('ignores protocol-relative and backslash targets', () => {
    expect(toSafeNextPath('//evil.example')).toBeNull()
    expect(toSafeNextPath('/\\evil.example')).toBeNull()
  })

  it('ignores a missing or relative target', () => {
    expect(toSafeNextPath(undefined)).toBeNull()
    expect(toSafeNextPath(null)).toBeNull()
    expect(toSafeNextPath('')).toBeNull()
    expect(toSafeNextPath('trips/1')).toBeNull()
  })

  it('keeps a path inside the app with its query', () => {
    expect(toSafeNextPath('/trips/1/invitations/abc?from=email')).toBe(
      '/trips/1/invitations/abc?from=email',
    )
  })
})
