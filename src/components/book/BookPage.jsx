const DUMMY_DESCRIPTION =
  'A distinctive rose selected for its colour, character and beautiful floral presence. Explore this variety and discuss availability, styling and suitability with the Leela team.'

function CollectionImage({ index, items }) {
  const item = items[index]
  if (!item) return <article className="book-page book-endpaper"><span className="book-endpaper-mark">L</span></article>
  return (
    <article className="book-page book-rose-page book-rose-image">
      <img src={item.image} alt={item.title} loading="lazy" />
    </article>
  )
}

function CollectionTitle({ index, items }) {
  const item = items[index]
  if (!item) return <article className="book-page book-endpaper"><span className="book-endpaper-mark">L</span></article>
  return (
    <article className="book-page book-rose-page book-rose-copy">
      <p className="book-page-eyebrow">{item.category || 'Collection'} {String(index + 1).padStart(2, '0')}</p>
      <h2>{item.title}</h2>
      <img className="book-rose-mobile-image" src={item.image} alt={item.title} loading="lazy" />
      <p>{item.details || DUMMY_DESCRIPTION}</p>
    </article>
  )
}

function BookPage({ pageType, language, items }) {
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

  if (key === 'cover:front:inside') return <CollectionImage index={0} items={items} />
  if (key === 'front:0') return <CollectionTitle index={0} items={items} />

  const frontMatch = key.match(/^front:(\d+)$/)
  const backMatch = key.match(/^back:(\d+)$/)
  if (frontMatch) {
    const sheet = Number(frontMatch[1])
    if (sheet >= 1 && sheet < items.length) return <CollectionTitle index={sheet} items={items} />
  }
  if (backMatch) {
    const sheet = Number(backMatch[1])
    if (sheet >= 0 && sheet + 1 < items.length) return <CollectionImage index={sheet + 1} items={items} />
  }

  return (
    <article className="book-page book-endpaper">
      <span className="book-endpaper-mark">L</span>
    </article>
  )
}

export default BookPage
