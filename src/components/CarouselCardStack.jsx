import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import './CarouselCardStack.css'

const cards = [
  {
    title: 'Flower Bouquets',
    description: 'Artfully composed bouquets for every celebration.',
    image: '/Flower Bouquets Qatar.png',
  },
  {
    title: 'Fresh Fruits',
    description: 'A vibrant selection of premium seasonal fruits.',
    image: '/about/Vibrant Fresh Fruit Market Display.png',
  },
  {
    title: 'Fruit Hampers',
    description: 'Elegant, generous hampers made to delight.',
    image: '/about/Luxury Florist and Fruit Boutique.png',
  },
  {
    title: 'Wedding Decorations',
    description: 'Refined florals designed for unforgettable moments.',
    image: '/images/ornate-archway-overlooking-doha-skyline.png',
  },
  {
    title: 'Home Floral Styling',
    description: 'Beautiful botanical touches for inspired interiors.',
    image: '/images/luxurious-floral-living-room.png',
  },
  {
    title: 'Corporate Decorations',
    description: 'Distinctive floral statements for remarkable spaces.',
    image: '/images/bulk-wholesale-doha-sunset.png',
  },
]

function circularOffset(index, activeIndex, length) {
  let offset = (index - activeIndex) % length
  if (offset > length / 2) offset -= length
  if (offset < -length / 2) offset += length
  return offset
}

function CarouselCardStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [layout, setLayout] = useState('desktop')
  const reduceMotion = useReducedMotion()

  const move = (step) => {
    setActiveIndex((current) => (current + step + cards.length) % cards.length)
  }

  useEffect(() => {
    const updateLayout = () => {
      if (window.matchMedia('(max-width: 640px)').matches) setLayout('mobile')
      else if (window.matchMedia('(max-width: 900px)').matches) setLayout('tablet')
      else setLayout('desktop')
    }

    updateLayout()
    window.addEventListener('resize', updateLayout)
    return () => window.removeEventListener('resize', updateLayout)
  }, [])

  useEffect(() => {
    if (reduceMotion || isPaused) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % cards.length)
    }, 4800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, isPaused])

  function handleDragEnd(_event, info) {
    if (Math.abs(info.offset.x) < 55) return
    move(info.offset.x < 0 ? 1 : -1)
  }

  return (
    <section
      className="carousel-stack-section"
      aria-labelledby="carousel-stack-title"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
    >
      <div className="carousel-stack-heading">
        <p>Leela Signature Collections</p>
        <h2 id="carousel-stack-title">Flowers & fruits, thoughtfully composed</h2>
      </div>

      <div className="carousel-stack-viewport">
        {cards.map((card, index) => {
          const offset = circularOffset(index, activeIndex, cards.length)
          const visibleLimit = layout === 'desktop' ? 2 : 1
          if (Math.abs(offset) > visibleLimit) return null

          const isActive = offset === 0
          const distance = Math.abs(offset)
          const position = layout === 'mobile'
            ? offset * 68
            : layout === 'tablet'
              ? offset * 24
              : offset * (distance === 1 ? 18 : 31)
          const scale = isActive ? 1 : distance === 1 ? (layout === 'mobile' ? 0.72 : 0.82) : 0.68
          const depth = isActive ? 0 : distance === 1 ? -75 : -145
          const rotation = isActive ? 0 : offset > 0 ? -15 : 15
          const opacity = isActive ? 1 : distance === 1 ? 0.82 : 0.62

          return (
            <motion.div
              className={`carousel-stack-card-position offset-${offset}${isActive ? ' is-active' : ''}`}
              key={card.title}
              initial={false}
              animate={{
                left: `${50 + position}%`,
                scale,
                opacity,
                rotateY: layout === 'mobile' ? 0 : rotation,
                z: depth,
                zIndex: isActive ? 5 : 4 - Math.abs(offset),
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 25, mass: 0.85 }}
              transformTemplate={(_transform, generatedTransform) => `translate(-50%, -50%) ${generatedTransform}`}
              drag={isActive ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
            >
              <div className="carousel-stack-card">
                <img src={card.image} alt="" width="800" height="1000" loading="lazy" />
                <div className="carousel-stack-card-shade" />
                <div className="carousel-stack-card-copy">
                  <AnimatePresence mode="wait" initial={false}>
                    {isActive && (
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                        transition={{ duration: 0.28 }}
                      >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="carousel-stack-controls" aria-label="Carousel navigation">
        <button type="button" onClick={() => move(-1)} aria-label="Previous slide">
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="carousel-stack-dots" aria-hidden="true">
          {cards.map((card, index) => (
            <span className={index === activeIndex ? 'is-active' : ''} key={card.title} />
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next slide">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

export default CarouselCardStack
