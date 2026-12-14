'use client'

import { useTranslations } from 'next-intl'

import { ImageUpload } from '@/components/image-upload'
import { useErrorText } from '@/features/auth/components/error-text'
import { removeCover, uploadCover } from '@/features/trips/actions/trips'
import { TripCover } from '@/features/trips/components/trip-cover'

type CoverFormProps = {
  tripId: string
  tripName: string
  coverUrl: string | null
}

export function CoverForm({ tripId, tripName, coverUrl }: CoverFormProps) {
  const t = useTranslations('trips.cover')
  const errorText = useErrorText()

  return (
    <ImageUpload
      name="cover"
      hasImage={Boolean(coverUrl)}
      className="flex flex-col gap-5"
      preview={
        <TripCover
          url={coverUrl}
          alt={t('alt', { name: tripName })}
          className="aspect-[16/9] rounded-xl border"
        />
      }
      hint={t('hint')}
      labels={{
        upload: t('upload'),
        replace: t('replace'),
        remove: t('remove'),
        uploaded: t('uploaded'),
        removed: t('removed'),
      }}
      describeError={errorText}
      upload={uploadCover.bind(null, tripId)}
      remove={removeCover.bind(null, tripId)}
    />
  )
}
