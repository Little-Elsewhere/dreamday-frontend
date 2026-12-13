import { useTranslations } from 'next-intl'

import { LocaleSwitcher } from '@/components/locale-switcher'
import { Link } from '@/i18n/navigation'

export function SiteHeader() {
  const t = useTranslations('header')

  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          aria-label={t('home')}
          className="text-sm font-medium tracking-[0.3em] uppercase"
        >
          Dreamday
        </Link>
        <LocaleSwitcher label={t('language')} />
      </div>
    </header>
  )
}
