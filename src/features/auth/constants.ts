export const PASSWORD_LENGTH = { min: 8, max: 128 } as const

export const DISPLAY_NAME_LENGTH = { min: 1, max: 50 } as const

export const PASSWORD_PATTERNS = {
  uppercase: /\p{Uppercase}/u,
  lowercase: /\p{Lowercase}/u,
  digit: /\p{N}/u,
  special: /[^\p{Alphabetic}\p{N}\s]/u,
} as const

export const NEXT_PATH_PATTERNS = {
  internal: /^\/(?![/\\])/,
} as const
