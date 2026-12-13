'use client'

import { CircleCheck } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useActionState } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { verifyEmail } from '@/features/auth/actions/email-links'
import { AuthPanel } from '@/features/auth/components/auth-panel'
import { useErrorText } from '@/features/auth/components/error-text'
import { FormAlert } from '@/features/auth/components/form-alert'
import { ResendVerificationForm } from '@/features/auth/components/resend-verification-form'
import { SubmitButton } from '@/features/auth/components/submit-button'
import { idleState } from '@/features/auth/form-state'
import { Link } from '@/i18n/navigation'

export function VerifyEmailForm({ token, next }: { token: string; next?: string }) {
  const t = useTranslations('auth')
  const errorText = useErrorText()
  const [state, action] = useActionState(verifyEmail, idleState)
  const loginHref = next ? { pathname: '/login', query: { next } } : '/login'

  if (state.status === 'success') {
    return (
      <AuthPanel title={t('verify.doneTitle')} subtitle={t('verify.doneBody')}>
        <div className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
          <CircleCheck aria-hidden className="size-5" />
        </div>
        <Link href={loginHref} className={buttonVariants({ size: 'lg', className: 'w-full' })}>
          {t('verify.login')}
        </Link>
      </AuthPanel>
    )
  }

  if (state.status === 'error' && state.code) {
    return (
      <AuthPanel title={t('verify.resendTitle')} subtitle={t('verify.resendBody')}>
        <FormAlert tone="error">{errorText(state.code)}</FormAlert>
        <ResendVerificationForm label={t('verify.resendSubmit')} askEmail />
      </AuthPanel>
    )
  }

  return (
    <AuthPanel title={t('verify.title')} subtitle={t('verify.body')}>
      <form action={action}>
        <input type="hidden" name="token" value={token} />
        <input type="hidden" name="next" value={next ?? ''} />
        <SubmitButton>{t('verify.submit')}</SubmitButton>
      </form>
    </AuthPanel>
  )
}
