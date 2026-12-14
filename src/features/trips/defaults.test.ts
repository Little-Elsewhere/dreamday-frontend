import { describe, expect, it } from 'vitest'

import { defaultCurrency, defaultTimeZone } from '@/features/trips/defaults'

describe('trip defaults', () => {
  it('uses the currency of the interface language', () => {
    expect(defaultCurrency('vi')).toBe('VND')
    expect(defaultCurrency('en')).toBe('USD')
  })

  it('uses a supported time zone of the browser and falls back to UTC', () => {
    expect(defaultTimeZone('Asia/Ho_Chi_Minh')).toBe('Asia/Ho_Chi_Minh')
    expect(defaultTimeZone('Mars/Olympus')).toBe('UTC')
    expect(defaultTimeZone(undefined)).toBe('UTC')
  })
})
