import 'server-only'

import { listCurrencies, listTimeZones } from '@/features/trips/defaults'

export type Option = { value: string; label: string }

export function timeZoneOptions(current?: string): Option[] {
  return listTimeZones(current).map((zone) => ({ value: zone, label: zone.replaceAll('_', ' ') }))
}

export function currencyOptions(locale: string): Option[] {
  const names = new Intl.DisplayNames(locale, { type: 'currency' })
  return listCurrencies().map((code) => ({ value: code, label: `${code} · ${names.of(code)}` }))
}
