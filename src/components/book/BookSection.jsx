import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import useLanguage from '../../i18n/useLanguage'
import InteractiveBook from './InteractiveBook'
import './BookSection.css'

function positionLabel(position) {
  if (position <= -2) return 0
  if (position >= 15) return 16
  if (position === -1) return 1
  if (position >= 0 && position <= 13) return position + 2
  return 16
}

function BookSection() {
  const [position, setPosition] = useState(-2)
  const bookRef = useRef(null)
  const { language } = useLanguage()
  const isArabic = language === 'ar'
  const pageNumber = positionLabel(position)

  return (
    <section className="book-section" aria-labelledby="book-section-title">
      <div className="book-section-heading">
        <p className="book-section-eyebrow">{isArabic ? 'دليل ليلا' : 'The Leela Journal'}</p>
        <h2 id="book-section-title">{isArabic ? 'استكشف عالمنا، صفحة بصفحة' : 'Explore our world, page by page'}</h2>
        <p>{isArabic ? 'قلّب الغلاف وتصفح خبراتنا وخدماتنا الحقيقية.' : 'Open the cover and turn through our real experiences and services.'}</p>
      </div>

      <div className="book-stage">
        <InteractiveBook position={position} setPosition={setPosition} bookRef={bookRef} />
      </div>

      <div className="book-controls" aria-label={isArabic ? 'تحكمات الكتاب' : 'Book controls'}>
        <button type="button" onClick={() => bookRef.current?.prev()} aria-label={isArabic ? 'الصفحة السابقة' : 'Previous page'}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className="book-page-indicator" aria-live="polite">
          {String(pageNumber).padStart(2, '0')} / 16
        </span>
        <button type="button" onClick={() => bookRef.current?.next()} aria-label={isArabic ? 'الصفحة التالية' : 'Next page'}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <p className="book-instruction">{isArabic ? 'اسحب صفحة للاستكشاف' : 'Drag a page to explore'}</p>
    </section>
  )
}

export default BookSection
