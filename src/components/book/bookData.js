export const BOOK_SHEETS = 15

export const ROSE_PAGES = [
  { title: 'FREEDOM', image: '/bookimage/1.webp' },
  { title: 'CANDLELIGHT ROSE', image: '/bookimage/2.webp' },
  { title: 'QUICKSAND ROSE', image: '/bookimage/3.webp' },
  { title: 'ORANGE CRUSH', image: '/bookimage/4.webp' },
  { title: 'BICOLOR SILANTOI', image: '/bookimage/5.webp' },
  { title: 'COOL WATER ROSE', image: '/bookimage/6.webp' },
  { title: 'AMNESIA ROSE', image: '/bookimage/7.webp' },
  { title: 'CIRCUS ROSE', image: '/bookimage/8.webp' },
  { title: 'BURNING SKY', image: '/bookimage/9.webp' },
  { title: 'PINK X-PRESSION', image: '/bookimage/10.webp' },
  { title: 'TIFFANY', image: '/bookimage/11.webp' },
  { title: 'PINK FLOYD', image: '/bookimage/12.webp' },
  { title: "PINK O'HARA", image: '/bookimage/13.webp' },
  { title: 'BRIGHTON YELLOW ROSE', image: '/bookimage/14.webp' },
  { title: 'MANDALA ROSE', image: '/bookimage/15.webp' },
]

/** The rose alone, cut from its printed card, for covers and small screens. */
const rosePhoto = index => `/bookimage/photo-${index + 1}.webp`

export const BOOK_PAGES = ROSE_PAGES.map((page, index) => ({ ...page, id: `rose-${index + 1}` }))

export const FRUIT_PAGES = [
  { title: 'Apple', image: '/about/Vibrant Fresh Fruit Market Display.webp', details: 'Crisp, refreshing seasonal apples selected for colour and flavour.' },
  { title: 'Orange', image: '/about/Vibrant Fresh Fruit Market Display.webp', details: 'Bright citrus with a naturally sweet and refreshing character.' },
  { title: 'Mango', image: '/about/Luxury Florist and Fruit Boutique.webp', details: 'Fragrant, golden mangoes chosen for their rich, tropical sweetness.' },
  { title: 'Pineapple', image: '/about/Luxury Florist and Fruit Boutique.webp', details: 'A sunny tropical favourite with lively sweetness and aroma.' },
  { title: 'Grapes', image: '/about/Vibrant Fresh Fruit Market Display.webp', details: 'Juicy, carefully selected grapes for gifting and sharing.' },
  { title: 'Strawberry', image: '/about/Luxury Florist and Fruit Boutique.webp', details: 'Fresh berries with vibrant colour and delicate sweetness.' },
  { title: 'Watermelon', image: '/about/Vibrant Fresh Fruit Market Display.webp', details: 'Refreshing watermelon selected for clean sweetness and crisp texture.' },
  { title: 'Kiwi', image: '/about/Luxury Florist and Fruit Boutique.webp', details: 'Vibrant kiwi with a bright balance of sweet and tangy flavour.' },
].map((page, index) => ({ ...page, id: `fruit-${index + 1}`, category: 'Fruits' }))

export const BOUQUET_PAGES = [
  { title: 'Rose Bouquet', image: '/about/Dew-Kissed Red Rose Bouquet.webp', details: 'A romantic rose composition designed for heartfelt gifting.' },
  { title: 'Mixed Flower Bouquet', image: '/Flower Bouquets Qatar.webp', details: 'A fresh, balanced arrangement of elegant seasonal blooms.' },
  { title: 'Premium Gift Bouquet', image: '/Flower Bouquets Qatar3.webp', details: 'A considered luxury bouquet for memorable occasions.' },
  { title: 'Wedding Bouquet', image: '/Flower Bouquets Qatar4.webp', details: 'Graceful bridal florals crafted around colour, silhouette and ceremony.' },
  { title: 'Celebration Bouquet', image: '/Flower Bouquets Qatar5.webp', details: 'A joyful statement arrangement for celebrations and special moments.' },
].map((page, index) => ({ ...page, id: `bouquet-${index + 1}`, category: 'Bouquets' }))

export const FLOWER_PAGES = ROSE_PAGES.map((page, index) => ({
  ...page,
  id: `rose-${index + 1}`,
  photo: rosePhoto(index),
  category: 'Flowers',
  details: 'A distinctive variety selected for its colour, character and beautiful floral presence.',
}))

export const COLLECTIONS = [
  ...FLOWER_PAGES,
  ...FRUIT_PAGES,
  ...BOUQUET_PAGES,
]

export function pageKey(page) {
  if (page.kind === 'cover') {
    return `cover:${page.side}:${page.face}`
  }

  return `${page.kind}:${page.sheet}`
}
