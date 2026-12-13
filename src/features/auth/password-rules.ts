import { PASSWORD_LENGTH, PASSWORD_PATTERNS } from '@/features/auth/constants'

export type PasswordErrorCode =
  | 'password_length'
  | 'password_missing_uppercase'
  | 'password_missing_lowercase'
  | 'password_missing_digit'
  | 'password_missing_special'

export function listPasswordErrors(value: string): PasswordErrorCode[] {
  const password = value.normalize('NFC')
  const length = [...password].length
  const errors: PasswordErrorCode[] = []
  if (length < PASSWORD_LENGTH.min || length > PASSWORD_LENGTH.max) {
    errors.push('password_length')
  }
  if (!PASSWORD_PATTERNS.uppercase.test(password)) {
    errors.push('password_missing_uppercase')
  }
  if (!PASSWORD_PATTERNS.lowercase.test(password)) {
    errors.push('password_missing_lowercase')
  }
  if (!PASSWORD_PATTERNS.digit.test(password)) {
    errors.push('password_missing_digit')
  }
  if (!PASSWORD_PATTERNS.special.test(password)) {
    errors.push('password_missing_special')
  }
  return errors
}
