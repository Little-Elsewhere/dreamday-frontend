import { expect, test } from '@playwright/test'

import { logIn, registerVerifiedAccount, uniqueEmail } from './helpers/accounts'

const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64',
)

async function openProfile(page: import('@playwright/test').Page, name = 'Nguyễn An') {
  const email = uniqueEmail('profile')
  await registerVerifiedAccount(email, name)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
  await page.goto('/en/profile')
  return email
}

test('USER-PROFILE-S1 the profile shows the email, name, avatar and creation date', async ({
  page,
}) => {
  const email = await openProfile(page)

  await expect(page.getByRole('heading', { name: 'Your profile' })).toBeVisible()
  await expect(page.getByText(email)).toBeVisible()
  await expect(page.getByLabel('Display name')).toHaveValue('Nguyễn An')
  await expect(page.getByText('Member since')).toBeVisible()
  await expect(page.locator('main [data-avatar="initial"]')).toHaveText('N')
})

test('USER-PROFILE-S2 guests are sent to log in', async ({ page }) => {
  await page.goto('/en/profile')

  await expect(page).toHaveURL(/\/en\/login\?next=%2Fprofile$/)
})

test('USER-PROFILE-S3 a new name is trimmed and shown everywhere', async ({ page }) => {
  await openProfile(page)

  await page.getByLabel('Display name').fill('  Bình Nguyễn  ')
  await page.getByRole('button', { name: 'Save name' }).click()

  await expect(page.getByText('Your display name was saved.')).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('Display name')).toHaveValue('Bình Nguyễn')
  await page.getByRole('button', { name: 'Account' }).click()
  await expect(page.getByRole('menu').getByText('Bình Nguyễn')).toBeVisible()
})

test('USER-PROFILE-S4 an empty name is refused and the old one kept', async ({ page }) => {
  await openProfile(page)

  await page.getByLabel('Display name').fill('   ')
  await page.getByRole('button', { name: 'Save name' }).click()

  await expect(page.getByText('Use 1–50 characters.')).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('Display name')).toHaveValue('Nguyễn An')
})

test('USER-PROFILE-S6 S12 an uploaded photo replaces the initial and can be removed', async ({
  page,
}) => {
  await openProfile(page)

  await page
    .locator('input[name="avatar"]')
    .setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: TINY_PNG })

  await expect(page.getByText('Your profile photo was updated.')).toBeVisible()
  const photo = page.locator('main [data-avatar="photo"] img')
  await expect(photo).toHaveAttribute('src', /\/avatars\/[0-9a-f-]+\.webp$/)
  const image = await page.request.get((await photo.getAttribute('src'))!)
  expect(image.status()).toBe(200)

  await page.getByRole('button', { name: 'Remove photo' }).click()

  await expect(page.getByText('Your profile photo was removed.')).toBeVisible()
  await expect(page.locator('main [data-avatar="initial"]')).toHaveText('N')
})

test('USER-PROFILE-S8 a file over 5 MB is refused', async ({ page }) => {
  await openProfile(page)

  await page.locator('input[name="avatar"]').setInputFiles({
    name: 'big.jpg',
    mimeType: 'image/jpeg',
    buffer: Buffer.alloc(6 * 1024 * 1024),
  })

  await expect(page.getByText('The image is larger than 5 MB.')).toBeVisible()
  await expect(page.locator('main [data-avatar="initial"]')).toBeVisible()
})

test('USER-PROFILE-S9 a pdf named like an image is refused', async ({ page }) => {
  await openProfile(page)

  await page.locator('input[name="avatar"]').setInputFiles({
    name: 'avatar.png',
    mimeType: 'image/png',
    buffer: Buffer.from('%PDF-1.7\n1 0 obj << /Type /Catalog >> endobj\n%%EOF'),
  })

  await expect(
    page.getByText('This image format is not supported.', { exact: false }),
  ).toBeVisible()
  await expect(page.locator('main [data-avatar="initial"]')).toBeVisible()
})
