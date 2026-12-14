import { getTranslations, setRequestLocale } from 'next-intl/server'

import { createTrip } from '@/features/trips/actions/trips'
import { TripForm } from '@/features/trips/components/trip-form'
import { FALLBACK_TIME_ZONE } from '@/features/trips/constants'
import { defaultCurrency } from '@/features/trips/defaults'
import { currencyOptions, timeZoneOptions } from '@/features/trips/options'

export default async function NewTripPage({ params }: PageProps<'/[locale]/trips/new'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('trips')

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16 md:px-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-light tracking-tight md:text-4xl">{t('create.title')}</h1>
        <p className="text-muted-foreground">{t('create.subtitle')}</p>
      </div>
      <div className="bg-card rounded-2xl border p-6 md:p-8">
        <TripForm
          action={createTrip}
          initial={{
            name: '',
            destination: '',
            description: '',
            start_date: '',
            end_date: '',
            default_timezone: FALLBACK_TIME_ZONE,
            currency: defaultCurrency(locale),
          }}
          timeZones={timeZoneOptions()}
          currencies={currencyOptions(locale)}
          submitLabel={t('create.submit')}
          useBrowserTimeZone
        />
      </div>
    </section>
  )
}
