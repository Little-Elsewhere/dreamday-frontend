'use server'

import { revalidatePath } from 'next/cache'

import { callAsUser } from '@/features/auth/call-as-user'
import { type FormState, fromApiError, fromZodError, readFields } from '@/features/auth/form-state'
import { displayNameSchema } from '@/features/auth/schemas'
import type { ApiResult } from '@/lib/api/backend'

const MAX_AVATAR_BYTES = 5 * 1024 * 1024

function sendAsUser<T>(
  path: string,
  options: Parameters<typeof callAsUser>[1],
): Promise<ApiResult<T>> {
  return callAsUser<T>(path, options, '/profile')
}

export async function renameProfile(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['display_name'])
  const parsed = displayNameSchema.safeParse(values)
  if (!parsed.success) {
    return fromZodError(parsed.error, values)
  }
  const result = await sendAsUser('/me', { method: 'PATCH', body: parsed.data })
  if (!result.ok) {
    return fromApiError(result.error, values)
  }
  revalidatePath('/', 'layout')
  return { status: 'success', values: { display_name: parsed.data.display_name } }
}

export async function uploadAvatar(_previous: FormState, formData: FormData): Promise<FormState> {
  const file = formData.get('avatar')
  if (!(file instanceof File) || file.size === 0) {
    return { status: 'error', fields: { avatar: ['avatar_missing'] } }
  }
  if (file.size > MAX_AVATAR_BYTES) {
    return { status: 'error', fields: { avatar: ['payload_too_large'] } }
  }
  const result = await sendAsUser<null>('/me/avatar', {
    method: 'PUT',
    upload: {
      bytes: new Uint8Array(await file.arrayBuffer()),
      contentType: file.type || 'application/octet-stream',
    },
  })
  if (!result.ok) {
    if (result.status === 413) {
      return { status: 'error', fields: { avatar: ['payload_too_large'] } }
    }
    return fromApiError(result.error, {})
  }
  revalidatePath('/', 'layout')
  return { status: 'success', code: 'uploaded' }
}

export async function removeAvatar(): Promise<FormState> {
  const result = await sendAsUser('/me/avatar', { method: 'DELETE' })
  if (!result.ok) {
    return fromApiError(result.error, {})
  }
  revalidatePath('/', 'layout')
  return { status: 'success', code: 'removed' }
}
