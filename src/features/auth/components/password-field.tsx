'use client'

import { Check, Eye, EyeOff } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldErrors } from '@/features/auth/components/field-errors'
import { listPasswordErrors, type PasswordErrorCode } from '@/features/auth/password-rules'
import { cn } from '@/lib/utils'

const RULES: { code: PasswordErrorCode; label: string }[] = [
  { code: 'password_length', label: 'length' },
  { code: 'password_missing_uppercase', label: 'uppercase' },
  { code: 'password_missing_lowercase', label: 'lowercase' },
  { code: 'password_missing_digit', label: 'digit' },
  { code: 'password_missing_special', label: 'special' },
]

type PasswordFieldProps = {
  name: string
  label: string
  codes?: string[]
  autoComplete: 'current-password' | 'new-password'
  showRules?: boolean
}

export function PasswordField({
  name,
  label,
  codes,
  autoComplete,
  showRules = false,
}: PasswordFieldProps) {
  const t = useTranslations('auth')
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState('')
  const unmet = listPasswordErrors(value)
  const invalid = Boolean(codes?.length)
  const errorId = `${name}-error`
  const rulesId = `${name}-rules`

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={
            [invalid ? errorId : '', showRules ? rulesId : ''].filter(Boolean).join(' ') ||
            undefined
          }
          className="pr-12"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? t('fields.hidePassword') : t('fields.showPassword')}
          aria-pressed={visible}
          className="text-muted-foreground absolute inset-y-0 right-1 my-auto"
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      </div>
      {showRules && (
        <div id={rulesId} className="bg-muted/60 rounded-lg px-4 py-3">
          <p className="text-muted-foreground text-xs font-medium tracking-wide">
            {t('passwordRules.title')}
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
            {RULES.map((rule) => {
              const met = value.length > 0 && !unmet.includes(rule.code)
              return (
                <li
                  key={rule.code}
                  className={cn(
                    'flex items-center gap-2 transition-colors',
                    met ? 'text-success' : 'text-muted-foreground',
                  )}
                >
                  <Check
                    aria-hidden
                    className={cn(
                      'size-3.5 transition-opacity',
                      met ? 'opacity-100' : 'opacity-30',
                    )}
                  />
                  {t(`passwordRules.${rule.label}`)}
                </li>
              )
            })}
          </ul>
        </div>
      )}
      <FieldErrors id={errorId} codes={codes} />
    </div>
  )
}
