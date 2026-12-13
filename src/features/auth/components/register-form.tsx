'use client'

import { MailCheck } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { register } from '@/features/auth/actions/register'
import { AuthPanel } from '@/features/auth/components/auth-panel'
import { useErrorText } from '@/features/auth/components/error-text'
import { Field } from '@/features/auth/components/field'
import { FormAlert } from '@/features/auth/components/form-alert'
import { PasswordField } from '@/features/auth/components/password-field'
import { ResendVerificationForm } from '@/features/auth/components/resend-verification-form'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'
import { Link } from '@/i18n/navigation'

export function RegisterForm({ next }: { next?: string }) {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(register, idleState)
  const loginHref = next ? { pathname: '/login', query: { next } } : '/login'

  if (state.status === 'success') {
    const email = state.values?.email ?? ''
    return (
      <AuthPanel
        title={t('checkEmail.title')}
        footer={
          <Link
            href={loginHref}
            className="hover:text-foreground underline-offset-4 hover:underline"
          >
            {t('checkEmail.back')}
          </Link>
        }
      >
        <div className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
          <MailCheck aria-hidden className="size-5" />
        </div>
        <p className="text-muted-foreground leading-relaxed">{t('checkEmail.body', { email })}</p>
        <ResendVerificationForm email={email} label={t('checkEmail.resend')} />
      </AuthPanel>
    )
  }

  const code = state.status === 'error' ? state.code : undefined

  return (
    <AuthPanel
      title={t('register.title')}
      subtitle={t('register.subtitle')}
      footer={
        <>
          {t('register.haveAccount')}{' '}
          <Link
            href={loginHref}
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            {t('register.login')}
          </Link>
        </>
      }
    >
      {code && code !== 'validation_failed' && (
        <FormAlert tone="error">{errorText(code)}</FormAlert>
      )}
      <form action={action} className="flex flex-col gap-5" noValidate>
        <input type="hidden" name="next" value={next ?? ''} />
        <Field
          name="display_name"
          label={t('fields.displayName')}
          autoComplete="name"
          required
          defaultValue={state.values?.display_name ?? ''}
          codes={state.fields?.display_name}
        />
        <Field
          name="email"
          type="email"
          label={t('fields.email')}
          autoComplete="email"
          required
          defaultValue={state.values?.email ?? ''}
          codes={state.fields?.email}
        />
        <PasswordField
          name="password"
          label={t('fields.password')}
          autoComplete="new-password"
          codes={state.fields?.password}
          showRules
        />
        <SubmitButton>{t('register.submit')}</SubmitButton>
      </form>
    </AuthPanel>
  )
}
