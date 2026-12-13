import { CalendarDays, ListChecks, Wallet } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { use } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

const FEATURES = [
  { key: 'schedule', icon: CalendarDays },
  { key: 'checklist', icon: ListChecks },
  { key: 'expenses', icon: Wallet },
] as const

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params)
  setRequestLocale(locale)
  const t = useTranslations('home')

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 -top-40 -z-10 mx-auto h-[32rem] max-w-5xl rounded-full bg-[radial-gradient(closest-side,var(--accent),transparent)] opacity-80 blur-2xl"
        />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pt-20 pb-16 md:px-10 md:pt-32 md:pb-24">
          <p className="text-muted-foreground flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase">
            <span aria-hidden className="bg-highlight h-px w-8" />
            {t('eyebrow')}
          </p>
          <h1 className="max-w-3xl text-4xl leading-[1.1] font-light tracking-tight text-balance md:text-6xl">
            {t('title')}
          </h1>
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed md:text-lg">
            {t('lead')}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className={buttonVariants({ size: 'lg' })}>
              {t('start')}
            </Link>
            <Link href="/login" className={buttonVariants({ size: 'lg', variant: 'outline' })}>
              {t('login')}
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3 md:px-10">
        {FEATURES.map(({ key, icon: Icon }) => (
          <article key={key} className="bg-card flex flex-col gap-4 rounded-2xl border p-8">
            <div className="bg-accent text-accent-foreground flex size-10 items-center justify-center rounded-full">
              <Icon aria-hidden className="size-4" />
            </div>
            <h2 className="text-lg font-normal">{t(`features.${key}.title`)}</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t(`features.${key}.body`)}
            </p>
          </article>
        ))}
      </section>
    </>
  )
}
