'use client'

import { useTranslations } from 'next-intl'

export function useErrorText() {
  const t = useTranslations('auth.errors')
  return (code: string) => (t.has(code) ? t(code) : t('internal_error'))
}
