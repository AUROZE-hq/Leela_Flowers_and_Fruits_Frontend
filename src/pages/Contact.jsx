import {
  CalendarDays,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Send,
  Sprout,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { siteConfig } from '../config/siteConfig'
import { getLocaleRoute, getLocalizedPath } from '../i18n/localeRouting'
import { submitEnquiry } from '../services/enquiryService'
import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import Ltr from '../components/Ltr'
import PageLayout from './PageLayout'
import './ContactLuxury.css'

export function meta() {
  return createPageMeta('/contact')
}

const serviceOptions = [
  'Flower Bouquets',
  'Fresh Fruits',
  'Home Flower Decoration',
  'Wedding & Event Decoration',
  'Hotel & Corporate Decoration',
  'Wholesale Flowers',
  'Wholesale Fruits',
  'Other Enquiries',
]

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
  email: '',
  whatsapp: '',
  service: '',
  preferredDate: '',
  message: '',
}

function validate(values, t) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = t('Please enter your full name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = t('Enter a valid email address.')
  const digits = values.whatsapp.replace(/\D/g, '')
  if (!digits || digits.length < 7 || digits.length > 15) errors.whatsapp = t('Enter a valid WhatsApp number.')
  if (!values.service) errors.service = t('Please choose a service.')
  if (!values.message.trim()) errors.message = t('Please share a few details about your enquiry.')
  return errors
}

