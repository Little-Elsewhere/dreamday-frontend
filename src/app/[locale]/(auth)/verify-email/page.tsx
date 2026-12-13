import { getTranslations, setRequestLocale } from 'next-intl/server'

import { AuthPanel } from '@/features/auth/components/auth-panel'
import { FormAlert } from '@/features/auth/components/form-alert'
import { ResendVerificationForm } from '@/features/auth/components/resend-verification-form'
import { VerifyEmailForm } from '@/features/auth/components/verify-email-form'
import { toSafeNextPath } from '@/features/auth/next-path'

export default async function VerifyEmailPage({
  params,
  searchParams,
}: PageProps<'/[locale]/verify-email'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const query = await searchParams
  const token = typeof query.token === 'string' ? query.token : ''
  const next = toSafeNextPath(typeof query.next === 'string' ? query.next : null) ?? undefined

  if (!token) {
    const t = await getTranslations('auth')
    return (
      <AuthPanel title={t('verify.resendTitle')} subtitle={t('verify.resendBody')}>
        <FormAlert tone="error">{t('verify.missing')}</FormAlert>
        <ResendVerificationForm label={t('verify.resendSubmit')} askEmail />
      </AuthPanel>
    )
  }

  return <VerifyEmailForm token={token} next={next} />
}
