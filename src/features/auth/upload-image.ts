import 'server-only'

import { callAsUser } from '@/features/auth/call-as-user'
import { type FormState, fromApiError } from '@/features/auth/form-state'

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024

export async function uploadImage(
  formData: FormData,
  field: string,
  path: string,
  returnTo: string,
): Promise<FormState> {
  const file = formData.get(field)
  if (!(file instanceof File) || file.size === 0) {
    return { status: 'error', fields: { [field]: [`${field}_missing`] } }
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { status: 'error', fields: { [field]: ['payload_too_large'] } }
  }
  const result = await callAsUser(
    path,
    {
      method: 'PUT',
      upload: {
        bytes: new Uint8Array(await file.arrayBuffer()),
        contentType: file.type || 'application/octet-stream',
      },
    },
    returnTo,
  )
  if (!result.ok) {
    if (result.status === 413) {
      return { status: 'error', fields: { [field]: ['payload_too_large'] } }
    }
    return fromApiError(result.error, {})
  }
  return { status: 'success', code: 'uploaded' }
}

export async function removeImage(path: string, returnTo: string): Promise<FormState> {
  const result = await callAsUser(path, { method: 'DELETE' }, returnTo)
  if (!result.ok) {
    return fromApiError(result.error, {})
  }
  return { status: 'success', code: 'removed' }
}
