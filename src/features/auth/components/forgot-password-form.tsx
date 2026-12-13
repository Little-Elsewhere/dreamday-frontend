'use client'

import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { forgotPassword } from '@/features/auth/actions/email-links'
import { useErrorText } from '@/features/auth/components/error-text'
import { Field } from '@/features/auth/components/field'
import { FormAlert } from '@/features/auth/components/form-alert'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'

export function ForgotPasswordForm() {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(forgotPassword, idleState)

  if (state.status === 'success') {
    return <FormAlert tone="success">{t('forgot.sent')}</FormAlert>
  }

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {state.status === 'error' && state.code && state.code !== 'validation_failed' && (
        <FormAlert tone="error">{errorText(state.code)}</FormAlert>
      )}
      <Field
        name="email"
        type="email"
        label={t('fields.email')}
        autoComplete="email"
        required
        defaultValue={state.values?.email ?? ''}
        codes={state.fields?.email}
      />
      <SubmitButton>{t('forgot.submit')}</SubmitButton>
    </form>
  )
}
