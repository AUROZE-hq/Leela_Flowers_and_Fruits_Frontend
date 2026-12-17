import { ROSE_PAGES } from './bookData'

const DUMMY_DESCRIPTION =
  'A distinctive rose selected for its colour, character and beautiful floral presence. Explore this variety and discuss availability, styling and suitability with the Leela team.'

function RoseImage({ index }) {
  const rose = ROSE_PAGES[index]
  return (
    <article className="book-page book-rose-page book-rose-image">
      <img src={rose.image} alt={`${rose.title} rose`} loading="lazy" />
    </article>
  )
}

function RoseTitle({ index }) {
  const rose = ROSE_PAGES[index]
  return (
    <article className="book-page book-rose-page book-rose-copy">
      <p className="book-page-eyebrow">Rose variety {String(index + 1).padStart(2, '0')}</p>
      <h2>{rose.title}</h2>
      <img className="book-rose-mobile-image" src={rose.image} alt={`${rose.title} rose`} loading="lazy" />
      <p>{DUMMY_DESCRIPTION}</p>
    </article>
  )
}

function BookPage({ pageType, language }) {
  const key = pageType
  const isArabic = language === 'ar'

  if (key === 'cover:front:outside') {
    return (
      <article className="book-cover book-cover-front">
        <div className="book-cover-ornament" aria-hidden="true">✦</div>
        <p>{isArabic ? 'ليلا' : 'Leela'}</p>
        <h2>{isArabic ? 'الزهور والفواكه' : 'Flowers & Fruits'}</h2>
        <small>{isArabic ? 'قطر' : 'Qatar'}</small>
      </article>
    )
  }

  if (key === 'cover:back:outside') {
    return (
      <article className="book-cover book-cover-back">
        <p>{isArabic ? 'ليلا' : 'Leela'}</p>
        <h2>{isArabic ? 'تواصل معنا' : 'Get in touch'}</h2>
      </article>
    )
  }

  if (key === 'cover:front:inside') return <RoseImage index={0} />
  if (key === 'front:0') return <RoseTitle index={0} />

  const frontMatch = key.match(/^front:(\d+)$/)
  const backMatch = key.match(/^back:(\d+)$/)
  if (frontMatch) {
    const sheet = Number(frontMatch[1])
    if (sheet >= 1 && sheet <= 14) return <RoseTitle index={sheet} />
  }
  if (backMatch) {
    const sheet = Number(backMatch[1])
    if (sheet >= 0 && sheet <= 13) return <RoseImage index={sheet + 1} />
  }

  return (
    <article className="book-page book-endpaper">
      <span className="book-endpaper-mark">L</span>
    </article>
  )
}

export default BookPage
