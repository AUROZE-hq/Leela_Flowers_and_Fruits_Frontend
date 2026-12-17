export const BOOK_SHEETS = 15

export const ROSE_PAGES = [
  { title: 'FREEDOM', image: '/bookimage/1.png' },
  { title: 'CANDLELIGHT ROSE', image: '/bookimage/2.png' },
  { title: 'QUICKSAND ROSE', image: '/bookimage/3.png' },
  { title: 'ORANGE CRUSH', image: '/bookimage/4.png' },
  { title: 'BICOLOR SILANTOI', image: '/bookimage/5.png' },
  { title: 'COOL WATER ROSE', image: '/bookimage/6.png' },
  { title: 'AMNESIA ROSE', image: '/bookimage/7.png' },
  { title: 'CIRCUS ROSE', image: '/bookimage/8.png' },
  { title: 'BURNING SKY', image: '/bookimage/9.png' },
  { title: 'PINK X-PRESSION', image: '/bookimage/10.png' },
  { title: 'TIFFANY', image: '/bookimage/11.png' },
  { title: 'PINK FLOYD', image: '/bookimage/12.png' },
  { title: "PINK O'HARA", image: '/bookimage/13.png' },
  { title: 'BRIGHTON YELLOW ROSE', image: '/bookimage/14.png' },
  { title: 'MANDALA ROSE', image: '/bookimage/15.png' },
]

export const BOOK_PAGES = ROSE_PAGES.map((page, index) => ({ ...page, id: `rose-${index + 1}` }))

export function pageKey(page) {
  if (page.kind === 'cover') {
    return `cover:${page.side}:${page.face}`
  }

  return `${page.kind}:${page.sheet}`
}
