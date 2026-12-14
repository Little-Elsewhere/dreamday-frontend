import 'server-only'

import { getLocale } from 'next-intl/server'

import { clearSessionToken, readSessionToken } from '@/features/auth/session'
import { redirect } from '@/i18n/navigation'
import { type ApiResult, callBackend } from '@/lib/api/backend'

type UserCallOptions = Omit<NonNullable<Parameters<typeof callBackend>[1]>, 'token' | 'locale'>

async function call<T>(
  path: string,
  options: UserCallOptions,
  returnTo: string,
  onUnauthenticated: () => Promise<void>,
): Promise<ApiResult<T>> {
  const locale = await getLocale()
  const result = await callBackend<T>(path, { ...options, token: await readSessionToken(), locale })
  if (!result.ok && result.status === 401) {
    await onUnauthenticated()
    redirect({ href: `/login?next=${encodeURIComponent(returnTo)}`, locale })
  }
  return result
}

export function callAsUser<T = null>(
  path: string,
  options: UserCallOptions,
  returnTo: string,
): Promise<ApiResult<T>> {
  return call<T>(path, options, returnTo, clearSessionToken)
}

export function readAsUser<T>(path: string, returnTo: string): Promise<ApiResult<T>> {
  return call<T>(path, {}, returnTo, async () => {})
}
