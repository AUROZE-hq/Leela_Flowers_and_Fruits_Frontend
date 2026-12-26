// Everything a book needs before it can open is fetched ahead of time, so a
// click never has to wait on the network, a decode or a loading box.

let libraryPromise = null

export function loadBookLibrary() {
  if (!libraryPromise) {
    libraryPromise = import('grabfold/react').then(module => module.GrabfoldBook)
    libraryPromise.catch(() => { libraryPromise = null })
  }
  return libraryPromise
}

// The Image objects are kept so the browser holds on to the decoded pictures.
const images = new Map()

export function preloadImage(src) {
  if (!src) return Promise.resolve()
  const known = images.get(src)
  if (known) return known.ready

  const image = new Image()
  image.src = src
  const ready = image.decode().catch(() => { images.delete(src) })
  images.set(src, { image, ready })
  return ready
}

export function preloadPages(items, from, count) {
  const isSpread = window.matchMedia('(min-width: 640px)').matches
  return Promise.all(
    items.slice(Math.max(0, from), Math.max(0, from + count)).map(item => preloadImage(isSpread ? item.image : item.photo || item.image)),
  )
}
