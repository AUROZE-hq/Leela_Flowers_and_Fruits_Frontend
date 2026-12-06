import { useState } from 'react'
import ConciergeSection from '../components/ConciergeSection'
import useLanguage from '../i18n/useLanguage'
import { createPageMeta } from '../seo/seoMetadata'
import PageLayout from './PageLayout'
import './Pages.css'

 export function meta() {
  return createPageMeta('/contact')
}

function Contact() {
  const { copy } = useLanguage()
  const [selectedService, setSelectedService] = useState('')
  const content = copy.pages.contact

  return (
    <PageLayout>
      <div className="contact-page">
        <header className="contact-page-heading">
          <p className="content-page-eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
        </header>
        <ConciergeSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          highlightService={false}
          sectionRef={null}
        />
      </div>
    </PageLayout>
  )
}

export default Contact