function Contact() {
  const reduceMotion = useReducedMotion()
  const { copy, t } = useLanguage()
  const { pathname } = useLocation()
  const { language } = getLocaleRoute(pathname)
  const formRef = useRef(null)
  const contactCardsRef = useRef(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const whatsappMessage = [
    t('Hello Leela, I would like to enquire about {item}.', { item: t(values.service || 'your services') }),
    '',
    `${t('Name')}: ${values.fullName}`,
    `${t('Email')}: ${values.email}`,
    `${t('WhatsApp')}: ${values.whatsapp}`,
    `${t('Preferred date')}: ${values.preferredDate || t('Not specified')}`,
    `${t('Message')}: ${values.message}`,
  ].join('\n')
  const whatsappFallback = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`

  useEffect(() => {
    const section = contactCardsRef.current
    if (!section) return undefined

    const syncContactCardGrid = () => {
      const emailLine = section.querySelector('.luxury-contact-card[href^="mailto:"] b')
      if (!emailLine) return

      if (window.matchMedia('(max-width: 640px)').matches) {
        section.classList.remove('luxury-contact-cards--compact')
        return
      }

      section.classList.remove('luxury-contact-cards--compact')
      const overflowsInFourUp = emailLine.scrollWidth > emailLine.clientWidth + 1
      if (overflowsInFourUp) {
        section.classList.add('luxury-contact-cards--compact')
      }
    }

    const scheduleSync = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(syncContactCardGrid)
      })
    }

    scheduleSync()
    const resizeObserver = new ResizeObserver(scheduleSync)
    resizeObserver.observe(section)
    window.addEventListener('resize', scheduleSync)
    const fontsReady = document.fonts?.ready
    if (fontsReady) fontsReady.then(scheduleSync)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', scheduleSync)
    }
  }, [])

  function updateField(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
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

    setIsSubmitting(true)
    setStatus(null)
    try {
      const result = await submitEnquiry({
        name: values.fullName.trim(),
        email: values.email.trim(),
        whatsapp: values.whatsapp.trim(),
        service: values.service,
        preferredDate: values.preferredDate,
        message: values.message.trim(),
      })
      if (result.status === 'unconfigured') {
        setStatus({
          kind: 'fallback',
          message: t('This website form is not connected to a submission backend yet. Continue securely through WhatsApp and your details will not be represented as submitted.'),
        })
      } else {
        setValues(emptyValues)
        setStatus({ kind: 'success', message: t('Thank you. Your enquiry has been sent.') })
      }
    } catch {
      setStatus({ kind: 'error', message: t('We could not submit your enquiry. Please try again or contact us directly on WhatsApp.') })
    } finally {
      setIsSubmitting(false)
    }
  }

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <PageLayout>
      <div className="luxury-contact">
        <section className="luxury-contact-hero">
          <motion.div
            className="luxury-contact-hero-copy"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <h1 className="sr-only">{copy.pages.contact.title}</h1>
            <p className="luxury-eyebrow">{t('Get in touch')}</p>
            <h2 className="luxury-contact-hero-title">{t('Let\'s Create Something Beautiful')}</h2>
            <p className="luxury-hero-description">
              {t('Whether you need elegant flowers for your home, fresh fruits for your business or beautiful arrangements for a special occasion, our team is here to help.')}
            </p>
            <div className="luxury-hero-actions">
              <button type="button" className="luxury-button luxury-button-primary" onClick={scrollToForm}>{t('Contact Our Team')}</button>
              <a className="luxury-button luxury-button-outline" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> {t('WhatsApp Us')}
              </a>
            </div>
          </motion.div>
          <motion.div
            className="luxury-contact-hero-image"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/Flower Bouquets Qatar.png" alt={t('Premium pink and white floral bouquet')} width="1200" height="1500" fetchPriority="high" />
          </motion.div>
        </section>

        <section ref={contactCardsRef} className="luxury-contact-cards" aria-label={t('Contact options')}>
          {[
            { Icon: MessageCircle, title: 'WhatsApp', text: 'Quick enquiries and instant assistance.', value: siteConfig.whatsappNumber, href: siteConfig.whatsappUrl, external: true },
            { Icon: Phone, title: 'Phone', text: 'Our second contact line in Doha.', value: siteConfig.secondaryPhoneNumber, href: siteConfig.secondaryPhoneNumber ? `tel:+${siteConfig.secondaryPhoneNumber.replace(/\D/g, '')}` : '', external: false },
            { Icon: Mail, title: 'Email', text: 'Business and wholesale enquiries.', value: siteConfig.emailAddress, href: `mailto:${siteConfig.emailAddress}` },
            { Icon: MapPin, title: 'Location', text: 'Doha, Qatar', value: 'View on Map', translated: true, href: 'https://www.google.com/maps/search/?api=1&query=Doha%2C%20Qatar', external: true },
          ].filter(card => card.value).map(({ Icon, title, text, value, translated, href, external }, index) => (
            <motion.a
              className="luxury-contact-card"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              key={title}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.08 }}
            >
              <span className="luxury-contact-card-icon"><Icon aria-hidden="true" /></span>
              <span>
                <strong>{t(title)}</strong>
                <small>{t(text)}</small>
                <b>{translated ? t(value) : <Ltr>{value}</Ltr>}</b>
              </span>
            </motion.a>
          ))}
        </section>

        <motion.section
          className="luxury-concierge"
          ref={formRef}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
        >
          <aside className="luxury-concierge-panel">
            <div className="luxury-botanical luxury-botanical-left" aria-hidden="true"><Sprout /></div>
            <p className="luxury-eyebrow">{t('Your personal')}</p>
            <h2>{t('Floral Concierge')}</h2>
            <div className="luxury-gold-divider" />
            <p>{t('Looking for elegant floral arrangements for your home, hotel, event or business? Our team is ready to assist you.')}</p>
            <dl>
              <div><MapPin aria-hidden="true" /><dt>{t('Location')}</dt><dd>{t('Doha, Qatar')}</dd></div>
              <div><MessageCircle aria-hidden="true" /><dt>{t('WhatsApp')}</dt><dd><Ltr>{siteConfig.whatsappNumber}</Ltr></dd></div>
              {siteConfig.secondaryPhoneNumber && (
                <div>
                  <Phone aria-hidden="true" />
                  <dt>{t('Phone')}</dt>
                  <dd>
                    <a href={`tel:+${siteConfig.secondaryPhoneNumber.replace(/\D/g, '')}`}><Ltr>{siteConfig.secondaryPhoneNumber}</Ltr></a>
                  </dd>
                </div>
              )}
              <div><Mail aria-hidden="true" /><dt>{t('Email')}</dt><dd><Ltr>{siteConfig.emailAddress}</Ltr></dd></div>
            </dl>
            <div className="luxury-botanical luxury-botanical-right" aria-hidden="true"><Sprout /></div>
          </aside>

          <div className="luxury-enquiry-panel">
            <h2>{t('Tell Us What You Need')}</h2>
            <h3 className="luxury-enquiry-kicker">{t('Personal enquiry')}</h3>
            <p>{t('Share a few details about your requirement and our team will get back to you soon.')}</p>
            <form className="luxury-enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="luxury-form-field luxury-form-full">
                <label htmlFor="luxury-fullName">{t('Full Name')} <span>*</span></label>
                <input id="luxury-fullName" name="fullName" autoComplete="name" value={values.fullName} onChange={updateField} required aria-invalid={Boolean(errors.fullName)} />
                {errors.fullName && <small className="luxury-field-error">{errors.fullName}</small>}
              </div>
              <div className="luxury-form-field">
                <label htmlFor="luxury-email">{t('Email Address')} <span>*</span></label>
                <input id="luxury-email" name="email" type="email" autoComplete="email" value={values.email} onChange={updateField} required aria-invalid={Boolean(errors.email)} />
                {errors.email && <small className="luxury-field-error">{errors.email}</small>}
              </div>
              <div className="luxury-form-field">
                <label htmlFor="luxury-whatsapp">{t('WhatsApp Number')} <span>*</span></label>
                <input id="luxury-whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={values.whatsapp} onChange={updateField} required aria-invalid={Boolean(errors.whatsapp)} />
                {errors.whatsapp && <small className="luxury-field-error">{errors.whatsapp}</small>}
              </div>
              <div className="luxury-form-field">
                <label htmlFor="luxury-service">{t('Service Selection')} <span>*</span></label>
                <select id="luxury-service" name="service" value={values.service} onChange={updateField} required aria-invalid={Boolean(errors.service)}>
                  <option value="">{t('Choose a service')}</option>
                  {serviceOptions.map(option => <option value={option} key={option}>{t(option)}</option>)}
                </select>
                {errors.service && <small className="luxury-field-error">{errors.service}</small>}
              </div>
              <div className="luxury-form-field">
                <label htmlFor="luxury-preferredDate">{t('Preferred Date')}</label>
                <div className="luxury-date-field">
                  <input id="luxury-preferredDate" name="preferredDate" type="date" value={values.preferredDate} onChange={updateField} />
                  <CalendarDays aria-hidden="true" />
                </div>
              </div>
              <div className="luxury-form-field luxury-form-full">
                <label htmlFor="luxury-message">{t('Message')} <span>*</span></label>
                <textarea id="luxury-message" name="message" rows="5" value={values.message} onChange={updateField} required aria-invalid={Boolean(errors.message)} />
                {errors.message && <small className="luxury-field-error">{errors.message}</small>}
              </div>
              <button className="luxury-submit luxury-form-full" type="submit" disabled={isSubmitting}>
                {t(isSubmitting ? 'Preparing enquiry…' : 'Send Enquiry')} <Send aria-hidden="true" />
              </button>
              {status && (
                <div className={`luxury-form-status luxury-form-status-${status.kind} luxury-form-full`} role={status.kind === 'error' ? 'alert' : 'status'}>
                  {status.message}
                  {status.kind === 'fallback' && <a href={whatsappFallback} target="_blank" rel="noreferrer">{t('Continue in WhatsApp')} <MessageCircle aria-hidden="true" /></a>}
                </div>
              )}
            </form>
          </div>
        </motion.section>

        <section className="luxury-faq">
          <div className="luxury-faq-intro">
            <p className="luxury-eyebrow">{t('FAQ')}</p>
            <h2>{t('Frequently Asked Questions')}</h2>
            <p>{t('Find quick answers to common enquiries about our flowers, fruits and decoration services in Qatar.')}</p>
            <Sprout className="luxury-faq-plant" aria-hidden="true" />
          </div>
          <div className="luxury-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div className={`luxury-faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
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
                        transition={{ duration: reduceMotion ? 0 : 0.32 }}
                      >
                        <p>{t(faq.answer)}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </section>

        <motion.section
          className="luxury-final-banner"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
        >
          <img className="luxury-banner-floral" src="/about/Dew-Kissed Red Rose Bouquet.png" alt="" width="800" height="1000" loading="lazy" />
          <img className="luxury-banner-fruit" src="/Luxurious Fruit and Rose Still Life.png" alt="" width="1600" height="900" loading="lazy" />
          <div>
            <h2>{t('Every Beautiful Arrangement Starts With a Conversation.')}</h2>
            <p>{t('Let\'s discuss your floral, fruit and decoration requirements.')}</p>
            <button type="button" onClick={scrollToForm}>{t('Contact Our Team')}</button>
          </div>
        </motion.section>

        <nav className="luxury-contact-related" aria-label={copy.pages.contact.relatedLinksLabel}>
          {copy.pages.contact.relatedLinks.map(link => (
            <Link to={getLocalizedPath(link.href, language)} key={link.href}>{link.label}</Link>
          ))}
        </nav>
      </div>
    </PageLayout>
  )
}

export default Contact
