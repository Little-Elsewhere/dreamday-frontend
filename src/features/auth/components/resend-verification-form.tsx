'use client'

import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { resendVerification } from '@/features/auth/actions/email-links'
import { useErrorText } from '@/features/auth/components/error-text'
import { Field } from '@/features/auth/components/field'
import { FormAlert } from '@/features/auth/components/form-alert'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'

export function ResendVerificationForm({
  email,
  label,
  askEmail = false,
}: {
  email?: string
  label: string
  askEmail?: boolean
}) {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(resendVerification, idleState)

  if (state.status === 'success') {
    return <FormAlert tone="success">{t('checkEmail.resent')}</FormAlert>
  }

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {askEmail ? (
        <Field
          name="email"
          type="email"
          label={t('fields.email')}
          autoComplete="email"
          required
          defaultValue={state.values?.email ?? email ?? ''}
          codes={state.fields?.email}
        />
      ) : (
        <input type="hidden" name="email" value={email ?? ''} />
      )}
      {state.status === 'error' && state.code !== 'validation_failed' && state.code && (
        <FormAlert tone="error">{errorText(state.code)}</FormAlert>
      )}
      <SubmitButton variant="outline">{label}</SubmitButton>
    </form>
  )
}
