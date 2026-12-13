import { describe, expect, it } from 'vitest'

import { AVATAR_COLORS, defaultAvatar } from '@/features/profile/default-avatar'

describe('defaultAvatar', () => {
  it('USER-PROFILE-S13 shows the same initial on the same color everywhere', () => {
    const id = '0193c0de-7a1b-7c2d-8e3f-123456789abc'

    const first = defaultAvatar('An', id)
    const second = defaultAvatar('An', id)

    expect(first).toEqual({ initial: 'A', color: second.color })
    expect(AVATAR_COLORS).toContain(first.color)
  })

  it('takes the first letter of a Vietnamese name, even when decomposed', () => {
    expect(defaultAvatar('  đức  ', 'x').initial).toBe('Đ')
    expect(defaultAvatar('ên', 'x').initial).toBe('Ê')
  })

  it('spreads users over the palette', () => {
    const colors = new Set(
      Array.from({ length: 40 }, (_, index) => defaultAvatar('An', `user-${index}`).color),
    )

    expect(colors.size).toBeGreaterThan(3)
  })
})
