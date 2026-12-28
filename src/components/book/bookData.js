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

const FRUIT_BOOK_DEFAULT_IMAGE = '/about/FruitBook.jpeg'

export const FRUIT_PAGES = [
  { title: 'Banana', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Creamy, naturally sweet bananas selected for freshness and everyday enjoyment.' },
  { title: 'Avocado', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Buttery, nutrient-rich avocados chosen for smooth texture and quality.' },
  { title: 'Dragon Fruit', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Vivid tropical dragon fruit with delicate sweetness and striking colour.' },
  { title: 'Blueberry', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Plump blueberries with a bright, gently sweet flavour.' },
  { title: 'Apple', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Crisp, refreshing apples selected for colour, aroma and flavour.' },
  { title: 'Orange', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Bright citrus with a naturally sweet and refreshing character.' },
  { title: 'Mango', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Fragrant, golden mangoes chosen for their rich, tropical sweetness.' },
  { title: 'Pineapple', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'A sunny tropical favourite with lively sweetness and aroma.' },
  { title: 'Grapes', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Juicy, carefully selected grapes for gifting and sharing.' },
  { title: 'Strawberry', image: FRUIT_BOOK_DEFAULT_IMAGE, details: 'Fresh berries with vibrant colour and delicate sweetness.' },
].map((page, index) => ({ ...page, id: `fruit-${index + 1}`, category: 'Fruits' }))

const BOUQUET_BOOK_DEFAULT_IMAGE = '/about/BouquetsBook.png'

export const BOUQUET_PAGES = [
  { title: 'Korean-Style Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Soft stems and clean wrapping in a modern, contemporary Korean floral style.' },
  { title: 'Luxury Rose Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Refined roses arranged for an upscale, memorable gift.' },
  { title: 'Mixed Flower Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'A fresh, balanced arrangement of elegant seasonal blooms.' },
  { title: 'Tulip Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Graceful tulips with sculptural lines and cheerful seasonal colour.' },
  { title: 'Lily Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Stately lilies chosen for fragrance, presence and timeless elegance.' },
  { title: 'Sunflower Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Bright sunflowers that bring warmth, optimism and joyful energy.' },
  { title: 'Hat Box Arrangement', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Chic blooms presented in a premium hat box for lasting style.' },
  { title: 'Basket Arrangement', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'A woven basket generously filled with fresh flowers for a welcoming gift.' },
  { title: 'Bridal Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Bridal florals crafted around colour, silhouette and your ceremony.' },
  { title: 'Premium Imported Flower Bouquet', image: BOUQUET_BOOK_DEFAULT_IMAGE, details: 'Exceptional imported blooms selected for rarity, quality and luxury.' },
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
