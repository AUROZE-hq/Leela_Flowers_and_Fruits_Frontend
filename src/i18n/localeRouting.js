function normalizePathname(pathname) {
  const path = pathname.split(/[?#]/, 1)[0]
  const segments = path.split('/').filter(Boolean)
  return segments.length ? `/${segments.join('/')}` : '/'
}

export function getLocaleRoute(pathname) {
  const normalizedPath = normalizePathname(pathname)
  const isArabic = normalizedPath === '/ar' || normalizedPath.startsWith('/ar/')
  const route = isArabic ? normalizedPath.slice(3) || '/' : normalizedPath

  return { language: isArabic ? 'ar' : 'en', route }
}

export function getLocalizedPath(pathname, language) {
  const { route } = getLocaleRoute(pathname)

  if (language === 'ar') {
    return route === '/' ? '/ar/' : `/ar${route}/`
  }

  return route === '/' ? '/' : `${route}/`
}

export function getArabicRoutePath(route) {
  const normalizedRoute = normalizePathname(route)
  return normalizedRoute === '/' ? '/ar' : `/ar${normalizedRoute}`
}
