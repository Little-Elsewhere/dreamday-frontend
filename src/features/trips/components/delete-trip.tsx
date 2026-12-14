'use client'

import { Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState, useTransition } from 'react'

import { Button } from '@/components/ui/button'
import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { type FormState, idleState } from '@/features/auth/form-state'
import { deleteTrip } from '@/features/trips/actions/trips'

export function DeleteTrip({ tripId }: { tripId: string }) {
  const t = useTranslations('trips.edit')
  const errorText = useErrorText()
  const [confirming, setConfirming] = useState(false)
  const [state, setState] = useState<FormState>(idleState)
  const [pending, startTransition] = useTransition()

  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground text-sm">{t('deleteHint')}</p>
      {confirming ? (
        <div
          role="group"
          aria-label={t('confirmDelete')}
          className="border-destructive/25 bg-destructive/5 flex flex-col gap-4 rounded-lg border p-4"
        >
          <p className="text-sm">{t('confirmDelete')}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="destructive"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  setState(await deleteTrip(tripId))
                })
              }
            >
              {t('confirm')}
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={pending}
              onClick={() => setConfirming(false)}
            >
              {t('cancel')}
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <Button type="button" variant="outline" onClick={() => setConfirming(true)}>
            <Trash2 data-icon="inline-start" />
            {t('delete')}
          </Button>
        </div>
      )}
      {state.status === 'error' && state.code && (
        <FormAlert tone="error">{errorText(state.code)}</FormAlert>
      )}
    </div>
  )
}
