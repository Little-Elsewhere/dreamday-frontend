'use client'

import type { ComponentProps, ReactNode } from 'react'

import { Label } from '@/components/ui/label'
import { FieldErrors } from '@/features/auth/components/field-errors'
import { cn } from '@/lib/utils'

const CONTROL =
  'border-input bg-card focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 w-full min-w-0 rounded-lg border px-3.5 text-base transition-colors outline-none focus-visible:ring-3 aria-invalid:ring-3 md:text-sm'

type ControlFrameProps = {
  name: string
  label: string
  codes?: string[]
  hint?: ReactNode
  children: (props: {
    id: string
    name: string
    'aria-invalid'?: true
    'aria-describedby'?: string
  }) => ReactNode
}

function ControlFrame({ name, label, codes, hint, children }: ControlFrameProps) {
  const invalid = Boolean(codes?.length)
  const errorId = `${name}-error`
  const hintId = `${name}-hint`
  const describedBy = [invalid ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ')

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      {children({
        id: name,
        name,
        'aria-invalid': invalid || undefined,
        'aria-describedby': describedBy || undefined,
      })}
      {hint && (
        <p id={hintId} className="text-muted-foreground text-xs">
          {hint}
        </p>
      )}
      <FieldErrors id={errorId} codes={codes} />
    </div>
  )
}

type TextareaFieldProps = ComponentProps<'textarea'> & {
  name: string
  label: string
  codes?: string[]
}

export function TextareaField({ name, label, codes, className, ...rest }: TextareaFieldProps) {
  return (
    <ControlFrame name={name} label={label} codes={codes}>
      {(control) => (
        <textarea {...control} {...rest} className={cn(CONTROL, 'min-h-28 py-2.5', className)} />
      )}
    </ControlFrame>
  )
}

type SelectFieldProps = ComponentProps<'select'> & {
  name: string
  label: string
  codes?: string[]
  hint?: ReactNode
  options: { value: string; label: string }[]
}

export function SelectField({ name, label, codes, hint, options, ...rest }: SelectFieldProps) {
  return (
    <ControlFrame name={name} label={label} codes={codes} hint={hint}>
      {(control) => (
        <select {...control} {...rest} className={cn(CONTROL, 'h-11')}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </ControlFrame>
  )
}
