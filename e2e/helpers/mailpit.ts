const mailpitUrl = process.env.MAILPIT_URL ?? 'http://localhost:8025'

type MailpitSummary = {
  ID: string
  To: { Address: string }[]
  Subject: string
}

export type ReceivedEmail = {
  subject: string
  text: string
}

async function listMessagesTo(address: string): Promise<MailpitSummary[]> {
  const query = new URLSearchParams({ query: `to:"${address}"` })
  const response = await fetch(`${mailpitUrl}/api/v1/search?${query}`)
  if (!response.ok) {
    throw new Error(`Mailpit search failed with ${response.status}`)
  }
  const body = (await response.json()) as { messages: MailpitSummary[] }
  return body.messages
}

async function readMessage(id: string): Promise<ReceivedEmail> {
  const response = await fetch(`${mailpitUrl}/api/v1/message/${id}`)
  if (!response.ok) {
    throw new Error(`Mailpit read failed with ${response.status}`)
  }
  const body = (await response.json()) as { Subject: string; Text: string }
  return { subject: body.Subject, text: body.Text }
}

export async function waitForEmails(
  address: string,
  count: number,
  timeoutMs = 15_000,
): Promise<ReceivedEmail[]> {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    const messages = await listMessagesTo(address)
    if (messages.length >= count) {
      const oldestFirst = [...messages].reverse()
      return Promise.all(oldestFirst.map((message) => readMessage(message.ID)))
    }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  throw new Error(`Expected ${count} emails to ${address} within ${timeoutMs} ms`)
}

export function extractLink(email: ReceivedEmail, path: string): string {
  const link = email.text.split(/\s+/).find((word) => word.includes(path))
  if (!link) {
    throw new Error(`The email has no ${path} link`)
  }
  return link
}
