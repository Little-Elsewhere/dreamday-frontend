'use server'

import { revalidatePath } from 'next/cache'

import { callAsUser } from '@/features/auth/call-as-user'
import { type FormState, fromApiError, fromZodError, readFields } from '@/features/auth/form-state'
import { displayNameSchema } from '@/features/auth/schemas'
import { removeImage, uploadImage } from '@/features/auth/upload-image'
import type { ApiResult } from '@/lib/api/backend'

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
  const state = await uploadImage(formData, 'avatar', '/me/avatar', '/profile')
  revalidatePath('/', 'layout')
  return state
}

export async function removeAvatar(): Promise<FormState> {
  const state = await removeImage('/me/avatar', '/profile')
  revalidatePath('/', 'layout')
  return state
}
