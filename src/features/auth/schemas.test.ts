import { describe, expect, it } from 'vitest'

import { registerSchema } from '@/features/auth/schemas'

function listFieldCodes(input: unknown): Record<string, string[]> {
  const result = registerSchema.safeParse(input)
  if (result.success) {
    return {}
  }
  const fields: Record<string, string[]> = {}
  for (const issue of result.error.issues) {
    const field = String(issue.path[0])
    fields[field] = [...(fields[field] ?? []), issue.message]
  }
  return fields
}

describe('registerSchema', () => {
  it('reports every field with the backend error codes', () => {
    expect(listFieldCodes({ email: 'an@', password: 'dalat', display_name: '   ' })).toEqual({
      email: ['email_invalid'],
      password: [
        'password_length',
        'password_missing_uppercase',
        'password_missing_digit',
        'password_missing_special',
      ],
      display_name: ['display_name_length'],
    })
  })

  it('accepts a valid registration', () => {
    expect(
      listFieldCodes({ email: 'an@example.com', password: 'Dalat@2026', display_name: ' An ' }),
    ).toEqual({})
  })
})
