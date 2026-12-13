'use client'

import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { resetPassword } from '@/features/auth/actions/passwords'
import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { PasswordField } from '@/features/auth/components/password-field'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'
import { Link } from '@/i18n/navigation'

const LINK_ERRORS = ['token_invalid', 'token_expired']

export function ResetPasswordForm({ token }: { token: string }) {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(resetPassword, idleState)
  const code = state.status === 'error' ? state.code : undefined

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {code && code !== 'validation_failed' && (
        <FormAlert tone="error">
          <p>{errorText(code)}</p>
          {LINK_ERRORS.includes(code) && (
            <Link
              href="/forgot-password"
              className="mt-1 inline-block font-medium underline underline-offset-4"
            >
              {t('reset.requestNew')}
            </Link>
          )}
        </FormAlert>
      )}
      <input type="hidden" name="token" value={token} />
      <PasswordField
        name="password"
        label={t('fields.newPassword')}
        autoComplete="new-password"
        codes={state.fields?.password}
        showRules
      />
      <SubmitButton>{t('reset.submit')}</SubmitButton>
    </form>
  )
}
