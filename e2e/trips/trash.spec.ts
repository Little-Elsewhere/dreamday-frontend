import { expect, test } from '@playwright/test'

import { logIn, registerVerifiedAccount, uniqueEmail } from '../helpers/accounts'
import { apiToken, callAsUser, createTrip } from '../helpers/trips'

test('TRIPS-S22 TRIPS-S23 the owner deletes a trip and restores it from the trash', async ({
  page,
  browser,
}) => {
  const email = uniqueEmail('trash')
  await registerVerifiedAccount(email)
  const id = await createTrip(email)
  const token = await apiToken(email)
  await callAsUser(token, 'PUT', `/trips/${id}/visibility`, { visibility: 'public' })
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
  await page.goto(`/en/trips/${id}/edit`)

  await page.getByRole('button', { name: 'Delete trip' }).click()
  await page.getByRole('button', { name: 'Yes, delete' }).click()

  await expect(page).toHaveURL(/\/en\/trips$/)
  await expect(page.getByRole('link', { name: /Đà Lạt mùa hoa/ })).toHaveCount(0)
  const guest = await browser.newPage()
  expect((await guest.goto(`/en/trips/${id}`))?.status()).toBe(404)

  await page.getByRole('link', { name: 'Trash' }).click()
  await expect(page).toHaveURL(/\/en\/trips\/deleted$/)
  await expect(page.getByText('Đà Lạt mùa hoa')).toBeVisible()
  await page.getByRole('button', { name: 'Restore' }).click()

  await expect(page.getByText('Đà Lạt mùa hoa was restored.')).toBeVisible()
  await expect(page.getByText('Your trash is empty.')).toBeVisible()
  await page.goto('/en/trips')
  await expect(page.getByRole('link', { name: /Đà Lạt mùa hoa/ })).toBeVisible()
  await guest.goto(`/en/trips/${id}`)
  await expect(guest.getByRole('heading', { name: 'Đà Lạt mùa hoa' })).toBeVisible()
  await guest.close()
})

test('TRIPS-S22 cancelling the confirmation keeps the trip', async ({ page }) => {
  const email = uniqueEmail('trash')
  await registerVerifiedAccount(email)
  const id = await createTrip(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
  await page.goto(`/en/trips/${id}/edit`)

  await page.getByRole('button', { name: 'Delete trip' }).click()
  await page.getByRole('button', { name: 'Cancel' }).click()

  await page.goto('/en/trips')
  await expect(page.getByRole('link', { name: /Đà Lạt mùa hoa/ })).toBeVisible()
})
