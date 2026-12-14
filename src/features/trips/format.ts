import type { useFormatter } from 'next-intl'

type Formatter = ReturnType<typeof useFormatter>

function calendarDate(value: string): Date {
  return new Date(`${value}T00:00:00Z`)
}

export function formatTripDates(format: Formatter, start: string, end: string): string {
  return format.dateTimeRange(calendarDate(start), calendarDate(end), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
