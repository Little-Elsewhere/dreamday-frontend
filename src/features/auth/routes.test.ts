import { describe, expect, it } from 'vitest'

import { isGuestOnlyPath, isProtectedPath } from '@/features/auth/routes'

describe('route guards', () => {
  it('protects the app pages and their children', () => {
    expect(isProtectedPath('/trips')).toBe(true)
    expect(isProtectedPath('/trips/1')).toBe(true)
    expect(isProtectedPath('/settings/password')).toBe(true)
    expect(isProtectedPath('/tripsx')).toBe(false)
    expect(isProtectedPath('/')).toBe(false)
  })

  it('keeps login and register for guests', () => {
    expect(isGuestOnlyPath('/login')).toBe(true)
    expect(isGuestOnlyPath('/register')).toBe(true)
    expect(isGuestOnlyPath('/forgot-password')).toBe(false)
  })
})
