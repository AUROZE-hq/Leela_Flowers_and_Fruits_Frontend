import useLanguage from '../../i18n/useLanguage'
import JournalCover from './JournalCover'

const DUMMY_DESCRIPTION =
  'A distinctive rose selected for its colour, character and beautiful floral presence. Explore this variety and discuss availability, styling and suitability with the Leela team.'

function CollectionImage({ index, items }) {
  const { t } = useLanguage()
  const item = items[index]
  if (!item) return <article className="book-page book-endpaper"><span className="book-endpaper-mark">L</span></article>
  return (
    <article className="book-page book-rose-page book-rose-image">
      <img src={item.image} alt={t(item.title)} decoding="sync" draggable="false" />
    </article>
  )
}

function CollectionTitle({ index, items }) {
  const { t } = useLanguage()
  const item = items[index]
  if (!item) return <article className="book-page book-endpaper"><span className="book-endpaper-mark">L</span></article>
  return (
    <article className="book-page book-rose-page book-rose-copy">
      <p className="book-page-eyebrow">{t(item.category || 'Collection')} {String(index + 1).padStart(2, '0')}</p>
      <h2>{t(item.title)}</h2>
      <img className="book-rose-mobile-image" src={item.photo || item.image} alt={t(item.title)} decoding="sync" draggable="false" />
      <p>{t(item.details || DUMMY_DESCRIPTION)}</p>
    </article>
  )
}

function BookPage({ pageType, book }) {
  const key = pageType
  const { items } = book
  const { t } = useLanguage()

  if (key === 'cover:front:outside') {
    return (
      <article className="book-cover-face"><JournalCover book={book} /></article>
    )
  }

  if (key === 'cover:back:outside') {
    return (
      <article className={`book-cover book-cover-back journal-theme-${book.id}`}>
        <p>{t('Leela')}</p>
        <h2>{t('Get in touch')}</h2>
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
