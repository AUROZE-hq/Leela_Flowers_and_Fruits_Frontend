import { useEffect, useRef, useState } from 'react'
import AnalyticsConsent from '../components/AnalyticsConsent'
import ConciergeSection from '../components/ConciergeSection'
import BookSection from '../components/book/BookSection'
import Footer from '../components/Footer'
import Header from '../components/Header'
import ServicesSection from '../components/ServicesSection'
import VideoSection from '../components/VideoSection'
import CarouselCardStack from '../components/CarouselCardStack'
import { createPageMeta } from '../seo/seoMetadata'

export function meta() {
  return createPageMeta('/')
}

function Home() {
  const enquiryRef = useRef(null)
  const highlightTimeout = useRef(null)
  const [selectedService, setSelectedService] = useState('')
  const [highlightService, setHighlightService] = useState(false)

  useEffect(() => () => window.clearTimeout(highlightTimeout.current), [])

  function handleEnquire(service) {
    setSelectedService(service)
    setHighlightService(true)

    if (highlightTimeout.current) window.clearTimeout(highlightTimeout.current)
    highlightTimeout.current = window.setTimeout(() => setHighlightService(false), 2400)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    enquiryRef.current?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="site-shell">
      <Header />
      <AnalyticsConsent />
      <main>
        <VideoSection />
        <CarouselCardStack />
        <BookSection />
        <ServicesSection onEnquire={handleEnquire} />
        <ConciergeSection
          sectionRef={enquiryRef}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          highlightService={highlightService}
        />
      </main>
      <Footer />
    </div>
  )
}

export default Home
