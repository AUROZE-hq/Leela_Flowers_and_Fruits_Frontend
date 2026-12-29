import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Cherry,
  CircleCheck,
  ConciergeBell,
  Flower2,
  Gem,
  Handshake,
  House,
  Leaf,
  Minus,
  Package,
  Phone,
  Plus,
  Send,
  Truck,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Ltr from '../components/Ltr'
import { siteConfig } from '../config/siteConfig'
import { getLocalizedPath } from '../i18n/localeRouting'
import useLanguage from '../i18n/useLanguage'
import { createPageMeta } from '../seo/seoMetadata'
import { submitEnquiry } from '../services/enquiryService'
import { createContactText } from './contactArabic'
import './ContactLuxury.css'

export function meta() {
  return createPageMeta('/contact')
}

// Script and italic lettering for the accent words. Loaded on this page only.
export function links() {
  return [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@1,500;1,600&display=swap' }]
}

const heroPoints = [
  { Icon: Truck, text: 'Flower Delivery in Doha' },
  { Icon: BadgeCheck, text: 'Fresh & Premium Quality' },
  { Icon: Building2, text: 'For Homes, Hotels & Businesses' },
]

const services = [
  { Icon: Flower2, text: 'Flower Bouquets', href: '/flower-bouquets-qatar', tone: 'rose' },
  { Icon: Cherry, text: 'Fresh Fruits', href: '/fresh-fruits-qatar', tone: 'fruit' },
  { Icon: House, text: 'Home Flower Decoration', href: '/home-flower-decoration' },
  { Icon: Building2, text: 'Hotel & Corporate Decoration', href: '/hotel-corporate-flower-decoration' },
  { Icon: Package, text: 'Wholesale Flowers & Fruits', href: '/wholesale-flowers-qatar' },
  { Icon: RingsIcon, text: 'Wedding & Event Decoration', href: '/wedding-event-flower-decoration' },
]

const needs = ['Custom Bouquets & Arrangements', 'For Homes, Hotels, Companies & Events', 'Flexible Packages']

const strengths = [
  { Icon: Gem, title: 'Premium Selection', text: 'Handpicked fresh flowers & fruits' },
  { Icon: Truck, title: 'Delivery Enquiries', text: 'Doha and nearby areas' },
  { Icon: Handshake, title: 'B2B & B2C Services', text: 'For individuals and businesses' },
  { Icon: Leaf, title: 'Flexible Options', text: 'Packages for every need' },
]

const serviceOptions = ['Bouquet', 'Fresh Fruits', 'Decoration', 'Wholesale', 'Event']

// Without a form endpoint, enquiries are handed over to WhatsApp.
const sendsThroughWhatsapp = !siteConfig.enquiryApiEndpoint

const faqs = [
  {
    question: 'Do you offer flower delivery in Doha?',
    answer: 'Flower delivery enquiries in Doha can be discussed directly with our team. Please contact us to confirm current availability, location coverage, timing and terms.',
  },
  {
    question: 'Can I request custom bouquets?',
    answer: 'Yes, you can discuss bouquet style, preferred flowers and occasion requirements with the Leela team to understand available custom options.',
  },
  {
    question: 'Do you supply flowers to hotels and companies?',
    answer: 'Leela publishes hotel, corporate and business flower supply enquiries. Contact us with your requirements and we can discuss the available scope directly.',
  },
  {
    question: 'Can I arrange weekly floral decorations?',
    answer: 'Weekly floral decoration requirements can be discussed with the team. Contact us with your location, schedule and preferred style for a direct conversation.',
  },
  {
    question: 'Do you provide fresh fruit wholesale services?',
    answer: 'Fresh-fruit wholesale enquiries are available through Leela. Selection, quantities, pricing and fulfilment details should be confirmed directly with the team.',
  },
]

const emptyValues = {
  fullName: '',
  whatsapp: '',
  email: '',
  preferredDate: '',
  services: [],
}

function validate(values, t) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = t('Please enter your full name.')
  const digits = values.whatsapp.replace(/\D/g, '')
  if (digits.length < 7 || digits.length > 15) errors.whatsapp = t('Enter a valid WhatsApp number.')
  const email = values.email.trim()
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = t('Enter a valid email address.')
  return errors
}

/** Today as YYYY-MM-DD in the visitor's own time zone. */
function today() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function RingsIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="8.5" cy="15" r="5.5" />
      <circle cx="15.5" cy="15" r="5.5" />
      <path d="m6.5 6.5 2 2.5 2-2.5L9.5 5h-2zM13.5 6.5l2 2.5 2-2.5-1-1.5h-2z" />
    </svg>
  )
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/** Sets the last words of a heading in the accent style. */
function AccentHeading({ text, words = 1 }) {
  const parts = text.split(' ')
  return <>{parts.slice(0, -words).join(' ')} <em>{parts.slice(-words).join(' ')}</em></>
}

