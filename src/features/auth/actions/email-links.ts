'use server'

import { getLocale } from 'next-intl/server'

import { type FormState, fromApiError, fromZodError, readFields } from '@/features/auth/form-state'
import { emailSchema } from '@/features/auth/schemas'
import { callBackend } from '@/lib/api/backend'

async function requestEmailLink(path: string, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['email'])
  const parsed = emailSchema.safeParse(values)
  if (!parsed.success) {
    return fromZodError(parsed.error, values)
  }
  const result = await callBackend(path, {
    method: 'POST',
    body: parsed.data,
    locale: await getLocale(),
  })
  if (!result.ok) {
    return fromApiError(result.error, values)
  }
  return { status: 'success', values }
}

export async function resendVerification(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  return requestEmailLink('/auth/resend-verification', formData)
}

export async function forgotPassword(_previous: FormState, formData: FormData): Promise<FormState> {
  return requestEmailLink('/auth/forgot-password', formData)
}

export async function verifyEmail(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['token', 'next'])
  const result = await callBackend('/auth/verify-email', {
    method: 'POST',
    body: { token: values.token },
  })
  if (!result.ok) {
    return fromApiError(result.error, values)
  }
  return { status: 'success', values }
}
