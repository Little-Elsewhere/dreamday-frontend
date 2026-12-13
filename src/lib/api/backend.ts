import 'server-only'

export type ApiError = {
  code: string
  fields?: Record<string, string[]>
}

export type ApiResult<T> =
  { ok: true; status: number; data: T } | { ok: false; status: number; error: ApiError }

type CallOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  upload?: { bytes: Uint8Array<ArrayBuffer>; contentType: string }
  token?: string
  locale?: string
}

const unreachable: ApiError = { code: 'server_unreachable' }

function backendUrl(path: string): string {
  const base = process.env.API_BASE_URL
  if (!base) {
    throw new Error('API_BASE_URL is not set')
  }
  const trimmed = base.endsWith('/') ? base.slice(0, -1) : base
  return `${trimmed}${path}`
}

export async function callBackend<T = null>(
  path: string,
  { method = 'GET', body, upload, token, locale }: CallOptions = {},
): Promise<ApiResult<T>> {
  const headers: Record<string, string> = { accept: 'application/json' }
  if (body !== undefined) {
    headers['content-type'] = 'application/json'
  }
  if (upload) {
    headers['content-type'] = upload.contentType
  }
  if (token) {
    headers.authorization = `Bearer ${token}`
  }
  if (locale) {
    headers['accept-language'] = locale
  }

  let response: Response
  try {
    response = await fetch(backendUrl(path), {
      method,
      headers,
      body: upload ? upload.bytes : body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
    })
  } catch {
    return { ok: false, status: 0, error: unreachable }
  }

  const text = await response.text()
  let json: unknown = null
  try {
    json = text ? JSON.parse(text) : null
  } catch {
    json = null
  }
  if (response.ok) {
    return { ok: true, status: response.status, data: json as T }
  }
  const error = (json as ApiError | null) ?? { code: 'internal_error' }
  return { ok: false, status: response.status, error }
}
