import { Link, useLocation } from 'react-router'
import { useState } from 'react'
import ConciergeSection from '../components/ConciergeSection'
import { getLocaleRoute, getLocalizedPath } from '../i18n/localeRouting'
import useLanguage from '../i18n/useLanguage'
import { createPageMeta } from '../seo/seoMetadata'
import PageLayout from './PageLayout'
import './Pages.css'

export function meta() {
  return createPageMeta('/contact')
}

function Contact() {
  const { pathname } = useLocation()
  const { language } = getLocaleRoute(pathname)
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
        <nav className="contact-page-related" aria-label={content.relatedLinksLabel}>
          <h2>{content.relatedLinksTitle}</h2>
          <ul>
            {content.relatedLinks.map(link => (
              <li key={link.href}><Link to={getLocalizedPath(link.href, language)}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </PageLayout>
  )
}

export default Contact
