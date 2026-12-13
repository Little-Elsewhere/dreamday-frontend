import { getTranslations, setRequestLocale } from 'next-intl/server'

import { AuthPanel } from '@/features/auth/components/auth-panel'
import { ChangePasswordForm } from '@/features/auth/components/change-password-form'

export default async function ChangePasswordPage({
  params,
}: PageProps<'/[locale]/settings/password'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('auth')

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 justify-center px-6 py-16 md:px-10">
      <AuthPanel title={t('changePassword.title')} subtitle={t('changePassword.subtitle')}>
        <ChangePasswordForm />
      </AuthPanel>
    </section>
  )
}
