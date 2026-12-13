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
import { APP_HOME } from '@/features/auth/routes'
import { loginSchema } from '@/features/auth/schemas'
import { storeSessionToken } from '@/features/auth/session'
import { redirect } from '@/i18n/navigation'
import { callBackend } from '@/lib/api/backend'

export async function login(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ['email', 'password', 'next'])
  const kept = withoutSecrets(values)
  const parsed = loginSchema.safeParse(values)
  if (!parsed.success) {
    return fromZodError(parsed.error, kept)
  }
  const locale = await getLocale()
  const result = await callBackend<{ token: string }>('/auth/login', {
    method: 'POST',
    body: parsed.data,
    locale,
  })
  if (!result.ok) {
    return fromApiError(result.error, kept)
  }
  await storeSessionToken(result.data.token)
  redirect({ href: toSafeNextPath(values.next) ?? APP_HOME, locale })
  return { status: 'success' }
}
