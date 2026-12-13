'use server'

import { getLocale } from 'next-intl/server'

import { clearSessionToken, readSessionToken } from '@/features/auth/session'
import { redirect } from '@/i18n/navigation'
import { callBackend } from '@/lib/api/backend'

export async function logout(): Promise<void> {
  const token = await readSessionToken()
  if (token) {
    await callBackend('/auth/logout', { method: 'POST', token })
  }
  await clearSessionToken()
  redirect({ href: '/login', locale: await getLocale() })
}
