'use client'

import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { Field } from '@/features/auth/components/field'
import { FormAlert } from '@/features/auth/components/form-alert'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'
import { renameProfile } from '@/features/profile/actions/profile'

export function DisplayNameForm({ displayName }: { displayName: string }) {
  const t = useTranslations('profile')
  const [state, action] = useActionState(renameProfile, idleState)

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <Field
        name="display_name"
        label={t('name.title')}
        autoComplete="name"
        required
        defaultValue={state.values?.display_name ?? displayName}
        codes={state.fields?.display_name}
      />
      {state.status === 'success' && <FormAlert tone="success">{t('name.saved')}</FormAlert>}
      <div className="sm:w-48">
        <SubmitButton variant="outline">{t('name.submit')}</SubmitButton>
      </div>
    </form>
  )
}
