import type { ReactNode } from 'react'

export function AuthPanel({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-light tracking-tight text-balance">{title}</h1>
        {subtitle && <p className="text-muted-foreground leading-relaxed">{subtitle}</p>}
      </div>
      {children}
      {footer && <div className="text-muted-foreground text-sm">{footer}</div>}
    </div>
  )
}
