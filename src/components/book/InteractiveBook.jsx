import useLanguage from '../../i18n/useLanguage'
import BookPage from './BookPage'
import { pageKey } from './bookData'

function InteractiveBook({ Book, position, setPosition, bookRef, book }) {
  const { t } = useLanguage()

  return (
    <Book
      ref={bookRef}
      sheets={book.items.length}
      covers="hard"
      position={position}
      onPositionChange={setPosition}
      renderPage={page => <BookPage pageType={pageKey(page)} book={book} />}
      pageRatio={0.72}
      layout="auto"
      spreadQuery="(min-width: 640px)"
      fit="width"
      thickness={12}
      shadow={0.42}
      gutter={0.28}
      duration={820}
      reducedMotion="auto"
      label={t('Interactive Leela book')}
      className="interactive-book"
    />
  )
}

export default InteractiveBook
