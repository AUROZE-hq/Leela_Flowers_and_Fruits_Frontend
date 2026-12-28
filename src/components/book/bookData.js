export const BOOK_SHEETS = 15

export const ROSE_PAGES = [
  { title: 'FREEDOM', image: '/bookimage/1.webp', details: 'A classic deep-red Freedom rose with long stems and a clean, commanding presence.' },
  { title: 'CANDLELIGHT ROSE', image: '/bookimage/2.webp', details: 'A soft ivory-cream Candlelight rose with a warm, candlelit glow and elegant form.' },
  { title: 'QUICKSAND ROSE', image: '/bookimage/3.webp', details: 'A muted beige-nude Quicksand rose prized for its modern, understated neutrality.' },
  { title: 'ORANGE CRUSH', image: '/bookimage/4.webp', details: 'A vivid orange Crush rose with energetic colour and a bright, tropical spirit.' },
  { title: 'BICOLOR SILANTOI', image: '/bookimage/5.webp', details: 'A two-tone Silantoi rose blending pink and cream for striking contrast on every bloom.' },
  { title: 'COOL WATER ROSE', image: '/bookimage/6.webp', details: 'A cool lavender-lilac Cool Water rose with a calm, fresh and softly romantic tone.' },
  { title: 'AMNESIA ROSE', image: '/bookimage/7.webp', details: 'A dusty mauve Amnesia rose with antique colouring and a gently nostalgic character.' },
  { title: 'CIRCUS ROSE', image: '/bookimage/8.webp', details: 'A playful Circus rose with lively, multi-toned petals and a bold, festive personality.' },
  { title: 'BURNING SKY', image: '/bookimage/9.webp', details: 'A fiery orange-red Burning Sky rose evoking sunset warmth and dramatic depth.' },
  { title: 'PINK X-PRESSION', image: '/bookimage/10.webp', details: 'An expressive bright-pink X-Pression rose with confident colour and strong visual impact.' },
  { title: 'TIFFANY', image: '/bookimage/11.webp', details: 'A refined peach-pink Tiffany rose with a feminine, timeless and softly glamorous look.' },
  { title: 'PINK FLOYD', image: '/bookimage/12.webp', details: 'A deep magenta Pink Floyd rose with rich saturation and a dramatic, artistic edge.' },
  { title: "PINK O'HARA", image: '/bookimage/13.webp', details: "A large cupped Pink O'Hara rose beloved for weddings, fragrance and classic romantic pink." },
  { title: 'BRIGHTON YELLOW ROSE', image: '/bookimage/14.webp', details: 'A sunny Brighton yellow rose that brings cheerful brightness and luminous warmth to arrangements.' },
  { title: 'MANDALA ROSE', image: '/bookimage/15.webp', details: 'A Mandala rose with intricate spiralled petals and an artistic, sculptural bloom shape.' },
]

/** The rose alone, cut from its printed card, for covers and small screens. */
const rosePhoto = index => `/bookimage/photo-${index + 1}.webp`

export const BOOK_PAGES = ROSE_PAGES.map((page, index) => ({ ...page, id: `rose-${index + 1}` }))

export const FRUIT_PAGES = [
  { title: 'Banana', image: '/fruitimages/Banana.jpeg', details: 'Creamy, naturally sweet bananas selected for freshness and everyday enjoyment.' },
  { title: 'Avocado', image: '/fruitimages/Avocado.jpeg', details: 'Buttery, nutrient-rich avocados chosen for smooth texture and quality.' },
  { title: 'Dragon Fruit', image: '/fruitimages/DragonFruit.jpeg', details: 'Vivid tropical dragon fruit with delicate sweetness and striking colour.' },
  { title: 'Blueberry', image: '/fruitimages/Blueberry.jpeg', details: 'Plump blueberries with a bright, gently sweet flavour.' },
  { title: 'Apple', image: '/fruitimages/Apple.jpeg', details: 'Crisp, refreshing apples selected for colour, aroma and flavour.' },
  { title: 'Orange', image: '/fruitimages/Orange.jpeg', details: 'Bright citrus with a naturally sweet and refreshing character.' },
  { title: 'Mango', image: '/fruitimages/Mango.jpeg', details: 'Fragrant, golden mangoes chosen for their rich, tropical sweetness.' },
  { title: 'Pineapple', image: '/fruitimages/PineApple.jpeg', details: 'A sunny tropical favourite with lively sweetness and aroma.' },
  { title: 'Grapes', image: '/fruitimages/Grapes.jpeg', details: 'Juicy, carefully selected grapes for gifting and sharing.' },
  { title: 'Strawberry', image: '/fruitimages/Strawberry.jpeg', details: 'Fresh berries with vibrant colour and delicate sweetness.' },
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

const FLOWER_BOOK_DEFAULT_IMAGE = '/about/FlowerBook.png'

const EXTENDED_FLOWER_PAGES = [
  { title: 'Hydrangeas', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Lush hydrangea blooms with generous volume and soft, romantic colour.' },
  { title: 'Carnations', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Classic carnations valued for lasting form, texture and versatile styling.' },
  { title: 'Tulips Rose', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Cup-shaped tulip blooms with clean stems and vivid seasonal colour in multiple shades.' },
  { title: 'Sunflowers', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Bold sunflowers that add warmth, height and cheerful focal points.' },
  { title: 'Gypsophila', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Airy gypsophila for delicate filler and light, romantic movement.' },
  { title: 'Amaranthus Red', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Cascading amaranthus in deep red for dramatic texture and vertical interest.' },
  { title: 'Anemone Mixed', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Mixed anemones with contrasting centres and refined, graphic petals.' },
  { title: 'Delphinium Blue', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Tall delphinium spires in clear blue for structure and classic elegance.' },
  { title: 'Solidago', image: FLOWER_BOOK_DEFAULT_IMAGE, details: 'Golden solidago sprays that brighten arrangements with fine, luminous texture.' },
]

const ROSE_FLOWER_PAGES = ROSE_PAGES.map((page, index) => ({
  ...page,
  id: `flower-${index + 1}`,
  photo: rosePhoto(index),
  category: 'Flowers',
}))

export const FLOWER_PAGES = [
  ...ROSE_FLOWER_PAGES,
  ...EXTENDED_FLOWER_PAGES.map((page, index) => ({
    ...page,
    id: `flower-${ROSE_PAGES.length + index + 1}`,
    category: 'Flowers',
  })),
]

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
