'use server'

import { getLocale } from 'next-intl/server'

import {
  type FormState,
  fromApiError,
  fromZodError,
  readFields,
  withoutSecrets,
} from '@/features/auth/form-state'
import { toSafeNextPath } from '@/features/auth/next-path'
import { registerSchema } from '@/features/auth/schemas'
import { callBackend } from '@/lib/api/backend'

export async function register(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['email', 'password', 'display_name', 'next'])
  const kept = withoutSecrets(values)
  const parsed = registerSchema.safeParse(values)
  if (!parsed.success) {
    return fromZodError(parsed.error, kept)
  }
  const next = toSafeNextPath(values.next)
  const result = await callBackend('/auth/register', {
    method: 'POST',
    body: next ? { ...parsed.data, next } : parsed.data,
    locale: await getLocale(),
  })
  if (!result.ok) {
    return fromApiError(result.error, kept)
  }
  return { status: 'success', values: { ...kept, email: parsed.data.email } }
}
