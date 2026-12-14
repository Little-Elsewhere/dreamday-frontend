import { ArrowLeft } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { listDeletedTrips } from '@/features/trips/api'
import { TrashList } from '@/features/trips/components/trash-list'
import { Link } from '@/i18n/navigation'

export default async function TrashPage({ params }: PageProps<'/[locale]/trips/deleted'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('trips.trashPage')
  const trips = await listDeletedTrips()

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16 md:px-10">
      <div className="flex flex-col gap-4">
        <Link
          href="/trips"
          className="text-muted-foreground hover:text-foreground flex w-fit items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft aria-hidden className="size-4" />
          {t('back')}
        </Link>
        <h1 className="text-3xl font-light tracking-tight md:text-4xl">{t('title')}</h1>
        <p className="text-muted-foreground">{t('subtitle')}</p>
      </div>
      <TrashList trips={trips} />
    </section>
  )
}
