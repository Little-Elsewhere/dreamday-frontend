'use client'

import { useErrorText } from '@/features/auth/components/error-text'

export function FieldErrors({ id, codes }: { id: string; codes?: string[] }) {
  const errorText = useErrorText()
  if (!codes?.length) {
    return null
  }
  return (
    <ul id={id} className="text-destructive flex flex-col gap-1 text-sm">
      {codes.map((code) => (
        <li key={code}>{errorText(code)}</li>
      ))}
    </ul>
  )
}
