import { describe, expect, it } from 'vitest'

import { tripSchema } from '@/features/trips/schemas'

const valid = {
  name: 'Đà Lạt mùa hoa',
  destination: 'Đà Lạt',
  description: 'Ngắm hoa mai anh đào',
  start_date: '2027-01-10',
  end_date: '2027-01-14',
  default_timezone: 'Asia/Ho_Chi_Minh',
  currency: 'VND',
}

function listFieldCodes(changes: Partial<Record<keyof typeof valid, string>>) {
  const result = tripSchema.safeParse({ ...valid, ...changes })
  if (result.success) {
    return {}
  }
  const fields: Record<string, string[]> = {}
  for (const issue of result.error.issues) {
    const field = String(issue.path[0])
    fields[field] = [...(fields[field] ?? []), issue.message]
  }
  return fields
}

describe('tripSchema', () => {
  it('accepts a valid trip', () => {
    expect(listFieldCodes({})).toEqual({})
  })

  it('TRIPS-S3 trims the name and keeps empty optional texts empty', () => {
    const result = tripSchema.parse({ ...valid, name: '  Hội An  ', destination: '  ' })

    expect(result.name).toBe('Hội An')
    expect(result.destination).toBe('')
  })

  it('TRIPS-S4 rejects an empty or too long name', () => {
    expect(listFieldCodes({ name: '   ' })).toEqual({ name: ['name_length'] })
    expect(listFieldCodes({ name: 'a'.repeat(101) })).toEqual({ name: ['name_length'] })
    expect(listFieldCodes({ name: 'ễ'.repeat(100) })).toEqual({})
  })

  it('TRIPS-S5 rejects an end date before the start date', () => {
    expect(listFieldCodes({ start_date: '2027-01-14', end_date: '2027-01-10' })).toEqual({
      end_date: ['end_date_before_start'],
    })
  })

  it('TRIPS-S6 rejects a trip longer than 365 days', () => {
    expect(listFieldCodes({ start_date: '2027-01-01', end_date: '2028-01-02' })).toEqual({
      end_date: ['trip_too_long'],
    })
    expect(listFieldCodes({ start_date: '2027-01-01', end_date: '2027-12-31' })).toEqual({})
  })

  it('TRIPS-S6 requires both dates', () => {
    expect(listFieldCodes({ start_date: '', end_date: '' })).toEqual({
      start_date: ['date_required'],
      end_date: ['date_required'],
    })
  })

  it('TRIPS-S7 rejects an unknown time zone and currency', () => {
    expect(listFieldCodes({ default_timezone: 'GMT+7', currency: 'ABC' })).toEqual({
      default_timezone: ['timezone_invalid'],
      currency: ['currency_invalid'],
    })
  })

  it('TRIPS-S8 rejects a too long destination and description', () => {
    expect(listFieldCodes({ destination: 'a'.repeat(101), description: 'a'.repeat(2001) })).toEqual(
      {
        destination: ['destination_length'],
        description: ['description_length'],
      },
    )
  })
})
