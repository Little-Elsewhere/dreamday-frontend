import { describe, expect, it } from 'vitest'

import { isGuestOnlyPath, isProtectedPath } from '@/features/auth/routes'

describe('route guards', () => {
  it('protects the app pages and their children', () => {
    expect(isProtectedPath('/trips')).toBe(true)
    expect(isProtectedPath('/trips/new')).toBe(true)
    expect(isProtectedPath('/trips/deleted')).toBe(true)
    expect(isProtectedPath('/trips/1/edit')).toBe(true)
    expect(isProtectedPath('/settings/password')).toBe(true)
    expect(isProtectedPath('/tripsx')).toBe(false)
    expect(isProtectedPath('/')).toBe(false)
  })

  it('TRIPS-S13 leaves a trip page open so guests can see a public trip', () => {
    expect(isProtectedPath('/trips/0190a1b2-0000-7000-8000-000000000000')).toBe(false)
  })

  it('keeps login and register for guests', () => {
    expect(isGuestOnlyPath('/login')).toBe(true)
    expect(isGuestOnlyPath('/register')).toBe(true)
    expect(isGuestOnlyPath('/forgot-password')).toBe(false)
  })
})
