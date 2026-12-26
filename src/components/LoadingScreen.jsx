import { useEffect, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import useLanguage from '../i18n/useLanguage'
import IllustratedLoadingScene from './loading/IllustratedLoadingScene'
import './LoadingScreen.css'

const LOGO_PATH = '/images/leela-logo.jpeg'
const ARTWORK_PATH = '/images/loading-pencil-background.webp'
const LOADING_ASSETS = [LOGO_PATH, ARTWORK_PATH]

function LoadingScreen({ onComplete }) {
  const { copy, t } = useLanguage()
  const [logoMissing, setLogoMissing] = useState(false)
  const [artworkMissing, setArtworkMissing] = useState(false)
  const [assetsReady, setAssetsReady] = useState(false)
  const [percent, setPercent] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const progress = useMotionValue(0)
  const logoOpacity = useTransform(progress, [0, 15], [0, 1])
  const logoScale = useTransform(progress, [0, 15], [0.84, 1])
  const logoHaloOpacity = useTransform(progress, [80, 100], [0, 0.72])
  const brandOpacity = useTransform(progress, [3, 15], [0, 1])
  const brandY = useTransform(progress, [3, 15], [10, 0])
  const barScale = useTransform(progress, [0, 100], [0, 1])

  useMotionValueEvent(progress, 'change', (value) => {
    setPercent(Math.round(value))
  })

  useEffect(() => {
    const pending = new Set(LOADING_ASSETS)
    const images = []
    let cancelled = false
    const markReady = () => {
      if (cancelled || pending.size) return
      window.clearTimeout(fallbackTimer)
      setAssetsReady(true)
    }
    const onFailure = (src) => {
      console.error(`Unable to load loading-screen asset: ${src}`)
      if (src === LOGO_PATH) setLogoMissing(true)
      if (src === ARTWORK_PATH) setArtworkMissing(true)
      pending.delete(src)
      markReady()
    }
    const onLoad = (src) => {
      pending.delete(src)
      markReady()
    }
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) {
        if (pending.has(LOGO_PATH)) setLogoMissing(true)
        if (pending.has(ARTWORK_PATH)) setArtworkMissing(true)
        pending.clear()
        setAssetsReady(true)
      }
    }, 2000)

    LOADING_ASSETS.forEach((src) => {
      const image = new Image()
      images.push(image)
      image.onload = () => onLoad(src)
      image.onerror = () => onFailure(src)
      image.src = src
    })

    return () => {
      cancelled = true
      window.clearTimeout(fallbackTimer)
      images.forEach((image) => {
        image.onload = null
        image.onerror = null
      })
    }
  }, [])

  useEffect(() => {
    if (!assetsReady) return undefined

    let cancelled = false
    let exitTimer
    const timeline = animate(progress, [0, 15, 35, 55, 80, 100], {
      duration: shouldReduceMotion ? 1.2 : 2.6,
      times: [0, 0.16, 0.36, 0.61, 0.85, 1],
      ease: 'linear',
    })

    timeline.then(() => {
      if (!cancelled) {
        exitTimer = window.setTimeout(onComplete, shouldReduceMotion ? 100 : 200)
      }
    })

    return () => {
      cancelled = true
      timeline.stop()
      window.clearTimeout(exitTimer)
    }
  }, [assetsReady, onComplete, progress, shouldReduceMotion])

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: shouldReduceMotion ? 0.1 : 0.2, ease: 'easeInOut' } }}
      aria-label={copy.loading.ariaLabel}
    >
      <IllustratedLoadingScene
        progress={progress}
        artworkMissing={artworkMissing}
        reduceMotion={shouldReduceMotion}
      />

      <div className="loading-content">
        <div className="loading-logo-stage">
          <motion.div className="loading-logo-glow" style={{ opacity: logoHaloOpacity }} />
          <motion.div
            className="loading-logo-wrap"
            style={{ opacity: logoOpacity, scale: logoScale }}
          >
            {!logoMissing ? (
              <img
                className="loading-logo"
                src={LOGO_PATH}
                alt={t('Leela Flowers and Fruits Cayambe')}
                width={siteConfig.imageDimensions[LOGO_PATH].width}
                height={siteConfig.imageDimensions[LOGO_PATH].height}
                onError={() => setLogoMissing(true)}
              />
            ) : (
              <div className="loading-logo-fallback" aria-label={t('Leela')}>
                L
              </div>
            )}
          </motion.div>
        </div>

        <motion.div className="loading-brand-copy" style={{ opacity: brandOpacity, y: brandY }}>
          <p className="loading-brand-heading" lang="en">LEELA</p>
          <p className="loading-business-name">{t('FLOWERS AND FRUITS CAYAMBE')}</p>
          <p className="loading-tagline">{copy.hero.subtitle}</p>
        </motion.div>

        <svg className="loading-ornament" viewBox="0 0 180 22" aria-hidden="true">
          <path d="M2 11 H65 Q76 11 82 7 M178 11 H115 Q104 11 98 7" fill="none" />
          <path d="M72 11 L77 8 L82 11 L77 14 Z M108 11 L103 8 L98 11 L103 14 Z" />
          <g fill="var(--emerald)">
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(45 90 11)" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(90 90 11)" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(135 90 11)" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(180 90 11)" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(225 90 11)" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(270 90 11)" />
            <path d="M90 1 C94 5 94 8 90 10 C86 8 86 5 90 1 Z" transform="rotate(315 90 11)" />
          </g>
          <circle cx="90" cy="11" r="2" fill="var(--gold)" />
        </svg>

        <div className="loading-progress">
          <p className="loading-progress-label" aria-live="polite">
            {percent >= 100 ? copy.loading.ready : copy.loading.preparing}
          </p>
          <div className="loading-progress-row">
            <div
              className="loading-progress-track"
              role="progressbar"
              aria-label={copy.loading.progressLabel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
            >
              <motion.span className="loading-progress-fill" style={{ scaleX: barScale }} />
            </div>
            <span className="loading-percent" aria-hidden="true">{percent}%</span>
          </div>
        </div>
      </div>

      <button className="loading-skip" type="button" onClick={onComplete}>
        {copy.loading.skip}
      </button>
    </motion.div>
  )
}

export default LoadingScreen
