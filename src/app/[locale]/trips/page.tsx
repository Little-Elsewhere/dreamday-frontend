import { Compass, Plus, Trash2 } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { buttonVariants } from '@/components/ui/button'
import { listTrips } from '@/features/trips/api'
import { TripCard } from '@/features/trips/components/trip-card'
import { Link } from '@/i18n/navigation'

export default async function TripsPage({ params }: PageProps<'/[locale]/trips'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('trips')
  const trips = await listTrips()

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-16 md:px-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-light tracking-tight md:text-4xl">{t('title')}</h1>
          <p className="text-muted-foreground">{t('subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/trips/deleted" className={buttonVariants({ variant: 'ghost' })}>
            <Trash2 data-icon="inline-start" />
            {t('trash')}
          </Link>
          <Link href="/trips/new" className={buttonVariants()}>
            <Plus data-icon="inline-start" />
            {t('new')}
          </Link>
        </div>
      </div>
      {trips.length === 0 ? (
        <div className="bg-card flex flex-col items-center gap-4 rounded-2xl border border-dashed px-6 py-20 text-center">
          <div className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
            <Compass aria-hidden className="size-5" />
          </div>
          <p className="text-lg font-light">{t('empty')}</p>
          <p className="text-muted-foreground max-w-sm text-sm">{t('emptyHint')}</p>
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => (
            <li key={trip.id}>
              <TripCard trip={trip} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
