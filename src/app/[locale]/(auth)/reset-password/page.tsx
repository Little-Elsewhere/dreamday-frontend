import { getTranslations, setRequestLocale } from 'next-intl/server'

import { AuthPanel } from '@/features/auth/components/auth-panel'
import { FormAlert } from '@/features/auth/components/form-alert'
import { ResetPasswordForm } from '@/features/auth/components/reset-password-form'
import { Link } from '@/i18n/navigation'

export default async function ResetPasswordPage({
  params,
  searchParams,
}: PageProps<'/[locale]/reset-password'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const query = await searchParams
  const token = typeof query.token === 'string' ? query.token : ''
  const t = await getTranslations('auth')

  return (
    <AuthPanel title={t('reset.title')} subtitle={t('reset.subtitle')}>
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <FormAlert tone="error">
          <p>{t('reset.missing')}</p>
          <Link
            href="/forgot-password"
            className="mt-1 inline-block font-medium underline underline-offset-4"
          >
            {t('reset.requestNew')}
          </Link>
        </FormAlert>
      )}
    </AuthPanel>
  )
}
