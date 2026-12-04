import { motion, useTransform } from 'framer-motion'

const ARTWORK_PATH = '/images/loading-pencil-background.webp'

function SceneArtwork({
  sceneReveal,
  sceneScale,
  sceneY,
  revealCenterX,
  revealRadius,
  middleRippleRadius,
  outerRippleRadius,
  innerRippleRadius,
  rippleOpacity,
  waterReveal,
  artworkMissing,
  className,
  preserveAspectRatio,
  idPrefix,
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 1365 768"
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={`${idPrefix}-soft-edge`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="5" result="waterNoise" />
          <feDisplacementMap in="SourceGraphic" in2="waterNoise" scale="18" xChannelSelector="R" yChannelSelector="G" result="rippledEdge" />
          <feGaussianBlur in="rippledEdge" stdDeviation="6" />
        </filter>
        <mask
          id={`${idPrefix}-reveal`}
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1365"
          height="768"
        >
          <rect width="1365" height="768" fill="black" />
          <motion.circle
            cx={revealCenterX}
            cy="384"
            r={revealRadius}
            fill="white"
            filter={`url(#${idPrefix}-soft-edge)`}
          />
        </mask>
      </defs>

      {!artworkMissing && (
        <>
          <motion.image
            href={ARTWORK_PATH}
            width="1365"
            height="768"
            preserveAspectRatio="none"
            mask={`url(#${idPrefix}-reveal)`}
            style={{
              opacity: sceneReveal,
              scale: sceneScale,
              y: sceneY,
              transformOrigin: '50% 50%',
            }}
          />
        </>
      )}
      {!artworkMissing && (
        <motion.g className="reveal-ripples" style={{ opacity: rippleOpacity }}>
          <motion.circle className="reveal-ripple reveal-ripple-inner" cx={revealCenterX} cy="384" r={innerRippleRadius} />
          <motion.circle className="reveal-ripple reveal-ripple-middle" cx={revealCenterX} cy="384" r={middleRippleRadius} />
          <motion.circle className="reveal-ripple reveal-ripple-outer" cx={revealCenterX} cy="384" r={outerRippleRadius} />
        </motion.g>
      )}
      {!artworkMissing && (
        <motion.g className="water-shimmer" style={{ opacity: waterReveal }}>
          <g className="water-shimmer-lines">
            <motion.path className="water-stroke" d="M510 474 Q540 469 570 474 T630 474 M670 488 Q700 484 730 488 T790 488" style={{ pathLength: waterReveal }} />
            <motion.path className="water-stroke water-stroke-gold" d="M815 501 Q850 496 885 501 T955 501 M950 514 Q990 510 1030 514 T1105 514" style={{ pathLength: waterReveal }} />
            <motion.path className="water-stroke" d="M1080 529 Q1115 525 1150 529 T1220 529 M750 544 Q785 540 820 544 T890 544" style={{ pathLength: waterReveal }} />
            <motion.path className="water-stroke water-stroke-gold" d="M625 563 Q665 559 705 563 T785 563 M930 570 Q970 566 1010 570 T1090 570" style={{ pathLength: waterReveal }} />
          </g>
          <g className="water-ripples">
            <ellipse className="water-ripple water-ripple-one" cx="1135" cy="505" rx="120" ry="3.5" />
            <ellipse className="water-ripple water-ripple-two" cx="1135" cy="516" rx="96" ry="2.5" />
          </g>
        </motion.g>
      )}
    </svg>
  )
}

function useSceneMotion(progress, reduceMotion, revealCenterX, maximumRadius) {
  const revealTimeline = reduceMotion ? [15, 35] : [15, 80]
  const sceneReveal = useTransform(progress, revealTimeline, [0, 1])
  const sceneScale = useTransform(progress, [15, 80], reduceMotion ? [1, 1] : [1.14, 1])
  const sceneY = useTransform(progress, [15, 80], reduceMotion ? [0, 0] : [24, 0])
  const revealRadius = useTransform(progress, revealTimeline, [0, maximumRadius])
  const innerRippleRadius = useTransform(revealRadius, radius => radius + 24)
  const middleRippleRadius = useTransform(revealRadius, radius => radius + 68)
  const outerRippleRadius = useTransform(revealRadius, radius => radius + 116)
  const rippleOpacity = useTransform(progress, [15, 22, 70, 80], [0, 0.68, 0.54, 0])
  const waterReveal = useTransform(progress, [35, 55], [0, 1])

  return {
    sceneReveal,
    sceneScale,
    sceneY,
    revealCenterX,
    revealRadius,
    middleRippleRadius,
    outerRippleRadius,
    innerRippleRadius,
    rippleOpacity,
    waterReveal,
  }
}

function IllustratedLoadingScene({ progress, artworkMissing, reduceMotion }) {
  const desktopMotion = useSceneMotion(progress, reduceMotion, 682.5, 820)
  const mobileMotion = useSceneMotion(progress, reduceMotion, 180, 1280)

  return (
    <>
      <SceneArtwork
        {...desktopMotion}
        artworkMissing={artworkMissing}
        className="loading-scene loading-scene-desktop"
        preserveAspectRatio="xMidYMid slice"
        idPrefix="desktop-pencil"
      />
      <SceneArtwork
        {...mobileMotion}
        artworkMissing={artworkMissing}
        className="loading-scene loading-scene-mobile"
        preserveAspectRatio="xMinYMid slice"
        idPrefix="mobile-pencil"
      />
    </>
  )
}

export default IllustratedLoadingScene
