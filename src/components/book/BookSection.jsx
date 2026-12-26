import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useLanguage from '../../i18n/useLanguage'
import BookPage from './BookPage'
import InteractiveBook from './InteractiveBook'
import JournalCover from './JournalCover'
import { loadBookLibrary, preloadImage, preloadPages } from './bookAssets'
import { FLOWER_PAGES, FRUIT_PAGES, BOUQUET_PAGES } from './bookData'
import { playBook, prefersReducedMotion } from './bookMotion'
import './BookSection.css'

const BOOKS = [
  {
    id: 'flowers',
    volume: 'I',
    label: 'Flowers',
    items: FLOWER_PAGES,
    cover: FLOWER_PAGES[0]?.photo,
    link: '/flower-bouquets-qatar',
    linkLabel: 'Explore Flowers',
    summary: 'Explore distinctive Leela rose varieties and floral selections from the Journal collection.',
  },
  {
    id: 'fruits',
    volume: 'II',
    label: 'Fruits',
    items: FRUIT_PAGES,
    cover: '/about/Vibrant Fresh Fruit Market Display.webp',
    link: '/fresh-fruits-qatar',
    linkLabel: 'Explore Fruits',
    summary: 'Browse selected fresh-fruit varieties presented by Leela for gifting and hospitality enquiries.',
  },
  {
    id: 'bouquets',
    volume: 'III',
    label: 'Bouquets',
    items: BOUQUET_PAGES,
    cover: BOUQUET_PAGES[0]?.image,
    link: '/flower-bouquets-qatar',
    linkLabel: 'Explore Bouquets',
    summary: 'Discover Leela bouquet compositions for gifting, celebrations and elegant floral arrangements.',
  },
]

const AUTOPLAY_DELAY = 3000
/** How long a side cover takes to reach the front before it opens. */
const SELECT_DELAY = 560
/** Longest a click waits for pictures on a slow connection. */
const IMAGE_WAIT = 1200
/** Position of an open book showing its first spread, and of a closed one. */
const FIRST_SPREAD = -1
const CLOSED = -2

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function circularOffset(index, activeIndex) {
  let offset = index - activeIndex
  if (offset > 1) offset -= BOOKS.length
  if (offset < -1) offset += BOOKS.length
  return offset
}

function wait(ms) {
  return new Promise(resolve => window.setTimeout(resolve, ms))
}

