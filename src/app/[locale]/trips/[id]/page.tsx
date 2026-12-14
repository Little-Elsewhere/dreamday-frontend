import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

import { findMemberTrip, findPublicTrip } from '@/features/trips/api'
import { MemberTripView, PublicTripView } from '@/features/trips/components/trip-view'

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/trips/[id]'>): Promise<Metadata> {
  const { id } = await params
  const publicTrip = await findPublicTrip(id)
  if (!publicTrip) {
    const memberTrip = await findMemberTrip(id)
    return { title: memberTrip?.name, robots: { index: false, follow: false } }
  }
  const description = publicTrip.description ?? publicTrip.destination ?? undefined
  const images = publicTrip.cover_url ? [{ url: publicTrip.cover_url }] : undefined
  return {
    title: publicTrip.name,
    description,
    openGraph: { title: publicTrip.name, description, images, type: 'article' },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title: publicTrip.name,
      description,
      images: images?.map((image) => image.url),
    },
  }
}

export default async function TripPage({ params }: PageProps<'/[locale]/trips/[id]'>) {
  const { locale, id } = await params
  setRequestLocale(locale)

  const memberTrip = await findMemberTrip(id)
  if (memberTrip) {
    return <MemberTripView trip={memberTrip} />
  }
  const publicTrip = await findPublicTrip(id)
  if (publicTrip) {
    return <PublicTripView trip={publicTrip} />
  }
  notFound()
}
