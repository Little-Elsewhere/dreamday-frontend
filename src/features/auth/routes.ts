export const APP_HOME = '/trips'

export const PROTECTED_PREFIXES = ['/trips', '/settings', '/profile'] as const

export const GUEST_ONLY_PATHS = ['/login', '/register'] as const

function matches(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`)
}

const PUBLIC_TRIP_PAGE = /^\/trips\/(?!new$|deleted$)[^/]+$/

export function isProtectedPath(path: string): boolean {
  if (PUBLIC_TRIP_PAGE.test(path)) {
    return false
  }
  return PROTECTED_PREFIXES.some((prefix) => matches(path, prefix))
}

export function isGuestOnlyPath(path: string): boolean {
  return GUEST_ONLY_PATHS.some((prefix) => matches(path, prefix))
}
