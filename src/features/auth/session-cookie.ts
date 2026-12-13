export const SESSION_COOKIE = 'dd_session'

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  }
}
