import { expect, test } from '@playwright/test'

import { logIn, PASSWORD, pathOf, uniqueEmail } from '../helpers/accounts'
import { extractLink, waitForEmails } from '../helpers/mailpit'

test('USER-AUTH-S1 registering shows check your email and sends a link', async ({ page }) => {
  const email = uniqueEmail('s1')

  await page.goto('/en/register')
  await page.getByLabel('Display name').fill('An')
  await page.getByLabel('Email').fill(`  ${email.toUpperCase()} `)
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByRole('heading', { name: 'Check your email' })).toBeVisible()
  const [message] = await waitForEmails(email, 1)
  expect(extractLink(message!, '/verify-email?token=')).toContain('/en/verify-email?token=')
})

test('USER-AUTH-S11 a display name of only spaces is reported on its field', async ({ page }) => {
  await page.goto('/en/register')
  await page.getByLabel('Display name').fill('   ')
  await page.getByLabel('Email').fill(uniqueEmail('s11'))
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByText('Use 1–50 characters.')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible()
})

test('USER-AUTH-S13 the email link verifies on a button press and leads to log in', async ({
  page,
}) => {
  const email = uniqueEmail('s13')
  await page.goto('/en/register')
  await page.getByLabel('Display name').fill('An')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()
  const [message] = await waitForEmails(email, 1)

  await page.goto(pathOf(extractLink(message!, '/verify-email?token=')))
  await page.getByRole('button', { name: 'Verify email' }).click()

  await expect(page.getByRole('heading', { name: 'Your email is verified' })).toBeVisible()
  await page.getByRole('link', { name: 'Log in' }).last().click()
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
})

test('USER-AUTH-S14 a used verification link offers a new one', async ({ page }) => {
  const email = uniqueEmail('s14')
  await page.goto('/en/register')
  await page.getByLabel('Display name').fill('An')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()
  const [message] = await waitForEmails(email, 1)
  const link = pathOf(extractLink(message!, '/verify-email?token='))
  await page.goto(link)
  await page.getByRole('button', { name: 'Verify email' }).click()
  await expect(page.getByRole('heading', { name: 'Your email is verified' })).toBeVisible()

  await page.goto(link)
  await page.getByRole('button', { name: 'Verify email' }).click()

  await expect(page.getByText('This link is no longer valid.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Send a new link' })).toBeVisible()
})

test('USER-AUTH-S22 the right password on an unverified account offers to resend', async ({
  page,
}) => {
  const email = uniqueEmail('s22')
  await page.goto('/en/register')
  await page.getByLabel('Display name').fill('An')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()
  await waitForEmails(email, 1)

  await logIn(page, email)

  await expect(page.getByText('Your email is not verified yet.', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Resend the verification email' })).toBeVisible()
})

test('USER-AUTH-S45 registering in Vietnamese sends the email in Vietnamese', async ({ page }) => {
  const email = uniqueEmail('s45')

  await page.goto('/vi/register')
  await page.getByLabel('Tên hiển thị').fill('An')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mật khẩu', { exact: true }).fill(PASSWORD)
  await page.getByRole('button', { name: 'Tạo tài khoản' }).click()

  await expect(page.getByRole('heading', { name: 'Kiểm tra email của bạn' })).toBeVisible()
  const [message] = await waitForEmails(email, 1)
  expect(message!.subject).toBe('Xác thực email Dreamday')
  expect(extractLink(message!, '/verify-email?token=')).toContain('/vi/verify-email?token=')
})
