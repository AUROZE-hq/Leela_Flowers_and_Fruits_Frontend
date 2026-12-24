import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import useLanguage from '../../i18n/useLanguage'
import InteractiveBook from './InteractiveBook'
import { COLLECTIONS, FLOWER_PAGES, FRUIT_PAGES, BOUQUET_PAGES } from './bookData'
import './BookSection.css'

const FILTERS = [
  { id: 'all', label: 'All Collections' },
  { id: 'flowers', label: 'Flowers' },
  { id: 'fruits', label: 'Fruits' },
  { id: 'bouquets', label: 'Bouquets' },
]

function BookSection() {
  const [position, setPosition] = useState(-2)
  const [category, setCategory] = useState('all')
  const bookRef = useRef(null)
  const { language } = useLanguage()
  const isArabic = language === 'ar'

  const itemsByCategory = {
    all: COLLECTIONS,
    flowers: FLOWER_PAGES,
    fruits: FRUIT_PAGES,
    bouquets: BOUQUET_PAGES,
  }
  const items = itemsByCategory[category]
  const pageNumber = position <= 0 ? 1 : Math.min(position + 1, items.length)

  function selectCategory(nextCategory) {
    setCategory(nextCategory)
    setPosition(-2)
  }

  return (
    <section className="book-section" aria-labelledby="book-section-title">
      <div className="book-section-heading">
        <p className="book-section-eyebrow">{isArabic ? 'دليل ليلا' : 'The Leela Journal'}</p>
        <h2 id="book-section-title">{isArabic ? 'استكشف عالمنا، صفحة بصفحة' : 'Explore our world, page by page'}</h2>
        <p>{isArabic ? 'قلّب الغلاف وتصفح خبراتنا وخدماتنا الحقيقية.' : 'Open the cover and turn through our real experiences and services.'}</p>
      </div>

      <div className="book-category-filters" role="tablist" aria-label="Collection categories">
        {FILTERS.map(filter => (
          <button
            type="button"
            role="tab"
            aria-selected={category === filter.id}
            className={category === filter.id ? 'is-active' : ''}
            key={filter.id}
            onClick={() => selectCategory(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="book-stage">
        <InteractiveBook position={position} setPosition={setPosition} bookRef={bookRef} items={items} category={category} />
      </div>

      <div className="book-controls" aria-label={isArabic ? 'تحكمات الكتاب' : 'Book controls'}>
        <button type="button" onClick={() => bookRef.current?.prev()} aria-label={isArabic ? 'الصفحة السابقة' : 'Previous page'}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className="book-page-indicator" aria-live="polite">
          {FILTERS.find(filter => filter.id === category)?.label} {String(pageNumber).padStart(2, '0')} / {items.length}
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
