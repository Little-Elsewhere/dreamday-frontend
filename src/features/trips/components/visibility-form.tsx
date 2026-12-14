'use client'

import { Globe, Lock } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState, useTransition } from 'react'

import { Button } from '@/components/ui/button'
import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { type FormState, idleState } from '@/features/auth/form-state'
import { changeVisibility } from '@/features/trips/actions/trips'
import type { Visibility } from '@/features/trips/types'

export function VisibilityForm({ tripId, visibility }: { tripId: string; visibility: Visibility }) {
  const t = useTranslations('trips')
  const errorText = useErrorText()
  const [state, setState] = useState<FormState>(idleState)
  const [pending, startTransition] = useTransition()
  const isPublic = visibility === 'public'
  const Icon = isPublic ? Globe : Lock

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <span className="bg-accent text-accent-foreground flex size-9 shrink-0 items-center justify-center rounded-full">
          <Icon aria-hidden className="size-4" />
        </span>
        <div className="flex flex-col gap-1">
          <p>{t(`visibility.${visibility}`)}</p>
          <p className="text-muted-foreground text-sm">
            {isPublic ? t('edit.publicHint') : t('edit.privateHint')}
          </p>
        </div>
      </div>
      <div>
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              setState(await changeVisibility(tripId, isPublic ? 'private' : 'public'))
            })
          }
        >
          {isPublic ? t('edit.makePrivate') : t('edit.makePublic')}
        </Button>
      </div>
      {state.status === 'success' && (
        <FormAlert tone="success">
          {state.code === 'public' ? t('edit.nowPublic') : t('edit.nowPrivate')}
        </FormAlert>
      )}
      {state.status === 'error' && state.code && (
        <FormAlert tone="error">{errorText(state.code)}</FormAlert>
      )}
    </div>
  )
}
