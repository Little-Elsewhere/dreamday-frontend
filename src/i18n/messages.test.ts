import { describe, expect, it } from 'vitest'

import en from '../../messages/en.json'
import vi from '../../messages/vi.json'

function listKeys(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) {
    return [prefix]
  }
  return Object.entries(value).flatMap(([key, child]) =>
    listKeys(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('messages', () => {
  it('has the same keys in Vietnamese and English', () => {
    expect(listKeys(en).sort()).toEqual(listKeys(vi).sort())
  })
})
