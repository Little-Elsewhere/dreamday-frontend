import { expect, test } from '@playwright/test'

import { logIn, registerVerifiedAccount, uniqueEmail } from '../helpers/accounts'
import { createTrip } from '../helpers/trips'

async function signIn(page: import('@playwright/test').Page) {
  const email = uniqueEmail('trips')
  await registerVerifiedAccount(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
  return email
}

test('TRIPS-S1 a new trip is created private and opened for its owner', async ({ page }) => {
  await signIn(page)

  await page.getByRole('link', { name: 'New trip' }).first().click()
  await expect(page).toHaveURL(/\/en\/trips\/new$/)
  await page.getByLabel('Trip name').fill('Đà Lạt mùa hoa')
  await page.getByLabel('Destination').fill('Đà Lạt')
  await page.getByLabel('Description').fill('Ngắm hoa mai anh đào')
  await page.getByLabel('Start date').fill('2027-01-10')
  await page.getByLabel('End date').fill('2027-01-14')
  await page.getByLabel('Time zone').selectOption('Asia/Bangkok')
  await page.getByLabel('Currency').selectOption('VND')
  await page.getByRole('button', { name: 'Create trip' }).click()

  await expect(page).toHaveURL(/\/en\/trips\/[0-9a-f-]{36}$/)
  await expect(page.getByRole('heading', { name: 'Đà Lạt mùa hoa' })).toBeVisible()
  await expect(page.getByText('Ngắm hoa mai anh đào')).toBeVisible()
  await expect(page.getByText('Private', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Edit trip' })).toBeVisible()

  await page.goto('/en/trips')
  await expect(page.getByRole('link', { name: /Đà Lạt mùa hoa/ })).toBeVisible()
})

test('TRIPS-S4 an empty name is reported on its field', async ({ page }) => {
  await signIn(page)
  await page.goto('/en/trips/new')

  await page.getByLabel('Trip name').fill('   ')
  await page.getByLabel('Start date').fill('2027-01-14')
  await page.getByLabel('End date').fill('2027-01-10')
  await page.getByRole('button', { name: 'Create trip' }).click()

  await expect(page.getByText('Use 1–100 characters.')).toBeVisible()
  await expect(page.getByText('The end date cannot be before the start date.')).toBeVisible()
  await expect(page).toHaveURL(/\/en\/trips\/new$/)
})

test('TRIPS-S9 the list shows only my trips, the latest start first', async ({ page }) => {
  const email = await signIn(page)
  const stranger = uniqueEmail('stranger')
  await registerVerifiedAccount(stranger)
  await createTrip(email, { name: 'Hội An', start_date: '2027-03-01', end_date: '2027-03-03' })
  await createTrip(email, { name: 'Sa Pa', start_date: '2027-05-01', end_date: '2027-05-02' })
  await createTrip(stranger, { name: 'Phú Quốc' })

  await page.reload()

  const names = page.getByRole('main').getByRole('heading', { level: 2 })
  await expect(names).toHaveText(['Sa Pa', 'Hội An'])
  await expect(page.getByText('Phú Quốc')).toHaveCount(0)
})

test('TRIPS-S11 the owner opens a trip from the list', async ({ page }) => {
  const email = await signIn(page)
  const id = await createTrip(email)
  await page.reload()

  await page.getByRole('link', { name: /Đà Lạt mùa hoa/ }).click()

  await expect(page).toHaveURL(new RegExp(`/en/trips/${id}$`))
  await expect(page.getByRole('heading', { name: 'Đà Lạt mùa hoa' })).toBeVisible()
  await expect(page.getByText('Đà Lạt', { exact: true })).toBeVisible()
  await expect(page.getByText('Owner', { exact: true })).toBeVisible()
})
