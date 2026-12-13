import { NEXT_PATH_PATTERNS } from '@/features/auth/constants'

export function toSafeNextPath(value: string | null | undefined): string | null {
  if (!value || !NEXT_PATH_PATTERNS.internal.test(value)) {
    return null
  }
  return value
}
