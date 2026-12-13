import { Compass } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'

export default async function TripsPage({ params }: PageProps<'/[locale]/trips'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('trips')

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-16 md:px-10">
      <h1 className="text-3xl font-light tracking-tight md:text-4xl">{t('title')}</h1>
      <div className="bg-card flex flex-col items-center gap-4 rounded-2xl border border-dashed px-6 py-20 text-center">
        <div className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
          <Compass aria-hidden className="size-5" />
        </div>
        <p className="text-lg font-light">{t('empty')}</p>
        <p className="text-muted-foreground max-w-sm text-sm">{t('soon')}</p>
      </div>
    </section>
  )
}
