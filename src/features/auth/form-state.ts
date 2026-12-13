import type { z } from 'zod'

import type { ApiError } from '@/lib/api/backend'

export type FieldCodes = Record<string, string[]>

export type FormState = {
  status: 'idle' | 'error' | 'success'
  code?: string
  fields?: FieldCodes
  values?: Record<string, string>
}

export const idleState: FormState = { status: 'idle' }

export function fromZodError(error: z.ZodError, values: Record<string, string>): FormState {
  const fields: FieldCodes = {}
  for (const issue of error.issues) {
    const field = String(issue.path[0])
    fields[field] = [...(fields[field] ?? []), issue.message]
  }
  return { status: 'error', code: 'validation_failed', fields, values }
}

export function fromApiError(error: ApiError, values: Record<string, string>): FormState {
  return { status: 'error', code: error.code, fields: error.fields, values }
}

export function readFields<K extends string>(
  formData: FormData,
  names: readonly K[],
): Record<K, string> {
  const entries = names.map((name) => {
    const value = formData.get(name)
    return [name, typeof value === 'string' ? value : '']
  })
  return Object.fromEntries(entries) as Record<K, string>
}

export function withoutSecrets(values: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(values).filter(([name]) => !name.includes('password')))
}