function BookSection() {
  // shelf → opening → open → closing → shelf
  const [phase, setPhase] = useState('shelf')
  const [Book, setBook] = useState(null)
  const [position, setPosition] = useState(FIRST_SPREAD)
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectingIndex, setSelectingIndex] = useState(null)
  const [manualPaused, setManualPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isNear, setIsNear] = useState(false)
  const [isInView, setIsInView] = useState(false)

  const sectionRef = useRef(null)
  const bookRef = useRef(null)
  const coverRefs = useRef([])
  const readerRef = useRef(null)
  const stageRef = useRef(null)
  const flightRef = useRef(null)
  const slideRef = useRef(null)
  const shadowRef = useRef(null)
  const casingRef = useRef(null)
  const swingRef = useRef(null)
  const leafRef = useRef(null)
  const castRef = useRef(null)
  const frontShadeRef = useRef(null)
  const backShadeRef = useRef(null)

  const pointerStart = useRef(null)
  const swiped = useRef(false)
  const isPreparing = useRef(false)
  const closeButtonRef = useRef(null)
  const isMounted = useRef(false)
  const returnFocus = useRef(false)
  const resumeTimer = useRef(null)
  const openTimer = useRef(null)

  const { t } = useLanguage()
  const activeBook = BOOKS[activeIndex]
  const items = activeBook.items
  const pageNumber = Math.min(Math.max(position + 2, 1), items.length)
  const isMoving = phase === 'opening' || phase === 'closing'

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
      window.clearTimeout(resumeTimer.current)
      window.clearTimeout(openTimer.current)
    }
  }, [])

  // The keyboard follows the book: into the reader, then back to its cover.
  useEffect(() => {
    if (phase === 'open') closeButtonRef.current?.focus({ preventScroll: true })
    if (phase !== 'shelf' || !returnFocus.current) return
    returnFocus.current = false
    coverRefs.current[activeIndex]?.focus({ preventScroll: true })
  }, [phase, activeIndex])

  // Get everything ready shortly before the section scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsNear(entry.isIntersecting),
      { rootMargin: '600px 0px' },
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // The shelf only turns by itself while someone can see it.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isNear) return
    loadBookLibrary().catch(() => {})
    BOOKS.forEach(book => {
      preloadImage(book.cover)
      preloadPages(book.items, 0, 2)
    })
  }, [isNear])

  // While reading, stay a few pages ahead of the reader.
  useEffect(() => {
    if (phase === 'open') preloadPages(items, position, 6)
  }, [phase, position, items])

  useEffect(() => {
    if (phase !== 'shelf' || manualPaused || isHovered || !isInView || selectingIndex !== null) return undefined
    const timer = window.setTimeout(() => {
      if (!isPreparing.current) setActiveIndex(current => (current + 1) % BOOKS.length)
    }, AUTOPLAY_DELAY)
    return () => window.clearTimeout(timer)
  }, [activeIndex, phase, manualPaused, isHovered, isInView, selectingIndex])

  // Runs before the browser paints, so the book takes the place of the shelf
  // cover in the very same frame: there is no empty moment in between.
  useBrowserLayoutEffect(() => {
    if (phase !== 'opening' && phase !== 'closing') return undefined
    const opening = phase === 'opening'
    const animations = playBook({
      direction: opening ? 'open' : 'close',
      parts: {
        stage: stageRef.current,
        flight: flightRef.current,
        slide: slideRef.current,
        shadow: shadowRef.current,
        casing: casingRef.current,
        swing: swingRef.current,
        leaf: leafRef.current,
        cast: castRef.current,
        frontShade: frontShadeRef.current,
        backShade: backShadeRef.current,
      },
      shelfCover: coverRefs.current[activeIndex],
      isSpread: bookRef.current?.layout === 'spread',
      isClosed: position === CLOSED,
    })
    if (opening) bringReaderIntoView()

    let cancelled = false
    Promise.all(animations.map(animation => animation.finished))
      .then(() => {
        if (cancelled) return
        if (opening) setPhase('open')
        else returnToShelf()
      })
      .catch(() => {})
    return () => {
      cancelled = true
      animations.forEach(animation => animation.cancel())
    }
    // Everything else it reads is fixed for as long as a phase lasts.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  // The reader is taller than some laptop screens leave room for.
  function bringReaderIntoView() {
    const box = readerRef.current.getBoundingClientRect()
    const below = box.bottom + 16 - window.innerHeight
    const room = box.top - 88
    const distance = below > 0 ? Math.min(below, room) : Math.min(0, room)
    if (Math.abs(distance) > 4) {
      window.scrollBy({ top: distance, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }

  function pauseAndResume() {
    setManualPaused(true)
    window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => setManualPaused(false), AUTOPLAY_DELAY)
  }

  /** Brings a book to the front without opening it. */
  function showBook(index) {
    if (phase !== 'shelf' || isPreparing.current) return
    window.clearTimeout(openTimer.current)
    setSelectingIndex(null)
    pauseAndResume()
    setActiveIndex((index + BOOKS.length) % BOOKS.length)
  }

  function move(step) {
    showBook(activeIndex + step)
  }

  function selectBook(index) {
    if (phase !== 'shelf' || isPreparing.current) return
    if (index === activeIndex) {
      openBook(index)
      return
    }
    pauseAndResume()
    window.clearTimeout(openTimer.current)
    setSelectingIndex(index)
    setActiveIndex(index)
    preloadPages(BOOKS[index].items, 0, 2)
    openTimer.current = window.setTimeout(() => openBook(index), SELECT_DELAY)
  }

  // The cover stays on the shelf until the book behind it is ready to show.
  async function openBook(index) {
    if (isPreparing.current) return
    isPreparing.current = true
    window.clearTimeout(openTimer.current)
    window.clearTimeout(resumeTimer.current)
    try {
      const [component] = await Promise.all([
        loadBookLibrary(),
        Promise.race([preloadPages(BOOKS[index].items, 0, 1), wait(IMAGE_WAIT)]),
      ])
      if (!isMounted.current) return
      setBook(() => component)
      setPosition(FIRST_SPREAD)
      setPhase(prefersReducedMotion() ? 'open' : 'opening')
    } catch {
      // Offline, most likely: the shelf is untouched and can be tried again.
    } finally {
      isPreparing.current = false
      if (isMounted.current) {
        setSelectingIndex(null)
        setManualPaused(false)
      }
    }
  }

  function closeBook() {
    if (phase !== 'open') return
    const book = bookRef.current
    // Lay down any page caught mid-turn before the cover comes over it.
    if (book) book.jumpTo(book.position)
    // Read to the very end, the book lies on its face: there is no cover to swing.
    if (prefersReducedMotion() || position >= items.length) returnToShelf()
    else setPhase('closing')
  }

  function returnToShelf() {
    setPhase('shelf')
    setPosition(FIRST_SPREAD)
    returnFocus.current = true
  }

  function handlePointerDown(event) {
    swiped.current = false
    pointerStart.current = event.clientX
  }

  function handlePointerUp(event) {
    if (pointerStart.current === null) return
    const difference = pointerStart.current - event.clientX
    pointerStart.current = null
    if (Math.abs(difference) > 45) {
      swiped.current = true
      move(difference > 0 ? 1 : -1)
    }
  }

  // A swipe that ends on a cover is not a tap on it.
  function handleClickCapture(event) {
    if (!swiped.current) return
    swiped.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <section className="book-section" aria-labelledby="book-section-title" ref={sectionRef}>
      <div className="book-section-heading">
        <p className="book-section-eyebrow">{t('The Leela Journal')}</p>
        <h2 id="book-section-title">{t('Explore our world, page by page')}</h2>
        <p>{t('Open the cover and turn through our real experiences and services.')}</p>
      </div>

      <div className={`journal-theatre is-${phase}`}>
        <div
          className="journal-display-layout"
          inert={phase !== 'shelf'}
          onPointerEnter={event => { if (event.pointerType === 'mouse') setIsHovered(true) }}
          onPointerLeave={() => setIsHovered(false)}
        >
          <div
            className="journal-carousel"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { pointerStart.current = null }}
            onClickCapture={handleClickCapture}
          >
            <div className="journal-carousel-stage">
              {BOOKS.map((book, index) => {
                const offset = circularOffset(index, activeIndex)
                return (
                  <button
                    type="button"
                    className={`journal-cover journal-theme-${book.id} offset-${offset}${offset === 0 ? ' is-active' : ''}${selectingIndex === index ? ' is-moving-to-front' : ''}`}
                    key={book.id}
                    ref={element => { coverRefs.current[index] = element }}
                    onClick={() => selectBook(index)}
                    aria-label={t(offset === 0 ? 'Open {item} book' : 'Select {item} book', { item: t(book.label) })}
                  >
                    <span className="journal-cover-spine" lang="en" aria-hidden="true">LEELA</span>
                    <span className="journal-cover-pages" aria-hidden="true" />
                    <JournalCover book={book} />
                  </button>
                )
              })}
            </div>
            {/* In a row of its own, where it never covers a book at any size. */}
            <div className="journal-carousel-nav" role="group" aria-label={t('Choose a book')}>
              <button type="button" className="journal-arrow" onClick={() => move(-1)} aria-label={t('Previous book')}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <div className="journal-tabs">
                {BOOKS.map((book, index) => (
                  <button
                    type="button"
                    className="journal-tab"
                    key={book.id}
                    aria-pressed={index === activeIndex}
                    onClick={() => showBook(index)}
                  >
                    {t(book.label)}
                  </button>
                ))}
              </div>
              <button type="button" className="journal-arrow" onClick={() => move(1)} aria-label={t('Next book')}>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* All three share one grid cell, so the section keeps its height as they change. */}
          <div className="journal-volume-panels">
            {BOOKS.map((book, index) => (
              <article
                className={`journal-volume-panel${index === activeIndex ? ' is-active' : ''}`}
                key={book.id}
                inert={index !== activeIndex}
              >
                <p className="journal-volume-eyebrow">{t(`Volume ${book.volume} of III`)} · {t(book.label)}</p>
                <h3>{t(book.label)}</h3>
                <p className="journal-volume-summary">{t(book.summary)}</p>
                <ul className="journal-volume-highlights">
                  {book.items.slice(0, 3).map(item => (
                    <li key={item.id || item.title}>
                      <strong>{t(item.title)}</strong>
                      {item.details && <span>{t(item.details)}</span>}
                    </li>
                  ))}
                </ul>
                <div className="journal-volume-actions">
                  <button type="button" onClick={() => selectBook(index)}>{t('Open Book')}</button>
                  <a href={book.link}>{t(book.linkLabel)}</a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {phase !== 'shelf' && Book && (
          <div className="journal-reader" ref={readerRef}>
            <button type="button" className="journal-close-book" ref={closeButtonRef} onClick={closeBook}>
              <ArrowLeft aria-hidden="true" />
              {t('Back to books')}
            </button>

            <div className="book-stage" ref={stageRef}>
              <div className="book-flight" ref={flightRef}>
                <div className="book-slide" ref={slideRef}>
                  <div className={`book-stage-shadow${position === CLOSED || position >= items.length ? ' is-book-closed' : ''}`} ref={shadowRef} aria-hidden="true" />
                  {isMoving && (
                    <div className={`book-casing journal-theme-${activeBook.id}`} ref={casingRef} aria-hidden="true">
                      <span className="journal-cover-spine" lang="en">LEELA</span>
                      <span className="journal-cover-pages" />
                    </div>
                  )}
                  <div className={`book-host${isMoving && position !== CLOSED ? ' is-half-covered' : ''}`}>
                    <InteractiveBook
                      key={activeBook.id}
                      Book={Book}
                      position={position}
                      setPosition={setPosition}
                      bookRef={bookRef}
                      book={activeBook}
                    />
                  </div>
                  {isMoving && position !== CLOSED && (
                    <div className="book-swing" ref={swingRef} aria-hidden="true">
                      <div className="book-swing-cast" ref={castRef} />
                      <div className="book-swing-leaf" ref={leafRef}>
                        <div className="book-swing-face">
                          <JournalCover book={activeBook} />
                          <span className="book-swing-shade" ref={frontShadeRef} />
                        </div>
                        <div className="book-swing-face book-swing-back">
                          <BookPage
                            pageType={position === FIRST_SPREAD ? 'cover:front:inside' : `back:${position}`}
                            book={activeBook}
                          />
                          <span className="book-swing-gutter" />
                          <span className="book-swing-shade" ref={backShadeRef} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="book-controls" role="group" aria-label={t('Book controls')}>
              <button type="button" className="journal-arrow" onClick={() => bookRef.current?.prev()} aria-label={t('Previous page')}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <span className="book-page-indicator" aria-live="polite">
                {t(activeBook.label)} {String(pageNumber).padStart(2, '0')} / {items.length}
              </span>
              <button type="button" className="journal-arrow" onClick={() => bookRef.current?.next()} aria-label={t('Next page')}>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <p className="book-instruction">{t('Drag a page to explore')}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default BookSection
