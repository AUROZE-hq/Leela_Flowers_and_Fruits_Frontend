import { useEffect, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import useLanguage from '../i18n/useLanguage'
import BouquetScene from './loading/BouquetScene'
import './LoadingScreen.css'

const LOGO_PATH = '/images/leela-logo.jpeg'
const BOUQUET_PATH = '/loading/bouquet.webp'
const LOADING_ASSETS = [LOGO_PATH, BOUQUET_PATH]

// The whole screen aims to last five and a half seconds, including its closing fade.
const SCREEN_SECONDS = 5.5
const CLOSING_SECONDS = 0.45
const LONGEST_ANIMATION = 5.05
const SHORTEST_ANIMATION = 3

function LoadingScreen({ onComplete }) {
  const { copy, t } = useLanguage()
  const [assets, setAssets] = useState(null)
  const [percent, setPercent] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const progress = useMotionValue(0)
  const barScale = useTransform(progress, [0, 100], [0, 1])

  useMotionValueEvent(progress, 'change', (value) => {
    setPercent(Math.round(value))
  })

  useEffect(() => {
    let cancelled = false
    const loaded = {}
    const finish = () => {
      if (!cancelled) setAssets({ ...loaded })
    }
    const requests = LOADING_ASSETS.map(async (src) => {
      const image = new Image()
      image.src = src
      try {
        await image.decode()
        loaded[src] = image
      } catch {
        console.error(`Unable to load loading-screen asset: ${src}`)
      }
    })
    const fallbackTimer = window.setTimeout(finish, 4000)
    Promise.all(requests).then(() => {
      window.clearTimeout(fallbackTimer)
      finish()
    })

    return () => {
      cancelled = true
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    if (!assets) return undefined

    let cancelled = false
    let exitTimer
    // Time already spent opening the page counts towards that total.
    const remaining = SCREEN_SECONDS - CLOSING_SECONDS - performance.now() / 1000
    const bouquetSeconds = Math.min(LONGEST_ANIMATION, Math.max(SHORTEST_ANIMATION, remaining))
    const timeline = animate(progress, [0, 100], {
      duration: shouldReduceMotion || !assets[BOUQUET_PATH] ? 1.2 : bouquetSeconds,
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
  }, [assets, onComplete, progress, shouldReduceMotion])

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: shouldReduceMotion ? 0.1 : 0.25, ease: 'easeInOut' } }}
      aria-label={copy.loading.ariaLabel}
    >
      <BouquetScene
        progress={progress}
        reduceMotion={Boolean(shouldReduceMotion)}
        sheet={assets?.[BOUQUET_PATH]}
        logo={assets?.[LOGO_PATH]}
      />

      <div className="loading-content">
        <p className="loading-brand-heading" lang="en">LEELA</p>
        <p className="loading-business-name">{t('FLOWERS AND FRUITS CAYAMBE')}</p>
        <p className="loading-tagline">{copy.hero.subtitle}</p>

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
