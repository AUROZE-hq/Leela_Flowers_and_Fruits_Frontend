import { useState } from 'react'
import { Link } from 'react-router'
import {
  Check,
  Flower2,
  HeartHandshake,
  MessageCircle,
  PackageCheck,
  Sparkles,
} from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { getLocalizedPath } from '../../i18n/localeRouting'
import useLanguage from '../../i18n/useLanguage'
import PageLayout from '../../pages/PageLayout'
import './FlowerDeliveryLanding.css'

const collectionImages = [
  '/roseimages/1.jpeg',
  '/roseimages/2.jpeg',
  '/roseimages/3.jpeg',
  '/roseimages/4.jpeg',
]

const occasionImages = [
  '/roseimages/5.jpeg',
  '/roseimages/6.jpeg',
  '/roseimages/7.jpeg',
  '/roseimages/8.jpeg',
  '/roseimages/9.jpeg',
  '/roseimages/10.jpeg',
]

const collections = [
  ['Rose Bouquets', 'Classic roses selected for thoughtful gifts and meaningful moments.', '/flower-bouquets-qatar'],
  ['Mixed Flower Bouquets', 'Layered floral arrangements with beautiful seasonal variety.', '/flower-bouquets-qatar'],
  ['Elegant Flower Arrangements', 'Considered arrangements for welcoming, gifting and refined interiors.', '/flower-bouquets-qatar'],
  ['Special Occasion Flowers', 'Floral enquiries for celebrations, milestones and important days.', '/flower-bouquets-qatar'],
]

const benefits = [
  [Flower2, 'Carefully Selected Flowers', 'Floral options selected with attention to quality and appearance.'],
  [Sparkles, 'Beautiful Floral Arrangements', 'Elegant arrangements shaped around your occasion and preferences.'],
  [HeartHandshake, 'Customer-Focused Service', 'A personal enquiry process with requirements discussed directly.'],
  [PackageCheck, 'Enquiry-Based Delivery Support', 'Availability, coverage, timing and terms are confirmed with Leela.'],
]

const occasions = [
  ['Birthdays', '/flower-bouquets-qatar'],
  ['Anniversaries', '/flower-bouquets-qatar'],
  ['Weddings', '/wedding-event-flower-decoration'],
  ['Congratulations', '/flower-bouquets-qatar'],
  ['Corporate Events', '/hotel-corporate-flower-decoration'],
  ['Special Celebrations', '/institutional-flower-decoration-qatar'],
]

const relatedServices = [
  ['Flower Bouquets Qatar', '/flower-bouquets-qatar', '/roseimages/11.jpeg'],
  ['Home Flower Decoration', '/home-flower-decoration', '/images/home-decoration-living-room.webp'],
  ['Hotel & Corporate Flower Decoration', '/hotel-corporate-flower-decoration', '/images/luxurious-floral-living-room.webp'],
  ['Wedding & Event Flower Decoration', '/wedding-event-flower-decoration', '/roseimages/12.jpeg'],
  ['Wholesale Flowers Qatar', '/wholesale-flowers-qatar', '/images/bulk-wholesale-doha-sunset.webp'],
  ['Contact Leela Flowers and Fruits', '/contact', '/images/flower-delivery-doha-hero.png'],
]

const emptyForm = {
  name: '',
  phone: '',
  location: '',
  date: '',
  arrangement: '',
  occasion: '',
  message: '',
}

