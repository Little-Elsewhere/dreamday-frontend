'use client'

import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { login } from '@/features/auth/actions/login'
import { useErrorText } from '@/features/auth/components/error-text'
import { Field } from '@/features/auth/components/field'
import { FormAlert } from '@/features/auth/components/form-alert'
import { PasswordField } from '@/features/auth/components/password-field'
import { ResendVerificationForm } from '@/features/auth/components/resend-verification-form'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'
import { Link } from '@/i18n/navigation'

export function LoginForm({ next }: { next?: string }) {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(login, idleState)
  const code = state.status === 'error' ? state.code : undefined
  const email = state.values?.email ?? ''

  return (
    <div className="flex flex-col gap-6">
      {code && code !== 'validation_failed' && (
        <FormAlert tone="error">
          <p>{errorText(code)}</p>
          {code === 'login_locked' && (
            <p className="mt-1">
              {t('login.lockedHint')}{' '}
              <Link href="/forgot-password" className="font-medium underline underline-offset-4">
                {t('login.resetLink')}
              </Link>
            </p>
          )}
          {code === 'email_not_verified' && <p className="mt-1">{t('login.verifyFirst')}</p>}
        </FormAlert>
      )}
      <form action={action} className="flex flex-col gap-5" noValidate>
        <input type="hidden" name="next" value={next ?? ''} />
        <Field
          name="email"
          type="email"
          label={t('fields.email')}
          autoComplete="email"
          required
          defaultValue={email}
          key={`email-${email}`}
          codes={state.fields?.email}
        />
        <PasswordField
          name="password"
          label={t('fields.password')}
          autoComplete="current-password"
          codes={state.fields?.password}
        />
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-muted-foreground hover:text-foreground text-sm underline-offset-4 hover:underline"
          >
            {t('login.forgot')}
          </Link>
        </div>
        <SubmitButton>{t('login.submit')}</SubmitButton>
      </form>
      {code === 'email_not_verified' && (
        <ResendVerificationForm email={email} label={t('login.resend')} />
      )}
    </div>
  )
}
