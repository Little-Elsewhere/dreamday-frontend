'use client'

import { RotateCcw } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useTransition } from 'react'

import { Button } from '@/components/ui/button'
import type { FormState } from '@/features/auth/form-state'
import { restoreTrip } from '@/features/trips/actions/trips'

export function RestoreTrip({
  tripId,
  onDone,
}: {
  tripId: string
  onDone: (state: FormState) => void
}) {
  const t = useTranslations('trips.trashPage')
  const [pending, startTransition] = useTransition()

  return (
    <Button
      type="button"
      variant="outline"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          onDone(await restoreTrip(tripId))
        })
      }
    >
      <RotateCcw data-icon="inline-start" />
      {t('restore')}
    </Button>
  )
}
