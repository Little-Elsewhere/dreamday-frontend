'use server'

import { getLocale } from 'next-intl/server'

import { type FormState, fromApiError, fromZodError, readFields } from '@/features/auth/form-state'
import { changePasswordSchema, resetPasswordSchema } from '@/features/auth/schemas'
import { clearSessionToken, readSessionToken } from '@/features/auth/session'
import { redirect } from '@/i18n/navigation'
import { callBackend } from '@/lib/api/backend'

export async function resetPassword(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['token', 'password'])
  const kept = { token: values.token }
  const parsed = resetPasswordSchema.safeParse(values)
  if (!parsed.success) {
    return fromZodError(parsed.error, kept)
  }
  const result = await callBackend('/auth/reset-password', { method: 'POST', body: parsed.data })
  if (!result.ok) {
    return fromApiError(result.error, kept)
  }
  redirect({ href: '/login?reset=1', locale: await getLocale() })
  return { status: 'success' }
}

export async function changePassword(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['current_password', 'new_password'])
  const parsed = changePasswordSchema.safeParse(values)
  if (!parsed.success) {
    return fromZodError(parsed.error, {})
  }
  const token = await readSessionToken()
  const result = await callBackend('/auth/change-password', {
    method: 'POST',
    body: parsed.data,
    token,
  })
  if (!result.ok) {
    if (result.status === 401) {
      await clearSessionToken()
      redirect({ href: '/login?next=/settings/password', locale: await getLocale() })
    }
    return fromApiError(result.error, {})
  }
  return { status: 'success' }
}
