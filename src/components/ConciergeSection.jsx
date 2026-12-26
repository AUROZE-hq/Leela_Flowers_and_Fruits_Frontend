import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import useLanguage from '../i18n/useLanguage'
import { trackEvent } from '../services/analytics'
import { submitEnquiry } from '../services/enquiryService'
import Ltr from './Ltr'
import './ConciergeSection.css'

const emptyValues = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

function validate(values, copy) {
  const errors = {}
  const phoneDigits = values.phone.replace(/\D/g, '')
  const phoneHasValidCharacters = /^\+?[\d\s().-]+$/.test(values.phone.trim())

  if (!values.fullName.trim()) errors.fullName = copy.contact.errors.name
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = copy.contact.errors.email
  if (!phoneHasValidCharacters || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = copy.contact.errors.phone
  }
  if (!values.service) errors.service = copy.contact.errors.service
  if (values.message.trim().length < 20) errors.message = copy.contact.errors.message

  return errors
}

function ConciergeSection({ selectedService, onServiceChange, highlightService, sectionRef }) {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)
  const contact = copy.contact

  function updateField(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
    setStatus(null)

    if (name === 'service') onServiceChange(value)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = validate({
      ...values,
      service: selectedService || values.service,
    }, copy)
    setErrors(nextErrors)
    setStatus(null)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = Object.keys(nextErrors)[0]
      document.getElementById(`enquiry-${firstInvalidField}`)?.focus()
      return
    }

    trackEvent('enquiry_form_attempt', { service: selectedService || values.service })
    setIsSubmitting(true)

    try {
      const result = await submitEnquiry({
        name: values.fullName.trim(),
        email: values.email.trim(),
        whatsapp: values.phone.trim(),
        service: selectedService || values.service,
        message: values.message.trim(),
      })

      if (result.status === 'unconfigured') {
        setStatus({ kind: 'demo', message: contact.demo })
        return
      }

      setValues(emptyValues)
      onServiceChange('')
      trackEvent('enquiry_form_success')
      setStatus({ kind: 'success', message: contact.success })
    } catch {
      setStatus({ kind: 'error', message: contact.failure })
    } finally {
      setIsSubmitting(false)
    }
  }

  const serviceOptions = [
    { value: siteConfig.serviceValues.homeDecoration, label: contact.serviceOptions.homeDecoration },
    { value: siteConfig.serviceValues.wholesale, label: contact.serviceOptions.wholesale },
    { value: siteConfig.serviceValues.hotelsEvents, label: contact.serviceOptions.hotelsEvents },
    { value: siteConfig.serviceValues.freshFruit, label: contact.serviceOptions.freshFruit },
  ]

  const contactItems = [
    { Icon: MapPin, label: contact.location, value: copy.footer.locationValue },
    { Icon: MessageCircle, label: contact.whatsapp, value: siteConfig.whatsappNumber || contact.pending, href: siteConfig.whatsappUrl, eventName: 'whatsapp_click' },
    { Icon: Mail, label: contact.email, value: siteConfig.emailAddress || contact.pending, href: siteConfig.emailAddress ? `mailto:${siteConfig.emailAddress}` : '', eventName: 'email_click' },
  ]

  return (
    <section
      className="concierge-section"
      id="enquiries"
      aria-labelledby="concierge-title"
      ref={sectionRef}
    >
      {/* Slides without fading: the card is large, and blending all of it on
          every frame made the scroll stutter as it came in. */}
      <motion.div
        className="concierge-grid"
        style={{ willChange: 'transform' }}
        initial={{ y: reduceMotion ? 0 : 24 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
      >
        <aside className="concierge-information">
          <p className="contact-eyebrow">{contact.eyebrow}</p>
          <h2 id="concierge-title">{contact.title}</h2>
          <p className="concierge-description">{contact.description}</p>

          <div className="contact-details">
            {contactItems.map(({ Icon, label, value, href, eventName }) => {
              const content = (
                <>
                <span className="contact-icon"><Icon aria-hidden="true" /></span>
                <span>
                  <small>{label}</small>
                  {href ? <Ltr>{value}</Ltr> : value}
                </span>
                </>
              )

              return href ? (
                <a className="contact-detail" href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} onClick={() => trackEvent(eventName)}>
                  {content}
                </a>
              ) : (
                <div className="contact-detail" key={label}>{content}</div>
              )
            })}
          </div>
        </aside>

        <div className="enquiry-form-panel">
          <div className="form-heading">
            <h3>{contact.formTitle}</h3>
            <p>{siteConfig.enquiryApiEndpoint ? contact.formDescription : contact.formUnavailable}</p>
          </div>

          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="enquiry-fullName">{contact.name}</label>
              <input
                autoComplete="name"
                id="enquiry-fullName"
                name="fullName"
                value={values.fullName}
                onChange={updateField}
                placeholder={contact.namePlaceholder}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                required
              />
              {errors.fullName && <span className="field-error" id="error-fullName">{errors.fullName}</span>}
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="enquiry-email">{contact.emailAddress}</label>
                <input
                  autoComplete="email"
                  id="enquiry-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={updateField}
                  placeholder={contact.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  required
                />
                {errors.email && <span className="field-error" id="error-email">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-phone">{contact.phone}</label>
                <input
                  autoComplete="tel"
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={values.phone}
                  onChange={updateField}
                  placeholder={contact.phonePlaceholder}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  required
                />
                {errors.phone && <span className="field-error" id="error-phone">{errors.phone}</span>}
              </div>
            </div>

            <div className={highlightService ? 'form-field service-select-field is-highlighted' : 'form-field service-select-field'}>
              <label htmlFor="enquiry-service">{contact.service}</label>
              <select
                id="enquiry-service"
                name="service"
                value={selectedService || values.service}
                onChange={updateField}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'error-service' : undefined}
                required
              >
                <option value="">{contact.selectPlaceholder}</option>
                {serviceOptions.map(option => (
                  <option value={option.value} key={option.value}>{option.label}</option>
                ))}
              </select>
              {errors.service && <span className="field-error" id="error-service">{errors.service}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="enquiry-message">{contact.message}</label>
              <textarea
                id="enquiry-message"
                name="message"
                rows="4"
                value={values.message}
                onChange={updateField}
                placeholder={contact.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && <span className="field-error" id="error-message">{errors.message}</span>}
            </div>

            <button className="button-primary enquiry-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? contact.sending : contact.send}
            </button>

            {status && (
              <motion.p
                className={`form-status form-status-${status.kind}`}
                role={status.kind === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                {status.message}
              </motion.p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  )
}

export default ConciergeSection