function FlowerDeliveryLanding() {
  const { language, copy } = useLanguage()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
  }

  function whatsappHref(message) {
    const base = siteConfig.whatsappUrl || `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}`
    return `${base}${base.includes('?') ? '&' : '?'}text=${encodeURIComponent(message)}`
  }

  function submitEnquiry(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^\+?[\d\s().-]{7,}$/.test(form.phone.trim())) nextErrors.phone = 'Please enter a valid phone number.'
    if (!form.location.trim()) nextErrors.location = 'Please enter a preferred delivery location.'
    if (!form.arrangement.trim()) nextErrors.arrangement = 'Please choose an arrangement.'
    if (!form.occasion.trim()) nextErrors.occasion = 'Please choose an occasion.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const message = [
      'Flower delivery enquiry',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Preferred location: ${form.location}`,
      `Preferred date: ${form.date || 'To be discussed'}`,
      `Arrangement: ${form.arrangement}`,
      `Occasion: ${form.occasion}`,
      form.message ? `Message: ${form.message}` : '',
    ].filter(Boolean).join('\n')
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
  }

  const whatsappGeneral = whatsappHref('Hello Leela, I would like to enquire about flower delivery in Doha.')
  const localizedPath = path => getLocalizedPath(path, language)

  return (
    <PageLayout>
      <div className="flower-delivery-page">
        <section className="fd-hero">
          <div className="fd-hero-copy">
            <p className="fd-eyebrow">Flowers in Doha</p>
            <h1>{language === 'ar' ? 'توصيل الزهور في الدوحة' : 'Beautiful Flowers, Delivered with Care.'}</h1>
            <p className="fd-hero-description">
              Discover elegant floral arrangements for birthdays, anniversaries, celebrations and special moments in Doha.
            </p>
            <div className="fd-hero-actions">
              <Link className="fd-button fd-button-primary" to={localizedPath('/flower-bouquets-qatar')}>Explore Flower Bouquets</Link>
              <a className="fd-button fd-button-secondary" href={whatsappGeneral} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> Enquire on WhatsApp
              </a>
            </div>
            <p className="fd-availability-note">Delivery availability, coverage and timing are confirmed directly with Leela.</p>
          </div>
          <figure className="fd-hero-image">
            <img
              src="/images/flower-delivery-doha-hero.png"
              alt="Luxury bouquet of red and ivory roses arranged for delivery in Doha"
              width="1152"
              height="768"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="fd-section fd-collections">
          <div className="fd-section-heading">
            <p className="fd-eyebrow">Explore the collection</p>
            <h2>Find the Perfect Flowers</h2>
            <p>Explore beautiful floral arrangements for every occasion and special moment.</p>
          </div>
          <div className="fd-card-grid fd-collection-grid">
            {collections.map(([title, description, route], index) => (
              <article className="fd-image-card" key={title}>
                <img src={collectionImages[index]} alt={`${title} floral arrangement`} width="900" height="1100" loading="lazy" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link to={localizedPath(route)}>Explore <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="fd-section fd-benefits">
          <div className="fd-section-heading">
            <p className="fd-eyebrow">The Leela approach</p>
            <h2>Why Choose Leela</h2>
          </div>
          <div className="fd-benefit-grid">
            {benefits.map(([Icon, title, description]) => (
              <article key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fd-section fd-steps">
          <div className="fd-section-heading">
            <p className="fd-eyebrow">Simple and personal</p>
            <h2>How to Arrange Your Flower Enquiry</h2>
          </div>
          <ol className="fd-step-list">
            {[
              ['01', 'Choose Your Flowers', 'Explore our flower collections and select your preferred arrangement.'],
              ['02', 'Share Your Requirements', 'Tell us your preferred arrangement, occasion, location and requested date.'],
              ['03', 'Confirm with Leela', 'Contact our team to confirm availability, delivery coverage, timing and terms.'],
            ].map(([number, title, description]) => (
              <li key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="fd-section fd-occasions">
          <div className="fd-section-heading">
            <p className="fd-eyebrow">For meaningful moments</p>
            <h2>Flowers for Every Occasion</h2>
          </div>
          <div className="fd-card-grid fd-occasion-grid">
            {occasions.map(([title, route], index) => (
              <Link className="fd-occasion-card" to={localizedPath(route)} key={title}>
                <img src={occasionImages[index]} alt={`${title} floral arrangement`} width="900" height="1100" loading="lazy" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="fd-section fd-enquiry">
          <div className="fd-enquiry-copy">
            <p className="fd-eyebrow">Personal flower enquiries</p>
            <h2>Planning a Flower Delivery in Doha?</h2>
            <p>Share your preferred flowers, location and occasion with our team. We will help you confirm availability and delivery details.</p>
            <ul>
              <li><Check aria-hidden="true" /> Discuss arrangements directly</li>
              <li><Check aria-hidden="true" /> Confirm delivery details with Leela</li>
            </ul>
          </div>
          <form className="fd-enquiry-form" onSubmit={submitEnquiry} noValidate>
            <div className="fd-form-grid">
              <label>
                <span>Customer name</span>
                <input name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} />
                {errors.name && <small>{errors.name}</small>}
              </label>
              <label>
                <span>Phone number</span>
                <input name="phone" type="tel" value={form.phone} onChange={updateField} aria-invalid={Boolean(errors.phone)} />
                {errors.phone && <small>{errors.phone}</small>}
              </label>
              <label>
                <span>Preferred delivery location</span>
                <input name="location" value={form.location} onChange={updateField} aria-invalid={Boolean(errors.location)} />
                {errors.location && <small>{errors.location}</small>}
              </label>
              <label>
                <span>Preferred date</span>
                <input name="date" type="date" value={form.date} onChange={updateField} />
              </label>
              <label>
                <span>Flower arrangement</span>
                <select name="arrangement" value={form.arrangement} onChange={updateField} aria-invalid={Boolean(errors.arrangement)}>
                  <option value="">Choose an arrangement</option>
                  <option>Rose bouquet</option>
                  <option>Mixed flower bouquet</option>
                  <option>Elegant arrangement</option>
                  <option>Special occasion flowers</option>
                </select>
                {errors.arrangement && <small>{errors.arrangement}</small>}
              </label>
              <label>
                <span>Occasion</span>
                <select name="occasion" value={form.occasion} onChange={updateField} aria-invalid={Boolean(errors.occasion)}>
                  <option value="">Choose an occasion</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Wedding</option>
                  <option>Congratulations</option>
                  <option>Corporate event</option>
                  <option>Special celebration</option>
                </select>
                {errors.occasion && <small>{errors.occasion}</small>}
              </label>
              <label className="fd-form-full">
                <span>Additional message</span>
                <textarea name="message" rows="4" value={form.message} onChange={updateField} />
              </label>
            </div>
            <button className="fd-button fd-button-primary fd-whatsapp-submit" type="submit">
              <MessageCircle aria-hidden="true" /> Send WhatsApp Enquiry
            </button>
          </form>
        </section>

        <nav className="fd-section fd-related" aria-label={copy.pages.flowerDelivery.relatedLinksLabel}>
          <div className="fd-section-heading">
            <p className="fd-eyebrow">Explore more</p>
            <h2>Related Services</h2>
          </div>
          <div className="fd-related-grid">
            {relatedServices.map(([title, route, image]) => (
              <Link className="fd-related-card" to={localizedPath(route)} key={title}>
                <img src={image} alt="" width="900" height="650" loading="lazy" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </nav>

        <section className="fd-final-cta">
          <Flower2 aria-hidden="true" />
          <p className="fd-eyebrow">Make every moment bloom</p>
          <h2>Make Every Moment Bloom.</h2>
          <p>Discover the beauty of flowers with Leela Flowers and Fruits Cayambe.</p>
          <div className="fd-hero-actions">
            <Link className="fd-button fd-button-primary" to={localizedPath('/flower-bouquets-qatar')}>Explore Bouquets</Link>
            <Link className="fd-button fd-button-secondary" to={localizedPath('/contact')}>Contact Leela</Link>
          </div>
        </section>
      </div>
    </PageLayout>
  )
}

export default FlowerDeliveryLanding
