'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function FormAlert({
  tone,
  children,
}: {
  tone: 'error' | 'success' | 'info'
  children: ReactNode
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-lg border px-4 py-3 text-sm leading-relaxed',
        tone === 'error' && 'border-destructive/25 bg-destructive/5 text-destructive',
        tone === 'success' && 'border-success/25 bg-success/5 text-foreground',
        tone === 'info' && 'border-border bg-muted/60 text-foreground',
      )}
    >
      {children}
    </div>
  )
}
