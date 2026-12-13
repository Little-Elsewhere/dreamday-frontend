'use client'

import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { useFormStatus } from 'react-dom'

import { Button } from '@/components/ui/button'

export function SubmitButton({
  children,
  variant = 'default',
}: {
  children: ReactNode
  variant?: 'default' | 'outline'
}) {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" size="lg" variant={variant} disabled={pending} className="w-full">
      {pending && <Loader2 data-icon="inline-start" className="animate-spin" />}
      {children}
    </Button>
  )
}
