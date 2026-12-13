import Image from 'next/image'

import { defaultAvatar } from '@/features/profile/default-avatar'
import { cn } from '@/lib/utils'

type UserAvatarProps = {
  userId: string
  displayName: string
  avatarUrl: string | null
  className?: string
}

export function UserAvatar({ userId, displayName, avatarUrl, className }: UserAvatarProps) {
  const fallback = defaultAvatar(displayName, userId)

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium select-none',
        className,
      )}
      style={
        avatarUrl ? undefined : { backgroundColor: fallback.color, color: 'var(--avatar-ink)' }
      }
      data-avatar={avatarUrl ? 'photo' : 'initial'}
    >
      {avatarUrl ? (
        <Image src={avatarUrl} alt="" fill unoptimized sizes="96px" className="object-cover" />
      ) : (
        <span aria-hidden>{fallback.initial}</span>
      )}
    </span>
  )
}
