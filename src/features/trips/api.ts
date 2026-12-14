import 'server-only'

import { cache } from 'react'

import { callAsUser } from '@/features/auth/call-as-user'
import { readSessionToken } from '@/features/auth/session'
import type { PublicTrip, Trip } from '@/features/trips/types'
import { callBackend } from '@/lib/api/backend'

export async function listTrips(): Promise<Trip[]> {
  const result = await callAsUser<Trip[]>('/trips', {}, '/trips')
  return result.ok ? result.data : []
}

export async function listDeletedTrips(): Promise<Trip[]> {
  const result = await callAsUser<Trip[]>('/trips/deleted', {}, '/trips/deleted')
  return result.ok ? result.data : []
}

export const findMemberTrip = cache(async (id: string): Promise<Trip | null> => {
  const token = await readSessionToken()
  if (!token) {
    return null
  }
  const result = await callBackend<Trip>(`/trips/${encodeURIComponent(id)}`, { token })
  return result.ok ? result.data : null
})

export const findPublicTrip = cache(async (id: string): Promise<PublicTrip | null> => {
  const result = await callBackend<PublicTrip>(`/public/trips/${encodeURIComponent(id)}`)
  return result.ok ? result.data : null
})
