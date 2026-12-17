import { lazy, Suspense, useEffect, useState } from 'react'
import useLanguage from '../../i18n/useLanguage'
import BookPage from './BookPage'
import { pageKey } from './bookData'

const GrabfoldBook = lazy(() =>
  import('grabfold/react').then(module => ({ default: module.GrabfoldBook }))
)

function InteractiveBook({ position, setPosition, bookRef }) {
  const [mounted, setMounted] = useState(false)
  const { language, copy } = useLanguage()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  if (!mounted) {
    return <div className="book-loading" aria-hidden="true"><span>Leela</span></div>
  }

  return (
    <Suspense fallback={<div className="book-loading" aria-hidden="true"><span>Leela</span></div>}>
      <GrabfoldBook
        ref={bookRef}
        sheets={15}
        covers="hard"
        position={position}
        onPositionChange={setPosition}
        renderPage={page => (
          <BookPage
            page={page}
            pageType={pageKey(page)}
            language={language}
            copy={copy}
          />
        )}
        pageRatio={0.72}
        layout="auto"
        spreadQuery="(min-width: 640px)"
        fit="width"
        thickness={12}
        shadow={0.48}
        gutter={0.28}
        duration={680}
        reducedMotion="auto"
        label={language === 'ar' ? 'كتاب تفاعلي ليلا' : 'Interactive Leela book'}
        className="interactive-book"
      />
    </Suspense>
  )
}

export default InteractiveBook
