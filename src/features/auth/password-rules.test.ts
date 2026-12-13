import { describe, expect, it } from 'vitest'

import { listPasswordErrors } from '@/features/auth/password-rules'

describe('listPasswordErrors', () => {
  it('USER-AUTH-S5 reports a password of 7 characters as too short', () => {
    expect(listPasswordErrors('Dl@t123')).toEqual(['password_length'])
  })

  it('USER-AUTH-S6 reports a password of 129 characters as too long', () => {
    expect(listPasswordErrors(`Dl@t1${'a'.repeat(124)}`)).toEqual(['password_length'])
  })

  it('accepts 8 and 128 characters', () => {
    expect(listPasswordErrors('Dl@t1234')).toEqual([])
    expect(listPasswordErrors(`Dl@t1${'a'.repeat(123)}`)).toEqual([])
  })

  it('USER-AUTH-S7 reports every missing character class at once', () => {
    expect(listPasswordErrors('dalatmuadong')).toEqual([
      'password_missing_uppercase',
      'password_missing_digit',
      'password_missing_special',
    ])
  })

  it('USER-AUTH-S8 reports a missing lowercase letter', () => {
    expect(listPasswordErrors('DALAT@2026')).toEqual(['password_missing_lowercase'])
  })

  it('USER-AUTH-S9 does not count spaces as special characters', () => {
    expect(listPasswordErrors('Da lat 2026')).toEqual(['password_missing_special'])
  })

  it('USER-AUTH-S10 accepts a Vietnamese password', () => {
    expect(listPasswordErrors('Đà Lạt mùa đông 2026!')).toEqual([])
  })

  it('counts characters after NFC normalization', () => {
    expect(listPasswordErrors('Dạlat@2026'.padEnd(8, 'x'))).toEqual([])
    expect(listPasswordErrors(`D@1${'ệ'.repeat(125)}`)).toEqual([])
  })
})
