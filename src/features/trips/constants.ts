export const TRIP_NAME_LENGTH = { min: 1, max: 100 } as const

export const MAX_DESTINATION_LENGTH = 100

export const MAX_DESCRIPTION_LENGTH = 2000

export const MAX_TRIP_DAYS = 365

export const MAX_COVER_BYTES = 5 * 1024 * 1024

export const CURRENCY_BY_LOCALE: Record<string, string> = { vi: 'VND', en: 'USD' }

export const FALLBACK_CURRENCY = 'USD'

export const FALLBACK_TIME_ZONE = 'UTC'
