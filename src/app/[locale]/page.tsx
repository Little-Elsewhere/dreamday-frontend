import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { use } from 'react'

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params)
  setRequestLocale(locale)
  const t = useTranslations('home')

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-6 py-24 md:px-10 md:py-32">
      <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
        {t('eyebrow')}
      </p>
      <h1 className="max-w-3xl text-4xl leading-tight font-light tracking-tight text-balance md:text-6xl">
        {t('title')}
      </h1>
      <p className="text-muted-foreground max-w-xl text-base leading-relaxed md:text-lg">
        {t('lead')}
      </p>
    </section>
  )
}
