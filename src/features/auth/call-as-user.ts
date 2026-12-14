import 'server-only'

import { getLocale } from 'next-intl/server'

import { clearSessionToken, readSessionToken } from '@/features/auth/session'
import { redirect } from '@/i18n/navigation'
import { type ApiResult, callBackend } from '@/lib/api/backend'

type UserCallOptions = Omit<NonNullable<Parameters<typeof callBackend>[1]>, 'token' | 'locale'>

export async function callAsUser<T = null>(
  path: string,
  options: UserCallOptions,
  returnTo: string,
): Promise<ApiResult<T>> {
  const locale = await getLocale()
  const result = await callBackend<T>(path, { ...options, token: await readSessionToken(), locale })
  if (!result.ok && result.status === 401) {
    await clearSessionToken()
    redirect({ href: `/login?next=${encodeURIComponent(returnTo)}`, locale })
  }
  return result
}
