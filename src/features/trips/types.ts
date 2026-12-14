export type TripRole = 'owner' | 'member'

export type Visibility = 'private' | 'public'

export type TripDetails = {
  id: string
  name: string
  destination: string | null
  description: string | null
  start_date: string
  end_date: string
  default_timezone: string
  currency: string
  cover_url: string | null
}

export type Trip = TripDetails & {
  visibility: Visibility
  role: TripRole
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export type PublicTrip = TripDetails & {
  author: { display_name: string; avatar_url: string | null }
}
