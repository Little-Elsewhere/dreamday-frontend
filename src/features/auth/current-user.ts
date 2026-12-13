import 'server-only'

import { cache } from 'react'

import { readSessionToken } from '@/features/auth/session'
import { callBackend } from '@/lib/api/backend'

export type CurrentUser = {
  id: string
  email: string
  display_name: string
  avatar_url: string | null
  created_at: string
}

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const token = await readSessionToken()
  if (!token) {
    return null
  }
  const result = await callBackend<CurrentUser>('/me', { token })
  return result.ok ? result.data : null
})
