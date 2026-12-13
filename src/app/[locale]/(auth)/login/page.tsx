import { getTranslations, setRequestLocale } from 'next-intl/server'

import { AuthPanel } from '@/features/auth/components/auth-panel'
import { FormAlert } from '@/features/auth/components/form-alert'
import { LoginForm } from '@/features/auth/components/login-form'
import { toSafeNextPath } from '@/features/auth/next-path'
import { Link } from '@/i18n/navigation'

export default async function LoginPage({ params, searchParams }: PageProps<'/[locale]/login'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const query = await searchParams
  const next = toSafeNextPath(typeof query.next === 'string' ? query.next : null) ?? undefined
  const t = await getTranslations('auth')

  return (
    <AuthPanel
      title={t('login.title')}
      subtitle={t('login.subtitle')}
      footer={
        <>
          {t('login.noAccount')}{' '}
          <Link
            href={next ? { pathname: '/register', query: { next } } : '/register'}
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            {t('login.register')}
          </Link>
        </>
      }
    >
      {query.reset === '1' && <FormAlert tone="success">{t('login.resetDone')}</FormAlert>}
      <LoginForm next={next} />
    </AuthPanel>
  )
}
