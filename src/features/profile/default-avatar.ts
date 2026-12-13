export const AVATAR_COLORS = [
  'var(--avatar-sage)',
  'var(--avatar-sand)',
  'var(--avatar-sky)',
  'var(--avatar-rose)',
  'var(--avatar-lavender)',
  'var(--avatar-olive)',
] as const

export type DefaultAvatar = {
  initial: string
  color: (typeof AVATAR_COLORS)[number]
}

function hash(value: string): number {
  let result = 0x811c9dc5
  for (const char of value) {
    result ^= char.codePointAt(0) ?? 0
    result = Math.imul(result, 0x01000193) >>> 0
  }
  return result
}

function firstLetter(name: string): string {
  const normalized = name.normalize('NFC').trim()
  const segments = new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(normalized)
  const first = segments[Symbol.iterator]().next().value?.segment ?? '?'
  return first.toLocaleUpperCase()
}

export function defaultAvatar(displayName: string, userId: string): DefaultAvatar {
  return {
    initial: firstLetter(displayName),
    color: AVATAR_COLORS[hash(userId) % AVATAR_COLORS.length]!,
  }
}
