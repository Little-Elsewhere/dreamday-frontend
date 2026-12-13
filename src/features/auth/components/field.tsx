'use client'

import type { ComponentProps, ReactNode } from 'react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldErrors } from '@/features/auth/components/field-errors'

type FieldProps = ComponentProps<typeof Input> & {
  name: string
  label: string
  codes?: string[]
  hint?: ReactNode
}

export function Field({ name, label, codes, hint, ...input }: FieldProps) {
  const errorId = `${name}-error`
  const invalid = Boolean(codes?.length)

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        {...input}
      />
      {hint}
      <FieldErrors id={errorId} codes={codes} />
    </div>
  )
}
