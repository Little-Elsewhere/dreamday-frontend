'use server'

import { revalidatePath } from 'next/cache'
import { getLocale } from 'next-intl/server'

import { callAsUser } from '@/features/auth/call-as-user'
import { type FormState, fromApiError, fromZodError, readFields } from '@/features/auth/form-state'
import { removeImage, uploadImage } from '@/features/auth/upload-image'
import { tripSchema } from '@/features/trips/schemas'
import type { Trip, Visibility } from '@/features/trips/types'
import { redirect } from '@/i18n/navigation'

const TRIP_FIELDS = [
  'name',
  'destination',
  'description',
  'start_date',
  'end_date',
  'default_timezone',
  'currency',
] as const

function readTrip(formData: FormData) {
  const values = readFields(formData, TRIP_FIELDS)
  return { values, parsed: tripSchema.safeParse(values) }
}

export async function createTrip(_previous: FormState, formData: FormData): Promise<FormState> {
  const { values, parsed } = readTrip(formData)
  if (!parsed.success) {
    return fromZodError(parsed.error, values)
  }
  const result = await callAsUser<Trip>(
    '/trips',
    { method: 'POST', body: parsed.data },
    '/trips/new',
  )
  if (!result.ok) {
    return fromApiError(result.error, values)
  }
  revalidatePath('/[locale]/trips', 'page')
  redirect({ href: `/trips/${result.data.id}`, locale: await getLocale() })
  return { status: 'success' }
}

export async function updateTrip(
  tripId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const { values, parsed } = readTrip(formData)
  if (!parsed.success) {
    return fromZodError(parsed.error, values)
  }
  const result = await callAsUser<Trip>(
    `/trips/${tripId}`,
    { method: 'PUT', body: parsed.data },
    `/trips/${tripId}/edit`,
  )
  if (!result.ok) {
    return fromApiError(result.error, values)
  }
  revalidatePath('/[locale]/trips', 'layout')
  return { status: 'success', code: 'saved', values }
}

export async function changeVisibility(tripId: string, visibility: Visibility): Promise<FormState> {
  const result = await callAsUser<Trip>(
    `/trips/${tripId}/visibility`,
    { method: 'PUT', body: { visibility } },
    `/trips/${tripId}/edit`,
  )
  if (!result.ok) {
    return fromApiError(result.error, {})
  }
  revalidatePath('/[locale]/trips', 'layout')
  return { status: 'success', code: visibility }
}

export async function deleteTrip(tripId: string): Promise<FormState> {
  const result = await callAsUser(`/trips/${tripId}`, { method: 'DELETE' }, `/trips/${tripId}/edit`)
  if (!result.ok) {
    return fromApiError(result.error, {})
  }
  revalidatePath('/[locale]/trips', 'layout')
  redirect({ href: '/trips', locale: await getLocale() })
  return { status: 'success' }
}

export async function restoreTrip(tripId: string): Promise<FormState> {
  const result = await callAsUser<Trip>(
    `/trips/${tripId}/restore`,
    { method: 'POST' },
    '/trips/deleted',
  )
  if (!result.ok) {
    return fromApiError(result.error, {})
  }
  revalidatePath('/[locale]/trips', 'layout')
  return { status: 'success', code: 'restored', values: { name: result.data.name } }
}

export async function uploadCover(
  tripId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const state = await uploadImage(
    formData,
    'cover',
    `/trips/${tripId}/cover`,
    `/trips/${tripId}/edit`,
  )
  revalidatePath('/[locale]/trips', 'layout')
  return state
}

export async function removeCover(tripId: string): Promise<FormState> {
  const state = await removeImage(`/trips/${tripId}/cover`, `/trips/${tripId}/edit`)
  revalidatePath('/[locale]/trips', 'layout')
  return state
}
