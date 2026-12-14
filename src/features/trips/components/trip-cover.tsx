import Image from 'next/image'

import { cn } from '@/lib/utils'

type TripCoverProps = {
  url: string | null
  alt: string
  className?: string
  priority?: boolean
}

export function TripCover({ url, alt, className, priority = false }: TripCoverProps) {
  return (
    <div
      className={cn(
        'bg-accent relative overflow-hidden',
        !url &&
          'bg-[radial-gradient(120%_90%_at_10%_0%,var(--accent),transparent),linear-gradient(135deg,var(--card),var(--muted))]',
        className,
      )}
    >
      {url && (
        <Image
          src={url}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-cover"
        />
      )}
    </div>
  )
}
