import { deflateSync } from 'node:zlib'

import { expect, type Page, test } from '@playwright/test'

import { logIn, registerVerifiedAccount, uniqueEmail } from '../helpers/accounts'
import { apiToken, callAsUser, createTrip } from '../helpers/trips'

function crc32(bytes: Buffer): number {
  let crc = ~0
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
    }
  }
  return ~crc >>> 0
}

function chunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([length, body, crc])
}

function solidPng(width: number, height: number): Buffer {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header.set([8, 2, 0, 0, 0], 8)
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(width * 3, 0x7a)])
  const pixels = deflateSync(Buffer.concat(Array.from({ length: height }, () => row)))
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', pixels),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

async function openEdit(page: Page) {
  const email = uniqueEmail('cover')
  await registerVerifiedAccount(email)
  const id = await createTrip(email)
  await logIn(page, email)
  await expect(page).toHaveURL(/\/en\/trips$/)
  await page.goto(`/en/trips/${id}/edit`)
  return { email, id }
}

async function upload(page: Page, name: string, buffer: Buffer, mimeType = 'image/png') {
  await page.locator('input[name="cover"]').setInputFiles({ name, mimeType, buffer })
}

async function expectCoverLoaded(page: Page) {
  const cover = page.getByRole('img', { name: 'Cover photo of Đà Lạt mùa hoa' })
  await expect(cover).toBeVisible()
  await expect
    .poll(() => cover.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0)
  return cover
}

test('TRIPS-S26 TRIPS-S29 the owner uploads a cover that members see privately', async ({
  page,
}) => {
  const { id } = await openEdit(page)

  await upload(page, 'cover.png', solidPng(800, 600))

  await expect(page.getByText('The cover photo was updated.')).toBeVisible()
  await page.goto(`/en/trips/${id}`)
  const cover = await expectCoverLoaded(page)
  await expect(cover).toHaveAttribute('src', /X-Amz-Expires=900/)
})

test('TRIPS-S28 a file over 5 MB is refused before upload', async ({ page }) => {
  await openEdit(page)

  await upload(page, 'big.png', Buffer.alloc(6 * 1024 * 1024))

  await expect(page.getByText('The image is larger than 5 MB.')).toBeVisible()
})

test('TRIPS-S28 a pdf named like an image is refused', async ({ page }) => {
  await openEdit(page)

  await upload(page, 'cover.png', Buffer.from('%PDF-1.7\n%%EOF'))

  await expect(
    page.getByText('This image format is not supported. Choose a JPEG, PNG or WebP.'),
  ).toBeVisible()
})

test('TRIPS-S31 a public cover is replaced and removed', async ({ page, browser }) => {
  const { email, id } = await openEdit(page)
  await callAsUser(await apiToken(email), 'PUT', `/trips/${id}/visibility`, {
    visibility: 'public',
  })
  await page.reload()
  await upload(page, 'first.png', solidPng(640, 480))
  await expect(page.getByText('The cover photo was updated.')).toBeVisible()

  const guest = await browser.newPage()
  await guest.goto(`/en/trips/${id}`)
  const firstUrl = await (await expectCoverLoaded(guest)).getAttribute('src')

  await upload(page, 'second.png', solidPng(320, 240))
  await expect(page.getByRole('button', { name: 'Change cover' })).toBeEnabled()
  const stale = await guest.request.get(firstUrl!)
  expect(stale.status()).not.toBe(200)

  await page.getByRole('button', { name: 'Remove cover' }).click()
  await expect(page.getByText('The cover photo was removed.')).toBeVisible()
  await guest.reload()
  await expect(guest.getByRole('img', { name: 'Cover photo of Đà Lạt mùa hoa' })).toHaveCount(0)
  await guest.close()
})
