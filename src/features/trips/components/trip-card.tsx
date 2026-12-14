import { getFormatter, getTranslations } from 'next-intl/server'

import { TripCover } from '@/features/trips/components/trip-cover'
import { formatTripDates } from '@/features/trips/format'
import type { Trip } from '@/features/trips/types'
import { Link } from '@/i18n/navigation'

export async function TripCard({ trip }: { trip: Trip }) {
  const t = await getTranslations('trips')
  const format = await getFormatter()

  return (
    <Link
      href={`/trips/${trip.id}`}
      className="group bg-card hover:border-foreground/20 flex flex-col overflow-hidden rounded-2xl border transition-colors"
    >
      <TripCover
        url={trip.cover_url}
        alt={t('cover.alt', { name: trip.name })}
        className="aspect-[16/9]"
      />
      <div className="flex flex-col gap-2 p-5">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
          {t(`roles.${trip.role}`)}
        </p>
        <h2 className="text-xl font-light tracking-tight">{trip.name}</h2>
        <p className="text-muted-foreground text-sm">
          {[trip.destination, formatTripDates(format, trip.start_date, trip.end_date)]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>
    </Link>
  )
}
