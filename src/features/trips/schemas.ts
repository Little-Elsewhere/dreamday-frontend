import { z } from 'zod'

import {
  MAX_DESCRIPTION_LENGTH,
  MAX_DESTINATION_LENGTH,
  MAX_TRIP_DAYS,
  TRIP_NAME_LENGTH,
} from '@/features/trips/constants'
import { isTimeZoneName, listCurrencies } from '@/features/trips/defaults'

const DAY_MS = 24 * 60 * 60 * 1000

function countCharacters(value: string): number {
  return [...value.normalize('NFC')].length
}

function dayNumber(date: string): number {
  return Date.parse(`${date}T00:00:00Z`) / DAY_MS
}

const optionalText = (max: number, code: string) =>
  z
    .string()
    .trim()
    .refine((value) => countCharacters(value) <= max, { error: code })

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { error: 'date_required' })

export const tripSchema = z
  .object({
    name: z
      .string()
      .trim()
      .refine(
        (value) => {
          const length = countCharacters(value)
          return length >= TRIP_NAME_LENGTH.min && length <= TRIP_NAME_LENGTH.max
        },
        { error: 'name_length' },
      ),
    destination: optionalText(MAX_DESTINATION_LENGTH, 'destination_length'),
    description: optionalText(MAX_DESCRIPTION_LENGTH, 'description_length'),
    start_date: date,
    end_date: date,
    default_timezone: z.string().refine(isTimeZoneName, { error: 'timezone_invalid' }),
    currency: z
      .string()
      .refine((value) => listCurrencies().includes(value), { error: 'currency_invalid' }),
  })
  .superRefine((trip, context) => {
    const start = dayNumber(trip.start_date)
    const end = dayNumber(trip.end_date)
    if (Number.isNaN(start) || Number.isNaN(end)) {
      return
    }
    if (end < start) {
      context.addIssue({ code: 'custom', path: ['end_date'], message: 'end_date_before_start' })
    } else if (end - start + 1 > MAX_TRIP_DAYS) {
      context.addIssue({ code: 'custom', path: ['end_date'], message: 'trip_too_long' })
    }
  })

export type TripInput = z.infer<typeof tripSchema>
