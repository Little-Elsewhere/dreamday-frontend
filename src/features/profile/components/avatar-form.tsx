'use client'

import { ImageUp, Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useActionState, useRef, useState, useTransition } from 'react'

import { Button } from '@/components/ui/button'
import { UserAvatar } from '@/components/user-avatar'
import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { type FormState, idleState } from '@/features/auth/form-state'
import { removeAvatar, uploadAvatar } from '@/features/profile/actions/profile'

const MAX_AVATAR_BYTES = 5 * 1024 * 1024

type AvatarFormProps = {
  userId: string
  displayName: string
  avatarUrl: string | null
}

export function AvatarForm({ userId, displayName, avatarUrl }: AvatarFormProps) {
  const t = useTranslations('profile')
  const errorText = useErrorText()
  const formRef = useRef<HTMLFormElement>(null)
  const [uploadState, upload, uploading] = useActionState(uploadAvatar, idleState)
  const [removeState, setRemoveState] = useActionState(
    (_previous: FormState, next: FormState) => next,
    idleState,
  )
  const [removing, startRemoving] = useTransition()
  const [tooLarge, setTooLarge] = useState(false)
  const state = removeState.status !== 'idle' && !uploading ? removeState : uploadState
  const fieldCode = tooLarge ? 'payload_too_large' : state.fields?.avatar?.[0]
  const message = fieldCode
    ? t.has(`errors.${fieldCode}`)
      ? t(`errors.${fieldCode}`)
      : errorText(fieldCode)
    : null

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
      <UserAvatar
        userId={userId}
        displayName={displayName}
        avatarUrl={avatarUrl}
        className="size-24 text-3xl font-light"
      />
      <div className="flex flex-col gap-3">
        <p className="text-muted-foreground text-sm">{t('avatar.hint')}</p>
        <form ref={formRef} action={upload} className="flex flex-wrap gap-3">
          <input
            id="avatar"
            name="avatar"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              const oversized = Boolean(file && file.size > MAX_AVATAR_BYTES)
              setTooLarge(oversized)
              if (oversized) {
                event.currentTarget.value = ''
                return
              }
              formRef.current?.requestSubmit()
            }}
          />
          <Button
            type="button"
            variant="outline"
            disabled={uploading || removing}
            onClick={() => formRef.current?.querySelector('input')?.click()}
          >
            <ImageUp data-icon="inline-start" />
            {avatarUrl ? t('avatar.replace') : t('avatar.upload')}
          </Button>
          {avatarUrl && (
            <Button
              type="button"
              variant="ghost"
              disabled={uploading || removing}
              onClick={() =>
                startRemoving(async () => {
                  setRemoveState(await removeAvatar())
                })
              }
            >
              <Trash2 data-icon="inline-start" />
              {t('avatar.remove')}
            </Button>
          )}
        </form>
        {message && <FormAlert tone="error">{message}</FormAlert>}
        {!tooLarge && state.status === 'error' && !fieldCode && state.code && (
          <FormAlert tone="error">{errorText(state.code)}</FormAlert>
        )}
        {!tooLarge && state.status === 'success' && state.code && (
          <FormAlert tone="success">
            {state.code === 'removed' ? t('avatar.removed') : t('avatar.uploaded')}
          </FormAlert>
        )}
      </div>
    </div>
  )
}
