export const APP_HOME = '/trips'

export const PROTECTED_PREFIXES = ['/trips', '/settings', '/profile'] as const

export const GUEST_ONLY_PATHS = ['/login', '/register'] as const

function matches(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`)
}

export function isProtectedPath(path: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => matches(path, prefix))
}

export function isGuestOnlyPath(path: string): boolean {
  return GUEST_ONLY_PATHS.some((prefix) => matches(path, prefix))
}
