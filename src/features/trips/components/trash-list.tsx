'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { useState } from 'react'

import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { type FormState, idleState } from '@/features/auth/form-state'
import { RestoreTrip } from '@/features/trips/components/restore-trip'
import type { Trip } from '@/features/trips/types'

export function TrashList({ trips }: { trips: Trip[] }) {
  const t = useTranslations('trips.trashPage')
  const format = useFormatter()
  const errorText = useErrorText()
  const [state, setState] = useState<FormState>(idleState)

  return (
    <div className="flex flex-col gap-6">
      {state.status === 'success' && (
        <FormAlert tone="success">{t('restored', { name: state.values?.name ?? '' })}</FormAlert>
      )}
      {state.status === 'error' && state.code && (
        <FormAlert tone="error">{errorText(state.code)}</FormAlert>
      )}
      {trips.length === 0 ? (
        <p className="bg-card text-muted-foreground rounded-2xl border border-dashed px-6 py-16 text-center">
          {t('empty')}
        </p>
      ) : (
        <ul className="bg-card flex flex-col divide-y rounded-2xl border">
          {trips.map((trip) => (
            <li
              key={trip.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6"
            >
              <div className="flex flex-col gap-1">
                <p className="text-lg font-light">{trip.name}</p>
                {trip.deleted_at && (
                  <p className="text-muted-foreground text-sm">
                    {t('deletedOn', {
                      date: format.dateTime(new Date(trip.deleted_at), { dateStyle: 'medium' }),
                    })}
                  </p>
                )}
              </div>
              <RestoreTrip tripId={trip.id} onDone={setState} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
