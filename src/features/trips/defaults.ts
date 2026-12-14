import {
  CURRENCY_BY_LOCALE,
  FALLBACK_CURRENCY,
  FALLBACK_TIME_ZONE,
} from '@/features/trips/constants'

const TIME_ZONE_NAME = /^[A-Z][A-Za-z_]*(\/[A-Za-z0-9_+-]+)*$/

export function isTimeZoneName(value: string): boolean {
  if (!TIME_ZONE_NAME.test(value)) {
    return false
  }
  try {
    new Intl.DateTimeFormat('en', { timeZone: value })
    return true
  } catch {
    return false
  }
}

export function listTimeZones(current?: string): string[] {
  const zones = [FALLBACK_TIME_ZONE, ...Intl.supportedValuesOf('timeZone')]
  return current && !zones.includes(current) && isTimeZoneName(current)
    ? [current, ...zones]
    : zones
}

export function listCurrencies(): string[] {
  return Intl.supportedValuesOf('currency')
}

export function defaultCurrency(locale: string): string {
  return CURRENCY_BY_LOCALE[locale] ?? FALLBACK_CURRENCY
}

export function defaultTimeZone(browserTimeZone: string | undefined): string {
  return browserTimeZone && isTimeZoneName(browserTimeZone) ? browserTimeZone : FALLBACK_TIME_ZONE
}
