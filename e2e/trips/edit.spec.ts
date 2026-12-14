import { expect, type Page, test } from '@playwright/test'

import { logIn, registerVerifiedAccount, uniqueEmail } from '../helpers/accounts'
import { apiToken, callAsUser, createTrip } from '../helpers/trips'

async function ownerWithTrip(page: Page) {
  const email = uniqueEmail('owner')
  await registerVerifiedAccount(email, 'An Nguyễn')
  const id = await createTrip(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
  return { email, id }
}

async function makePublic(email: string, id: string) {
  const token = await apiToken(email)
  const response = await callAsUser(token, 'PUT', `/trips/${id}/visibility`, {
    visibility: 'public',
  })
  expect(response.status).toBe(200)
}

test('TRIPS-S15 the owner edits the trip', async ({ page }) => {
  const { id } = await ownerWithTrip(page)
  await page.goto(`/en/trips/${id}`)

  await page.getByRole('link', { name: 'Edit trip' }).click()
  await expect(page).toHaveURL(new RegExp(`/en/trips/${id}/edit$`))
  await page.getByLabel('Trip name').fill('Đà Lạt tháng Giêng')
  await page.getByLabel('End date').fill('2027-01-15')
  await page.getByRole('button', { name: 'Save changes' }).click()

  await expect(page.getByText('Your changes were saved.')).toBeVisible()
  await page.goto(`/en/trips/${id}`)
  await expect(page.getByRole('heading', { name: 'Đà Lạt tháng Giêng' })).toBeVisible()
  await expect(page.getByText('Jan 10 – 15, 2027')).toBeVisible()
})

test('TRIPS-S16 an invalid edit is reported and the trip kept', async ({ page }) => {
  const { id } = await ownerWithTrip(page)
  await page.goto(`/en/trips/${id}/edit`)

  await page.getByLabel('Trip name').fill('')
  await page.getByRole('button', { name: 'Save changes' }).click()

  await expect(page.getByText('Use 1–100 characters.')).toBeVisible()
  await page.goto(`/en/trips/${id}`)
  await expect(page.getByRole('heading', { name: 'Đà Lạt mùa hoa' })).toBeVisible()
})

test('TRIPS-S19 TRIPS-S20 the owner makes the trip public and private again', async ({
  page,
  browser,
}) => {
  const { id } = await ownerWithTrip(page)
  await page.goto(`/en/trips/${id}/edit`)

  await page.getByRole('button', { name: 'Make public' }).click()
  await expect(page.getByText('The trip is now public.')).toBeVisible()

  const guest = await browser.newPage()
  await guest.goto(`/en/trips/${id}`)
  await expect(guest.getByRole('heading', { name: 'Đà Lạt mùa hoa' })).toBeVisible()

  await page.getByRole('button', { name: 'Make private' }).click()
  await expect(page.getByText('The trip is now private.')).toBeVisible()
  const response = await guest.goto(`/en/trips/${id}`)
  expect(response?.status()).toBe(404)
  await guest.close()
})

test('TRIPS-S12 a guest and a stranger cannot open a private trip', async ({ page, browser }) => {
  const { id } = await ownerWithTrip(page)
  const guest = await browser.newPage()
  const guestResponse = await guest.goto(`/en/trips/${id}`)
  expect(guestResponse?.status()).toBe(404)
  await guest.close()

  const stranger = uniqueEmail('stranger')
  await registerVerifiedAccount(stranger)
  await page.getByRole('button', { name: 'Account' }).click()
  await page.getByRole('menuitem', { name: 'Log out' }).click()
  await logIn(page, stranger)
  await expect(page).toHaveURL(/\/en\/trips$/)
  const strangerResponse = await page.goto(`/en/trips/${id}`)
  expect(strangerResponse?.status()).toBe(404)
})

test('TRIPS-S13 TRIPS-S33 a guest sees the public view with the author and no email', async ({
  page,
  browser,
}) => {
  const { email, id } = await ownerWithTrip(page)
  await makePublic(email, id)

  const guest = await browser.newPage()
  await guest.goto(`/en/trips/${id}`)

  await expect(guest.getByRole('heading', { name: 'Đà Lạt mùa hoa' })).toBeVisible()
  await expect(guest.getByText('Shared by An Nguyễn')).toBeVisible()
  await expect(guest.getByRole('link', { name: 'Edit trip' })).toHaveCount(0)
  expect(await guest.content()).not.toContain(email)
  await guest.close()
})

test('TRIPS-S34 a public trip page has sharing metadata', async ({ page, browser }) => {
  const { email, id } = await ownerWithTrip(page)
  await makePublic(email, id)

  const guest = await browser.newPage()
  await guest.goto(`/en/trips/${id}`)

  await expect(guest.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Đà Lạt mùa hoa',
  )
  await expect(guest.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    'Ngắm hoa mai anh đào',
  )
  await guest.close()
})

test('TRIPS-S35 a member opening a public trip sees the member page', async ({ page }) => {
  const { email, id } = await ownerWithTrip(page)
  await makePublic(email, id)

  await page.goto(`/en/trips/${id}`)

  await expect(page.getByRole('link', { name: 'Edit trip' })).toBeVisible()
  await expect(page.getByText('Shared by An Nguyễn')).toHaveCount(0)
})
