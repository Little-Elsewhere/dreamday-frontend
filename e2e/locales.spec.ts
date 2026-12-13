import { expect, test } from '@playwright/test'

test('the home page is shown in Vietnamese at /vi', async ({ page }) => {
  await page.goto('/vi')

  await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Những chuyến đi được chuẩn bị chu đáo, cho cả nhóm.',
  )
})

test('the home page is shown in English at /en', async ({ page }) => {
  await page.goto('/en')

  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Thoughtfully prepared trips, for the whole group.',
  )
})

test.describe('with a Vietnamese browser', () => {
  test.use({ locale: 'vi-VN' })

  test('the root redirects to /vi', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveURL(/\/vi$/)
  })
})

test('the language switcher keeps the page', async ({ page }) => {
  await page.goto('/vi')

  await page.getByRole('link', { name: 'en' }).click()

  await expect(page).toHaveURL(/\/en$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})
