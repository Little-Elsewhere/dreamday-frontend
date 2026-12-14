'use client'

import { ImageUp, Trash2 } from 'lucide-react'
import { type ReactNode, useActionState, useRef, useState, useTransition } from 'react'

import { Button } from '@/components/ui/button'
import { FormAlert } from '@/features/auth/components/form-alert'
import { type FormState, idleState } from '@/features/auth/form-state'

const MAX_IMAGE_BYTES = 5 * 1024 * 1024

type ImageUploadProps = {
  name: string
  hasImage: boolean
  preview: ReactNode
  hint: string
  labels: { upload: string; replace: string; remove: string; uploaded: string; removed: string }
  describeError: (code: string) => string
  upload: (previous: FormState, formData: FormData) => Promise<FormState>
  remove: () => Promise<FormState>
  className?: string
}

export function ImageUpload({
  name,
  hasImage,
  preview,
  hint,
  labels,
  describeError,
  upload,
  remove,
  className,
}: ImageUploadProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [uploadState, uploadAction, uploading] = useActionState(upload, idleState)
  const [removeState, setRemoveState] = useActionState(
    (_previous: FormState, next: FormState) => next,
    idleState,
  )
  const [removing, startRemoving] = useTransition()
  const [tooLarge, setTooLarge] = useState(false)
  const state = removeState.status !== 'idle' && !uploading ? removeState : uploadState
  const errorCode = tooLarge
    ? 'payload_too_large'
    : (state.fields?.[name]?.[0] ?? (state.status === 'error' ? state.code : undefined))

  return (
    <div className={className}>
      {preview}
      <div className="flex flex-col gap-3">
        <p className="text-muted-foreground text-sm">{hint}</p>
        <form ref={formRef} action={uploadAction} className="flex flex-wrap gap-3">
          <input
            id={name}
            name={name}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              const oversized = Boolean(file && file.size > MAX_IMAGE_BYTES)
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
            {hasImage ? labels.replace : labels.upload}
          </Button>
          {hasImage && (
            <Button
              type="button"
              variant="ghost"
              disabled={uploading || removing}
              onClick={() =>
                startRemoving(async () => {
                  setRemoveState(await remove())
                })
              }
            >
              <Trash2 data-icon="inline-start" />
              {labels.remove}
            </Button>
          )}
        </form>
        {errorCode && <FormAlert tone="error">{describeError(errorCode)}</FormAlert>}
        {!tooLarge && state.status === 'success' && state.code && (
          <FormAlert tone="success">
            {state.code === 'removed' ? labels.removed : labels.uploaded}
          </FormAlert>
        )}
      </div>
    </div>
  )
}
