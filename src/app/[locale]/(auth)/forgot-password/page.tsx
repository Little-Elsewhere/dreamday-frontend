import { getTranslations, setRequestLocale } from 'next-intl/server'

import { AuthPanel } from '@/features/auth/components/auth-panel'
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form'
import { Link } from '@/i18n/navigation'

export default async function ForgotPasswordPage({
  params,
}: PageProps<'/[locale]/forgot-password'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('auth')

  return (
    <AuthPanel
      title={t('forgot.title')}
      subtitle={t('forgot.subtitle')}
      footer={
        <Link href="/login" className="hover:text-foreground underline-offset-4 hover:underline">
          {t('forgot.back')}
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthPanel>
  )
}
