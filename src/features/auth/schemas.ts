import { z } from 'zod'

import { DISPLAY_NAME_LENGTH } from '@/features/auth/constants'
import { listPasswordErrors } from '@/features/auth/password-rules'

const email = z
  .string()
  .trim()
  .pipe(z.email({ error: 'email_invalid' }))

const newPassword = z.string().superRefine((value, context) => {
  for (const code of listPasswordErrors(value)) {
    context.addIssue({ code: 'custom', message: code })
  }
})

const displayName = z
  .string()
  .trim()
  .min(DISPLAY_NAME_LENGTH.min, { error: 'display_name_length' })
  .max(DISPLAY_NAME_LENGTH.max, { error: 'display_name_length' })

export const registerSchema = z.object({ email, password: newPassword, display_name: displayName })

export const loginSchema = z.object({ email, password: z.string().min(1) })

export const emailSchema = z.object({ email })

export const resetPasswordSchema = z.object({ token: z.string().min(1), password: newPassword })

export const changePasswordSchema = z.object({
  current_password: z.string().min(1),
  new_password: newPassword,
})

export const displayNameSchema = z.object({ display_name: displayName })