function Contact() {
  const reduceMotion = useReducedMotion()
  const { copy, language, t: translate } = useLanguage()
  const t = createContactText(language, translate)
  const formRef = useRef(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const chosenServices = values.services.map(service => t(service)).join(language === 'ar' ? '، ' : ', ')
  const whatsappMessage = [
    t('Hello Leela, I would like to enquire about {item}.', { item: chosenServices || t('your services') }),
    '',
    `${t('Name')}: ${values.fullName.trim()}`,
    `${t('WhatsApp')}: ${values.whatsapp.trim()}`,
    ...(values.email.trim() ? [`${t('Email')}: ${values.email.trim()}`] : []),
    `${t('Preferred date')}: ${values.preferredDate || t('Not specified')}`,
  ].join('\n')
  const whatsappFallback = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`

  function updateField(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
    setStatus(null)
  }

  function toggleService(event) {
    const { value, checked } = event.target
    setValues(current => ({
      ...current,
      services: serviceOptions.filter(option => (option === value ? checked : current.services.includes(option))),
    }))
    setStatus(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return
    const nextErrors = validate(values, t)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      document.getElementById(`luxury-${Object.keys(nextErrors)[0]}`)?.focus()
      return
    }

    if (sendsThroughWhatsapp) {
      window.open(whatsappFallback, '_blank', 'noopener,noreferrer')
      setStatus({
        kind: 'fallback',
        message: t('Your enquiry is ready in WhatsApp. Press send there to reach our team. If WhatsApp did not open, use this link.'),
      })
      return
    }

    setIsSubmitting(true)
    setStatus(null)
    try {
      await submitEnquiry({
        name: values.fullName.trim(),
        email: values.email.trim(),
        whatsapp: values.whatsapp.trim(),
        service: values.services.join(', '),
        preferredDate: values.preferredDate,
        message: '',
      })
      setValues(emptyValues)
      setStatus({ kind: 'success', message: t('Thank you. Your enquiry has been sent.') })
    } catch {
      setStatus({ kind: 'error', message: t('We could not submit your enquiry. Please try again or contact us directly on WhatsApp.') })
    } finally {
      setIsSubmitting(false)
    }
  }

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  function fieldProps(name) {
    return {
      id: `luxury-${name}`,
      name,
      value: values[name],
      onChange: updateField,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `luxury-${name}-error` : undefined,
    }
  }

  function fieldError(name) {
    return errors[name] && <small className="lc-error" id={`luxury-${name}-error`}>{errors[name]}</small>
  }

  return (
    <div className="site-shell lc-shell">
      <Header />
      <main className="page-main">
        <section className="lc-hero">
          <img className="lc-hero-photo" src="/contact/hero.webp" alt={t('Bouquet of red, pink and white roses with a view of the Doha skyline')} width="1536" height="1024" fetchPriority="high" />
          <div className="lc-wrap">
            <motion.div
              className="lc-hero-copy"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7 }}
            >
              <h1 className="lc-overline">{copy.pages.contact.title}</h1>
              <h2 className="lc-hero-title"><AccentHeading text={t('Let\'s Create Something Beautiful')} /></h2>
              <p>{t('Premium flowers, fresh fruits, and elegant decorations for your home, hotel, business, or special occasion in Doha and across Qatar.')}</p>
              <div className="lc-actions">
                <a className="lc-button lc-button-green" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><WhatsappIcon />{t('WhatsApp Us')}</a>
                <button type="button" className="lc-button lc-button-gold" onClick={scrollToForm}>{t('Start an Enquiry')}<ArrowRight aria-hidden="true" /></button>
              </div>
              <ul className="lc-hero-points">
                {heroPoints.map(({ Icon, text }) => <li key={text}><Icon aria-hidden="true" />{t(text)}</li>)}
              </ul>
            </motion.div>
          </div>
          <svg className="lc-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path className="lc-wave-fill" d="M0 80C120 74 150 34 300 30H1140C1290 30 1330 6 1440 2V91H0Z" />
            <path className="lc-wave-line" d="M0 80C120 74 150 34 300 30H1140C1290 30 1330 6 1440 2" />
          </svg>
        </section>

        <nav className="lc-wrap lc-services" aria-label={copy.pages.contact.relatedLinksLabel}>
          {services.map(({ Icon, text, href, tone }) => (
            <Link to={getLocalizedPath(href, language)} className={tone ? `lc-tone-${tone}` : undefined} key={href}>
              <Icon aria-hidden="true" /><span>{t(text)}</span>
            </Link>
          ))}
        </nav>

        <section className="lc-needs">
          <img className="lc-sprig lc-sprig-start" src="/contact/sprig.svg" alt="" width="220" height="330" loading="lazy" />
          <img className="lc-sprig lc-sprig-end" src="/contact/sprig.svg" alt="" width="220" height="330" loading="lazy" />
          <div className="lc-wrap lc-needs-grid">
            <div className="lc-needs-copy">
              <h2><AccentHeading text={t('Tell Us What You Need')} words={language === 'ar' ? 1 : 2} /></h2>
              <p>{t('Share a few details about your requirement and our team will get back to you soon.')}</p>
              <ul>{needs.map(text => <li key={text}><CircleCheck aria-hidden="true" />{t(text)}</li>)}</ul>
              <button type="button" className="lc-button lc-button-green" onClick={scrollToForm}>{t('Get a Quick Quote')}<ArrowRight aria-hidden="true" /></button>
            </div>
            <img className="lc-needs-photo" src="/contact/shop-flowers.webp" alt={t('Fresh flowers in glass vases on a florist counter')} width="721" height="798" loading="lazy" />
            <aside className="lc-concierge">
              <h2><ConciergeBell aria-hidden="true" />{t('Floral Concierge')}</h2>
              <p>{t('Looking for elegant floral arrangements for your home, hotel, event or business? Our team is ready to assist you.')}</p>
              {siteConfig.secondaryPhoneNumber && (
                <a className="lc-button lc-button-gold" href={`tel:+${siteConfig.secondaryPhoneNumber.replace(/\D/g, '')}`}>
                  <Phone aria-hidden="true" /><span>{t('Call Us:')} <Ltr>{siteConfig.secondaryPhoneNumber}</Ltr></span>
                </a>
              )}
            </aside>
          </div>
        </section>

        <section className="lc-strengths">
          <ul className="lc-wrap">
            {strengths.map(({ Icon, title, text }) => (
              <li key={title}><Icon aria-hidden="true" /><div><h3>{t(title)}</h3><span>{t(text)}</span></div></li>
            ))}
          </ul>
        </section>

        <section className="lc-enquiry" ref={formRef}>
          <form className="lc-form" onSubmit={handleSubmit} noValidate>
            <h2>{t('Request an Enquiry')}</h2>
            <p>{t('Let us know your requirements and we\'ll get in touch shortly.')}</p>
            <div className="lc-fields">
              <div className="lc-field">
                <label htmlFor="luxury-fullName">{t('Full Name')} <span>*</span></label>
                <input {...fieldProps('fullName')} autoComplete="name" placeholder={t('Your name')} required />
                {fieldError('fullName')}
              </div>
              <div className="lc-field">
                <label htmlFor="luxury-whatsapp">{t('WhatsApp Number')} <span>*</span></label>
                <input {...fieldProps('whatsapp')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+974 0000 0000" required />
                {fieldError('whatsapp')}
              </div>
              <div className="lc-field">
                <label htmlFor="luxury-email">{t('Email Address')}</label>
                <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@example.com" />
                {fieldError('email')}
              </div>
              <div className="lc-field">
                <label htmlFor="luxury-preferredDate">{t('Preferred Date')}</label>
                <input {...fieldProps('preferredDate')} type="date" onFocus={event => { event.target.min = today() }} />
              </div>
            </div>
            <fieldset>
              <legend>{t('What do you need?')} <small>{t('(Select all that apply)')}</small></legend>
              <div className="lc-options">
                {serviceOptions.map(option => (
                  <label key={option}>
                    <input type="checkbox" name="services" value={option} checked={values.services.includes(option)} onChange={toggleService} />
                    {t(option)}
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="lc-button lc-button-green lc-submit" type="submit" disabled={isSubmitting}>
              <Send aria-hidden="true" />{t(isSubmitting ? 'Preparing enquiry…' : 'Send Enquiry')}
            </button>
            {sendsThroughWhatsapp && !status && <p className="lc-submit-note">{t('Opens in WhatsApp, ready for you to send.')}</p>}
            {status && (
              <div className={`lc-status lc-status-${status.kind}`} role={status.kind === 'error' ? 'alert' : 'status'}>
                {status.message}
                {status.kind !== 'success' && <> <a href={whatsappFallback} target="_blank" rel="noreferrer">{t('Continue in WhatsApp')}</a></>}
              </div>
            )}
          </form>
          <img src="/contact/fruit-and-roses.webp" alt={t('Fruit basket and a bouquet of pink and white roses on a marble table')} width="1222" height="845" loading="lazy" />
        </section>

        <section className="lc-faq">
          <img className="lc-sprig lc-sprig-start" src="/contact/sprig.svg" alt="" width="220" height="330" loading="lazy" />
          <div className="lc-wrap lc-faq-grid">
            <div>
              <h2>{t('Frequently Asked Questions')}</h2>
              <p>{t('Find quick answers to common enquiries about our flowers, fruits and decoration services in Qatar.')}</p>
            </div>
            <div className="lc-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div className="lc-faq-item" key={faq.question}>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                      <span>{t(faq.question)}</span>
                      {isOpen ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.28 }}
                        >
                          <p>{t(faq.answer)}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="lc-closing">
          <img src="/contact/closing.webp" alt="" width="1672" height="941" loading="lazy" />
          <div>
            <p className="lc-overline">{t('Leela Flowers and Fruits Cayambe')}</p>
            <h2><AccentHeading text={t('Every Beautiful Arrangement Starts With a Conversation.')} /></h2>
            <p>{t('Let\'s discuss your floral, fruit and decoration requirements.')}</p>
            <button type="button" className="lc-button lc-button-gold" onClick={scrollToForm}>{t('Contact Our Team')}<ArrowRight aria-hidden="true" /></button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Contact
