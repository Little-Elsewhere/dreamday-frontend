'use client'

import { useTranslations } from 'next-intl'
import { useActionState, useEffect, useRef } from 'react'

import { Field } from '@/features/auth/components/field'
import { FormAlert } from '@/features/auth/components/form-alert'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { type FormState, idleState } from '@/features/auth/form-state'
import { SelectField, TextareaField } from '@/features/trips/components/form-controls'

export type TripFormValues = {
  name: string
  destination: string
  description: string
  start_date: string
  end_date: string
  default_timezone: string
  currency: string
}

type Option = { value: string; label: string }

type TripFormProps = {
  action: (previous: FormState, formData: FormData) => Promise<FormState>
  initial: TripFormValues
  timeZones: Option[]
  currencies: Option[]
  submitLabel: string
  useBrowserTimeZone?: boolean
}

export function TripForm({
  action,
  initial,
  timeZones,
  currencies,
  submitLabel,
  useBrowserTimeZone = false,
}: TripFormProps) {
  const t = useTranslations('trips')
  const [state, formAction] = useActionState(action, idleState)
  const timeZoneRef = useRef<HTMLSelectElement>(null)
  const values = { ...initial, ...state.values }

  useEffect(() => {
    const select = timeZoneRef.current
    if (!useBrowserTimeZone || !select) {
      return
    }
    const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (timeZones.some((zone) => zone.value === browserZone)) {
      select.value = browserZone
    }
  }, [useBrowserTimeZone, timeZones])

  return (
    <form action={formAction} className="flex flex-col gap-6" noValidate>
      <Field
        name="name"
        label={t('fields.name')}
        required
        maxLength={200}
        defaultValue={values.name}
        codes={state.fields?.name}
      />
      <Field
        name="destination"
        label={t('fields.destination')}
        defaultValue={values.destination}
        codes={state.fields?.destination}
      />
      <TextareaField
        name="description"
        label={t('fields.description')}
        defaultValue={values.description}
        codes={state.fields?.description}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          name="start_date"
          label={t('fields.startDate')}
          type="date"
          required
          defaultValue={values.start_date}
          codes={state.fields?.start_date}
        />
        <Field
          name="end_date"
          label={t('fields.endDate')}
          type="date"
          required
          defaultValue={values.end_date}
          codes={state.fields?.end_date}
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectField
          ref={timeZoneRef}
          name="default_timezone"
          label={t('fields.timezone')}
          hint={t('fields.timezoneHint')}
          options={timeZones}
          defaultValue={values.default_timezone}
          codes={state.fields?.default_timezone}
        />
        <SelectField
          name="currency"
          label={t('fields.currency')}
          hint={t('fields.currencyHint')}
          options={currencies}
          defaultValue={values.currency}
          codes={state.fields?.currency}
        />
      </div>
      {state.status === 'success' && state.code === 'saved' && (
        <FormAlert tone="success">{t('edit.saved')}</FormAlert>
      )}
      <div className="sm:w-56">
        <SubmitButton>{submitLabel}</SubmitButton>
      </div>
    </form>
  )
}
