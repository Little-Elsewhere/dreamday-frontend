import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'

import { APP_HOME, isGuestOnlyPath, isProtectedPath } from '@/features/auth/routes'
import { SESSION_COOKIE, sessionCookieOptions } from '@/features/auth/session-cookie'
import { routing } from '@/i18n/routing'

const handleLocale = createMiddleware(routing)

type SessionState = 'valid' | 'invalid' | 'unknown'

async function checkSession(token: string): Promise<SessionState> {
  const base = process.env.API_BASE_URL
  if (!base) {
    return 'unknown'
  }
  try {
    const response = await fetch(`${base}/auth/session`, {
      headers: { authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    if (response.status === 204) {
      return 'valid'
    }
    return response.status === 401 ? 'invalid' : 'unknown'
  } catch {
    return 'unknown'
  }
}

function splitLocale(pathname: string): { locale: string; path: string } | null {
  const [, first, ...rest] = pathname.split('/')
  const locale = routing.locales.find((candidate) => candidate === first)
  if (!locale) {
    return null
  }
  return { locale, path: `/${rest.join('/')}` }
}

function redirectTo(request: NextRequest, pathname: string, search = ''): NextResponse {
  const url = request.nextUrl.clone()
  url.pathname = pathname
  url.search = search
  return NextResponse.redirect(url)
}

export default async function proxy(request: NextRequest) {
  const response = handleLocale(request)
  const located = splitLocale(request.nextUrl.pathname)
  if (!located || response.headers.has('location')) {
    return response
  }

  const { locale, path } = located
  const token = request.cookies.get(SESSION_COOKIE)?.value
  const guarded = isProtectedPath(path)
  const guestOnly = isGuestOnlyPath(path)
  if (!guarded && !guestOnly) {
    return response
  }

  const session: SessionState = token ? await checkSession(token) : 'invalid'

  if (guarded && session === 'invalid') {
    const next = `${path}${request.nextUrl.search}`
    const redirect = redirectTo(request, `/${locale}/login`, `?${new URLSearchParams({ next })}`)
    redirect.cookies.delete(SESSION_COOKIE)
    return redirect
  }

  if (guestOnly && session === 'valid') {
    return redirectTo(request, `/${locale}${APP_HOME}`)
  }

  if (token && session === 'valid') {
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions())
  }
  return response
}

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
}
