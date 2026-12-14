import { Pencil } from 'lucide-react'
import { getFormatter, getLocale, getTranslations } from 'next-intl/server'
import type { ReactNode } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { UserAvatar } from '@/components/user-avatar'
import { TripCover } from '@/features/trips/components/trip-cover'
import { formatTripDates } from '@/features/trips/format'
import type { PublicTrip, Trip, TripDetails } from '@/features/trips/types'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

async function TripLayout({
  trip,
  eyebrow,
  actions,
  footer,
}: {
  trip: TripDetails
  eyebrow: ReactNode
  actions?: ReactNode
  footer?: ReactNode
}) {
  const t = await getTranslations('trips')
  const format = await getFormatter()
  const currencyName = new Intl.DisplayNames(await getLocale(), { type: 'currency' })

  return (
    <article className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-10 px-6 py-12 md:px-10 md:py-16">
      <TripCover
        url={trip.cover_url}
        alt={t('cover.alt', { name: trip.name })}
        priority
        className="aspect-[16/9] rounded-2xl border md:aspect-[21/9]"
      />
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase">
            <span aria-hidden className="bg-highlight h-px w-8" />
            {eyebrow}
          </div>
          <h1 className="text-3xl font-light tracking-tight text-balance md:text-5xl">
            {trip.name}
          </h1>
        </div>
        {actions}
      </header>
      <dl className="grid grid-cols-2 gap-6 border-y py-6 lg:grid-cols-4">
        {trip.destination && <Fact label={t('page.destination')}>{trip.destination}</Fact>}
        <Fact label={t('page.dates')}>
          {formatTripDates(format, trip.start_date, trip.end_date)}
        </Fact>
        <Fact label={t('page.timezone')}>{trip.default_timezone.replaceAll('_', ' ')}</Fact>
        <Fact label={t('page.currency')}>{currencyName.of(trip.currency) ?? trip.currency}</Fact>
      </dl>
      {trip.description && (
        <p className="text-foreground/90 max-w-2xl leading-relaxed whitespace-pre-line">
          {trip.description}
        </p>
      )}
      {footer}
    </article>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-muted-foreground text-xs tracking-[0.15em] uppercase">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export async function MemberTripView({ trip }: { trip: Trip }) {
  const t = await getTranslations('trips')

  return (
    <TripLayout
      trip={trip}
      eyebrow={
        <>
          <span>{t(`roles.${trip.role}`)}</span>
          <span aria-hidden>·</span>
          <span>{t(`visibility.${trip.visibility}`)}</span>
        </>
      }
      actions={
        trip.role === 'owner' && (
          <Link
            href={`/trips/${trip.id}/edit`}
            className={cn(buttonVariants({ variant: 'outline' }), 'self-start sm:self-auto')}
          >
            <Pencil data-icon="inline-start" />
            {t('page.edit')}
          </Link>
        )
      }
    />
  )
}

export async function PublicTripView({ trip }: { trip: PublicTrip }) {
  const t = await getTranslations('trips')

  return (
    <TripLayout
      trip={trip}
      eyebrow={<span>{t('visibility.public')}</span>}
      footer={
        <p className="text-muted-foreground flex items-center gap-3 text-sm">
          <UserAvatar
            userId={trip.id}
            displayName={trip.author.display_name}
            avatarUrl={trip.author.avatar_url}
            className="size-9"
          />
          {t('page.by', { name: trip.author.display_name })}
        </p>
      }
    />
  )
}
