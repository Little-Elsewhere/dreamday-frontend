import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  const t = useTranslations('auth.aside')

  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 gap-12 px-6 py-12 md:px-10 md:py-20 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-20">
      <aside className="relative hidden overflow-hidden rounded-2xl bg-[linear-gradient(150deg,var(--accent),var(--secondary)_55%,var(--background))] p-12 lg:flex lg:flex-col lg:justify-end">
        <div
          aria-hidden
          className="bg-highlight/25 absolute -top-24 -right-24 size-80 rounded-full blur-3xl"
        />
        <div className="relative flex max-w-sm flex-col gap-4">
          <span className="bg-highlight h-px w-12" />
          <p className="text-2xl leading-snug font-light text-balance">{t('title')}</p>
          <p className="text-muted-foreground leading-relaxed">{t('body')}</p>
        </div>
      </aside>
      <div className="flex items-start justify-center lg:items-center">{children}</div>
    </div>
  )
}
