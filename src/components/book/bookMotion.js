// The opening and closing of a journal.
//
// Only `transform` and `opacity` are animated, through the Web Animations API,
// so the browser runs the whole move on the compositor and it stays smooth
// even while the page is busy.

const FLIGHT_EASE = 'cubic-bezier(.45, 0, .15, 1)'
const SWING_EASE = 'cubic-bezier(.45, .05, .25, 1)'

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Lays the animated cover exactly over the book's right-hand page. */
export function layOverPage({ stage, swing, casing }) {
  const page = stage.querySelector('.grabfold-page[data-side="right"]')
  const stageBox = stage.getBoundingClientRect()
  const pageBox = page.getBoundingClientRect()
  for (const element of [swing, casing]) {
    if (!element) continue
    Object.assign(element.style, {
      left: `${pageBox.left - stageBox.left}px`,
      top: `${pageBox.top - stageBox.top}px`,
      width: `${pageBox.width}px`,
      height: `${pageBox.height}px`,
    })
  }
  return { stageBox, pageBox }
}

/**
 * Plays the journey between the shelf and the open book.
 *
 * direction: 'open' or 'close'.
 * isClosed:  the book is already showing its front cover, so only the flight
 *            is left to play.
 * Returns the running animations; the caller waits for them or cancels them.
 */
export function playBook({ direction, parts, shelfCover, isSpread, isClosed }) {
  const { flight, slide, leaf, frontShade, backShade, cast, casing, shadow } = parts
  const { stageBox, pageBox } = layOverPage(parts)
  const coverBox = shelfCover.getBoundingClientRect()
  const opening = direction === 'open'

  // A closed book sits in the middle; an open one has its spine there.
  const shift = isSpread && !isClosed ? -pageBox.width / 2 : 0
  const scale = coverBox.width / pageBox.width
  const x = coverBox.left - stageBox.left - scale * (pageBox.left + shift - stageBox.left)
  const y = coverBox.top - stageBox.top - scale * (pageBox.top - stageBox.top)
  const onShelf = `translate3d(${x}px, ${y}px, 0) scale(${scale})`

  const flightTime = opening
    ? { delay: 0, duration: 780 }
    : { delay: isClosed ? 0 : 420, duration: 640 }
  const swingTime = opening
    ? { delay: 400, duration: 1050 }
    : { delay: 0, duration: 760 }

  const running = []
  // Written once, as an opening; closing plays the same frames backwards.
  const play = (element, frames, time, easing) => {
    if (!element) return
    running.push(element.animate(frames, {
      ...time,
      easing,
      fill: 'both',
      direction: opening ? 'normal' : 'reverse',
    }))
  }

  play(flight, [{ transform: onShelf }, { transform: 'translate3d(0, 0, 0) scale(1)' }], flightTime, FLIGHT_EASE)
  play(casing, [{ opacity: 1 }, { opacity: 0 }], flightTime, FLIGHT_EASE)

  if (isClosed) {
    play(shadow, [{ opacity: 0 }, { opacity: 0 }], flightTime, 'linear')
    return running
  }

  play(slide, [{ transform: `translate3d(${shift}px, 0, 0)` }, { transform: 'translate3d(0, 0, 0)' }], swingTime, SWING_EASE)
  play(leaf, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }], swingTime, SWING_EASE)
  play(frontShade, [{ opacity: 0 }, { opacity: 0.4, offset: 0.5 }, { opacity: 0.4 }], swingTime, SWING_EASE)
  play(backShade, [{ opacity: 0.4 }, { opacity: 0.4, offset: 0.5 }, { opacity: 0 }], swingTime, SWING_EASE)
  play(cast, [{ opacity: 1 }, { opacity: 0.8, offset: 0.4 }, { opacity: 0 }], swingTime, SWING_EASE)
  play(shadow, [{ opacity: 0 }, { opacity: 1 }], swingTime, SWING_EASE)
  if (!isSpread) {
    // On a phone there is no left-hand page for the cover to land on.
    play(parts.swing, [{ opacity: 1 }, { opacity: 1, offset: 0.45 }, { opacity: 0, offset: 0.8 }, { opacity: 0 }], swingTime, SWING_EASE)
  }

  return running
}
