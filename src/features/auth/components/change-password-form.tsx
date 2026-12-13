'use client'

import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { changePassword } from '@/features/auth/actions/passwords'
import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { PasswordField } from '@/features/auth/components/password-field'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'

export function ChangePasswordForm() {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(changePassword, idleState)
  const code = state.status === 'error' ? state.code : undefined

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {state.status === 'success' && (
        <FormAlert tone="success">{t('changePassword.done')}</FormAlert>
      )}
      {code && code !== 'validation_failed' && (
        <FormAlert tone="error">{errorText(code)}</FormAlert>
      )}
      <PasswordField
        name="current_password"
        label={t('fields.currentPassword')}
        autoComplete="current-password"
        codes={state.fields?.current_password}
      />
      <PasswordField
        name="new_password"
        label={t('fields.newPassword')}
        autoComplete="new-password"
        codes={state.fields?.new_password}
        showRules
      />
      <SubmitButton>{t('changePassword.submit')}</SubmitButton>
    </form>
  )
}
