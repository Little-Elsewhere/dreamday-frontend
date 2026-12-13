import { randomUUID } from 'node:crypto'

import { expect, type Page } from '@playwright/test'

import { extractLink, waitForEmails } from './mailpit'

export const PASSWORD = 'Dalat@2026'

const apiBaseUrl = process.env.E2E_API_BASE_URL ?? 'http://localhost:8000'

export function uniqueEmail(label: string): string {
  return `${label}-${randomUUID().slice(0, 8)}@example.com`
}

export async function registerVerifiedAccount(email: string, displayName = 'An'): Promise<void> {
  const response = await fetch(`${apiBaseUrl}/auth/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'accept-language': 'en' },
    body: JSON.stringify({ email, password: PASSWORD, display_name: displayName }),
  })
  expect(response.status).toBe(202)
  const [email0] = await waitForEmails(email, 1)
  const link = new URL(extractLink(email0!, '/verify-email?token='))
  const verified = await fetch(`${apiBaseUrl}/auth/verify-email`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ token: link.searchParams.get('token') }),
  })
  expect(verified.status).toBe(204)
}

export async function logIn(page: Page, email: string, password = PASSWORD): Promise<void> {
  await page.goto('/en/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Log in' }).click()
}

export function pathOf(link: string): string {
  const url = new URL(link)
  return `${url.pathname}${url.search}`
}
