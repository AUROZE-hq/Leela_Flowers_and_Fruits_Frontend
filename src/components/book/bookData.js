export const BOOK_SHEETS = 3

export const BOOK_PAGES = [
  { id: 'introduction', route: '/', kind: 'front', sheet: 0 },
  { id: 'about', route: '/about', kind: 'back', sheet: 0 },
  { id: 'services', route: '/', kind: 'front', sheet: 1 },
  { id: 'service-routes', kind: 'back', sheet: 1 },
  { id: 'contact', route: '/contact', kind: 'front', sheet: 2 },
  { id: 'closing', kind: 'back', sheet: 2 },
]

export function pageKey(page) {
  if (page.kind === 'cover') {
    return `cover:${page.side}:${page.face}`
  }

  return `${page.kind}:${page.sheet}`
}
