'use client'

import { useTranslations } from 'next-intl'

import { ImageUpload } from '@/components/image-upload'
import { UserAvatar } from '@/components/user-avatar'
import { useErrorText } from '@/features/auth/components/error-text'
import { removeAvatar, uploadAvatar } from '@/features/profile/actions/profile'

type AvatarFormProps = {
  userId: string
  displayName: string
  avatarUrl: string | null
}

export function AvatarForm({ userId, displayName, avatarUrl }: AvatarFormProps) {
  const t = useTranslations('profile')
  const errorText = useErrorText()

  return (
    <ImageUpload
      name="avatar"
      hasImage={Boolean(avatarUrl)}
      className="flex flex-col gap-6 sm:flex-row sm:items-center"
      preview={
        <UserAvatar
          userId={userId}
          displayName={displayName}
          avatarUrl={avatarUrl}
          className="size-24 text-3xl font-light"
        />
      }
      hint={t('avatar.hint')}
      labels={{
        upload: t('avatar.upload'),
        replace: t('avatar.replace'),
        remove: t('avatar.remove'),
        uploaded: t('avatar.uploaded'),
        removed: t('avatar.removed'),
      }}
      describeError={(code) => (t.has(`errors.${code}`) ? t(`errors.${code}`) : errorText(code))}
      upload={uploadAvatar}
      remove={removeAvatar}
    />
  )
}
