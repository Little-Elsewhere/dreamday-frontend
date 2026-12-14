import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import { updateTrip } from '@/features/trips/actions/trips'
import { findMemberTrip } from '@/features/trips/api'
import { CoverForm } from '@/features/trips/components/cover-form'
import { DeleteTrip } from '@/features/trips/components/delete-trip'
import { TripForm } from '@/features/trips/components/trip-form'
import { VisibilityForm } from '@/features/trips/components/visibility-form'
import { currencyOptions, timeZoneOptions } from '@/features/trips/options'
import { Link } from '@/i18n/navigation'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 p-6 md:p-8">
      <h2 className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
        {title}
      </h2>
      {children}
    </div>
  )
}

export default async function EditTripPage({ params }: PageProps<'/[locale]/trips/[id]/edit'>) {
  const { locale, id } = await params
  setRequestLocale(locale)
  const trip = await findMemberTrip(id)
  if (!trip || trip.role !== 'owner') {
    notFound()
  }
  const t = await getTranslations('trips')

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16 md:px-10">
      <div className="flex flex-col gap-4">
        <Link
          href={`/trips/${trip.id}`}
          className="text-muted-foreground hover:text-foreground flex w-fit items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft aria-hidden className="size-4" />
          {t('edit.back')}
        </Link>
        <h1 className="text-3xl font-light tracking-tight md:text-4xl">{t('edit.title')}</h1>
      </div>
      <div className="bg-card flex flex-col divide-y rounded-2xl border">
        <Section title={t('edit.detailsTitle')}>
          <TripForm
            action={updateTrip.bind(null, trip.id)}
            initial={{
              name: trip.name,
              destination: trip.destination ?? '',
              description: trip.description ?? '',
              start_date: trip.start_date,
              end_date: trip.end_date,
              default_timezone: trip.default_timezone,
              currency: trip.currency,
            }}
            timeZones={timeZoneOptions(trip.default_timezone)}
            currencies={currencyOptions(locale)}
            submitLabel={t('edit.submit')}
          />
        </Section>
        <Section title={t('cover.title')}>
          <CoverForm tripId={trip.id} tripName={trip.name} coverUrl={trip.cover_url} />
        </Section>
        <Section title={t('edit.visibilityTitle')}>
          <VisibilityForm tripId={trip.id} visibility={trip.visibility} />
        </Section>
        <Section title={t('edit.deleteTitle')}>
          <DeleteTrip tripId={trip.id} />
        </Section>
      </div>
    </section>
  )
}
