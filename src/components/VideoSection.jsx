import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import useLanguage from '../i18n/useLanguage'
import { trackEvent } from '../services/analytics'
import './VideoSection.css'

function VideoSection() {
  const posterDimensions = siteConfig.imageDimensions[siteConfig.posterPath]
  const videoRef = useRef(null)
  const pausedByScroll = useRef(false)
  const [videoAvailable, setVideoAvailable] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [playbackError, setPlaybackError] = useState(false)
  const { copy } = useLanguage()

  // Out of sight, the video rests, and leaves the whole machine to the scroll.
  // It only starts again by itself if it was playing when it left.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.paused) {
        pausedByScroll.current = true
        video.pause()
      } else if (entry.isIntersecting && pausedByScroll.current) {
        pausedByScroll.current = false
        video.play().catch(() => {})
      }
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [videoAvailable])

  function togglePlayback() {
    const video = videoRef.current

    if (!video) return

    if (video.paused) {
      trackEvent('video_play')
      video.play().then(() => setPlaybackError(false)).catch(() => {
        setIsPlaying(false)
        setPlaybackError(true)
      })
    } else {
      trackEvent('video_pause')
      video.pause()
    }
  }

  function toggleMute() {
    const video = videoRef.current

    if (!video) return

    video.muted = !video.muted
    trackEvent(video.muted ? 'video_mute' : 'video_unmute')
    setIsMuted(video.muted)
  }

  return (
    <section className="video-section" id="home" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="video-frame">
          {videoAvailable ? (
            <video
              ref={videoRef}
              className="promotional-video"
              width={posterDimensions.width}
              height={posterDimensions.height}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={siteConfig.posterPath}
              aria-describedby="hero-video-description"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoAvailable(false)}
              aria-label={copy.hero.introduction}
            >
              <source src={siteConfig.videoPath} type="video/mp4" />
            </video>
          ) : (
            <div className="video-fallback">
              <img
                src={siteConfig.posterPath}
                alt={copy.hero.posterAlt}
                width={posterDimensions.width}
                height={posterDimensions.height}
                fetchPriority="high"
              />
            </div>
          )}

          <div className="hero-video-shade" aria-hidden="true" />
          <div className="hero-corner-label">{copy.hero.eyebrow}</div>
          <div className="hero-video-copy">
            <p className="hero-location">{copy.hero.location}</p>
            <h1 className="sr-only" id="hero-title">{copy.hero.seoTitle}</h1>
            <p className="hero-display-title" aria-hidden="true">{copy.hero.title}</p>
            <span className="hero-gold-line" aria-hidden="true" />
            <p className="hero-subtitle">{copy.hero.subtitle}</p>
          </div>
          <p className="sr-only" id="hero-video-description">{copy.hero.videoDescription}</p>

          {videoAvailable && (
            <div className="hero-video-controls" role="group" aria-label={copy.hero.videoControls}>
              <button type="button" onClick={togglePlayback} aria-label={isPlaying ? copy.hero.pause : copy.hero.play} aria-pressed={isPlaying}>
                {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
              <button type="button" onClick={toggleMute} aria-label={isMuted ? copy.hero.unmute : copy.hero.mute} aria-pressed={!isMuted}>
                {isMuted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
              </button>
            </div>
          )}

          {playbackError && videoAvailable && <p className="video-playback-error" role="status">{copy.hero.playbackError}</p>}
        </div>
      </div>
    </section>
  )
}

export default VideoSection
