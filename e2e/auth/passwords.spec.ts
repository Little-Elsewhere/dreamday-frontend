import { expect, test } from '@playwright/test'

import { logIn, PASSWORD, pathOf, registerVerifiedAccount, uniqueEmail } from '../helpers/accounts'
import { extractLink, waitForEmails } from '../helpers/mailpit'

const NEW_PASSWORD = 'Moi@2026dalat'

test('USER-AUTH-S23 the fifth wrong password locks login and suggests a reset', async ({
  page,
}) => {
  const email = uniqueEmail('s23')
  await registerVerifiedAccount(email)

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    await logIn(page, email, 'Wrong@2026')
    await expect(page.getByText('The email or password is wrong.')).toBeVisible()
  }
  await logIn(page, email, 'Wrong@2026')

  await expect(page.getByText(/Login is locked for 30 minutes/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Reset password' })).toBeVisible()
})

test('USER-AUTH-S32 S35 a reset link sets a new password and returns to log in', async ({
  page,
}) => {
  const email = uniqueEmail('s35')
  await registerVerifiedAccount(email)

  await page.goto('/en/forgot-password')
  await page.getByLabel('Email').fill(email)
  await page.getByRole('button', { name: 'Send reset link' }).click()
  await expect(page.getByText(/If the email exists, we have sent a reset link/)).toBeVisible()
  const emails = await waitForEmails(email, 2)
  await page.goto(pathOf(extractLink(emails[1]!, '/reset-password?token=')))
  await page.getByLabel('New password', { exact: true }).fill(NEW_PASSWORD)
  await page.getByRole('button', { name: 'Set new password' }).click()

  await expect(page).toHaveURL(/\/en\/login\?reset=1$/)
  await expect(page.getByText('Your password was changed.', { exact: false })).toBeVisible()
  await logIn(page, email, NEW_PASSWORD)
  await expect(page).toHaveURL(/\/en\/trips$/)
})

test('USER-AUTH-S38 a used reset link offers to request a new one', async ({ page }) => {
  const email = uniqueEmail('s38')
  await registerVerifiedAccount(email)
  await page.goto('/en/forgot-password')
  await page.getByLabel('Email').fill(email)
  await page.getByRole('button', { name: 'Send reset link' }).click()
  const emails = await waitForEmails(email, 2)
  const link = pathOf(extractLink(emails[1]!, '/reset-password?token='))
  await page.goto(link)
  await page.getByLabel('New password', { exact: true }).fill(NEW_PASSWORD)
  await page.getByRole('button', { name: 'Set new password' }).click()
  await expect(page).toHaveURL(/\/en\/login\?reset=1$/)

  await page.goto(link)
  await page.getByLabel('New password', { exact: true }).fill('Khac@2026dalat')
  await page.getByRole('button', { name: 'Set new password' }).click()

  await expect(page.getByText('This link is no longer valid.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Request a new link' })).toBeVisible()
})

test('USER-AUTH-S39 changing the password confirms and keeps this session', async ({ page }) => {
  const email = uniqueEmail('s39')
  await registerVerifiedAccount(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)

  await page.goto('/en/settings/password')
  await page.getByLabel('Current password', { exact: true }).fill(PASSWORD)
  await page.getByLabel('New password', { exact: true }).fill(NEW_PASSWORD)
  await page.getByRole('button', { name: 'Change password' }).click()

  await expect(page.getByText(/Your password was changed/)).toBeVisible()
  await page.goto('/en/trips')
  await expect(page.getByRole('heading', { name: 'Your trips' })).toBeVisible()
})

test('USER-AUTH-S40 a wrong current password is reported on its field', async ({ page }) => {
  const email = uniqueEmail('s40')
  await registerVerifiedAccount(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)

  await page.goto('/en/settings/password')
  await page.getByLabel('Current password', { exact: true }).fill('Wrong@2026')
  await page.getByLabel('New password', { exact: true }).fill(NEW_PASSWORD)
  await page.getByRole('button', { name: 'Change password' }).click()

  await expect(page.getByText('Your current password is wrong.')).toBeVisible()
})

test('USER-AUTH-S31 logging out ends the session', async ({ page }) => {
  const email = uniqueEmail('s31')
  await registerVerifiedAccount(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)

  await page.getByRole('button', { name: 'Account' }).click()
  await page.getByRole('menuitem', { name: 'Log out' }).click()

  await expect(page).toHaveURL(/\/en\/login$/)
  await page.goto('/en/trips')
  await expect(page).toHaveURL(/\/en\/login\?next=%2Ftrips$/)
})
