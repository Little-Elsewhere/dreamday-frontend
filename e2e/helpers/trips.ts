import { expect } from '@playwright/test'

import { PASSWORD } from './accounts'

const apiBaseUrl = process.env.E2E_API_BASE_URL ?? 'http://localhost:8000'

export type TripFields = {
  name: string
  destination?: string
  description?: string
  start_date: string
  end_date: string
  default_timezone: string
  currency: string
}

export const DALAT: TripFields = {
  name: 'Đà Lạt mùa hoa',
  destination: 'Đà Lạt',
  description: 'Ngắm hoa mai anh đào',
  start_date: '2027-01-10',
  end_date: '2027-01-14',
  default_timezone: 'Asia/Ho_Chi_Minh',
  currency: 'VND',
}

export async function apiToken(email: string): Promise<string> {
  const response = await fetch(`${apiBaseUrl}/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password: PASSWORD }),
  })
  expect(response.status).toBe(200)
  const body = (await response.json()) as { token: string }
  return body.token
}

export async function callAsUser(
  token: string,
  method: string,
  path: string,
  body?: unknown,
): Promise<Response> {
  return fetch(`${apiBaseUrl}${path}`, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

export async function createTrip(
  email: string,
  fields: Partial<TripFields> = {},
): Promise<string> {
  const token = await apiToken(email)
  const response = await callAsUser(token, 'POST', '/trips', { ...DALAT, ...fields })
  expect(response.status).toBe(201)
  const trip = (await response.json()) as { id: string }
  return trip.id
}
