import useLanguage from '../../i18n/useLanguage'

// The face of a journal. The shelf, the opening animation and the closed book
// all draw this same component, so one can replace another without a jump.
function JournalCover({ book }) {
  const { t } = useLanguage()

  return (
    <span className={`journal-cover-board journal-theme-${book.id}`}>
      <span className="journal-cover-art">
        <img src={book.cover} alt="" width="800" height="1000" decoding="sync" draggable="false" />
      </span>
      <span className="journal-cover-foil journal-cover-foil-top" aria-hidden="true">✦</span>
      <span className="journal-cover-kicker">{t('The Leela Journal')}</span>
      <span className="journal-cover-title">{t(book.label)}</span>
      <span className="journal-cover-foil journal-cover-foil-bottom" aria-hidden="true">{t('Flowers · Fruits · Qatar')}</span>
    </span>
  )
}

export default JournalCover
