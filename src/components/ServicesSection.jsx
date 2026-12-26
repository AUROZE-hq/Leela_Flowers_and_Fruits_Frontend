import { ArrowUpRight, Check } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import useLanguage from '../i18n/useLanguage'
import { trackEvent } from '../services/analytics'
import './ServicesSection.css'

function ServicesSection({ onEnquire }) {
  const reduceMotion = useReducedMotion()
  const { copy } = useLanguage()
  const services = copy.services
  const serviceItems = [
    {
      key: 'home',
      index: '01 / 02',
      title: services.homeTitle,
      description: services.homeDescription,
      imageAlt: services.homeImageAlt,
      imagePath: siteConfig.homeDecorationImagePath,
      chips: services.homeChips,
      cta: services.homeCta,
      value: siteConfig.serviceValues.homeDecoration,
    },
    {
      key: 'wholesale',
      index: '02 / 02',
      title: services.wholesaleTitle,
      description: services.wholesaleDescription,
      imageAlt: services.wholesaleImageAlt,
      imagePath: siteConfig.wholesaleImagePath,
      chips: services.wholesaleChips,
      cta: services.wholesaleCta,
      value: siteConfig.serviceValues.wholesale,
    },
  ]

  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduceMotion ? 0 : 0.5 }}
      >
        <p className="section-eyebrow">{services.eyebrow}</p>
        <h2 id="services-title">{services.title}</h2>
        <p>{services.description}</p>
      </motion.div>

      <div className="services-container">
        {serviceItems.map((service, index) => (
          <motion.article
            className={`service-panel${service.key === 'wholesale' ? ' service-panel-reversed' : ''}`}
            key={service.key}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
          >
            <div className="service-panel-content">
              <div className={`service-visual service-visual-${service.key}`}>
                <img
                  src={service.imagePath}
                  alt={service.imageAlt}
                  width={siteConfig.imageDimensions[service.imagePath].width}
                  height={siteConfig.imageDimensions[service.imagePath].height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="service-visual-caption">{copy.footer.locationValue}</span>
              </div>

              <div className="service-copy">
                <p className="service-index">{service.index}</p>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-chips">
                  {service.chips.map(chip => (
                    <li key={chip}><Check aria-hidden="true" />{chip}</li>
                  ))}
                </ul>
                <button
                  className="button-primary service-cta"
                  type="button"
                  onClick={() => {
                    trackEvent('service_enquiry_click', { service: service.value })
                    onEnquire(service.value)
                  }}
                >
                  {service.cta}
                  <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
