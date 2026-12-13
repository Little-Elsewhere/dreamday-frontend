import { useTranslations } from 'next-intl'

export function SiteFooter() {
  const t = useTranslations('footer')

  return (
    <footer className="border-t">
      <div className="text-muted-foreground mx-auto w-full max-w-6xl px-6 py-8 text-xs md:px-10">
        {t('rights')}
      </div>
    </footer>
  )
}
