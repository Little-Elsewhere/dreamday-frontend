import { expect, test } from '@playwright/test'

import { logIn, registerVerifiedAccount, uniqueEmail } from '../helpers/accounts'

test('USER-AUTH-S41 a private page sends guests to log in and back', async ({ page }) => {
  const email = uniqueEmail('s41')
  await registerVerifiedAccount(email)

  await page.goto('/en/trips')

  await expect(page).toHaveURL(/\/en\/login\?next=%2Ftrips$/)
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill('Dalat@2026')
  await page.getByRole('button', { name: 'Log in' }).click()
  await expect(page).toHaveURL(/\/en\/trips$/)
  await expect(page.getByRole('heading', { name: 'Your trips' })).toBeVisible()
})

test('USER-AUTH-S29 an unknown or expired session counts as logged out', async ({
  page,
  context,
  baseURL,
}) => {
  await context.addCookies([{ name: 'dd_session', value: 'expired-session', url: baseURL! }])

  await page.goto('/en/trips')

  await expect(page).toHaveURL(/\/en\/login\?next=%2Ftrips$/)
  const cookies = await context.cookies()
  expect(cookies.find((cookie) => cookie.name === 'dd_session')).toBeUndefined()
})

test('USER-AUTH-S2 a logged in user opening register goes to the app', async ({ page }) => {
  const email = uniqueEmail('s2')
  await registerVerifiedAccount(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)

  await page.goto('/en/register')

  await expect(page).toHaveURL(/\/en\/trips$/)
})

test('USER-AUTH-R8 the session cookie cannot be read by JavaScript', async ({ page, context }) => {
  const email = uniqueEmail('r8')
  await registerVerifiedAccount(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)

  const cookie = (await context.cookies()).find((entry) => entry.name === 'dd_session')

  expect(cookie?.httpOnly).toBe(true)
  expect(cookie?.sameSite).toBe('Lax')
  expect(await page.evaluate(() => document.cookie)).not.toContain('dd_session')
})
