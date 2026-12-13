'use client'

import { useLocale } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { cn } from '@/lib/utils'

export function LocaleSwitcher({ label }: { label: string }) {
  const pathname = usePathname()
  const current = useLocale()

  return (
    <nav aria-label={label} className="flex items-center gap-3 text-xs tracking-[0.15em] uppercase">
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          aria-current={locale === current ? 'true' : undefined}
          className={cn(
            'hover:text-foreground transition-colors',
            locale === current ? 'text-foreground' : 'text-muted-foreground',
          )}
        >
          {locale}
        </Link>
      ))}
    </nav>
  )
}
