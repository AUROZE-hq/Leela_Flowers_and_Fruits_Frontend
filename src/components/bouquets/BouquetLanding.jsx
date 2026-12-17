import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  Building2,
  Check,
  Flower2,
  Gift,
  Heart,
  MessageCircle,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { getLocalizedPath } from '../../i18n/localeRouting'
import useLanguage from '../../i18n/useLanguage'
import PageLayout from '../../pages/PageLayout'
import './BouquetLanding.css'

const collections = [
  {
    title: 'Red Rose Bouquets',
    description: 'Rich red rose arrangements for romantic moments and meaningful gifts.',
    image: '/Flower Bouquets Qatar3.png',
  },
  {
    title: 'Pink Rose Bouquets',
    description: 'Soft pink floral arrangements for warm celebrations and thoughtful gestures.',
    image: '/Flower Bouquets Qatar.png',
  },
  {
    title: 'White Rose Bouquets',
    description: 'Elegant white arrangements for refined occasions and serene gifting.',
    image: '/Flower Bouquets Qatar5.png',
  },
  {
    title: 'Mixed Flower Bouquets',
    description: 'Layered floral arrangements featuring a varied selection of blooms.',
    image: '/Flower Bouquets Qatar4.png',
  },
]

const occasions = [
  { title: 'Birthdays', description: 'A colourful floral gesture for a memorable birthday.', image: '/roseimages/5.jpeg', Icon: Gift },
  { title: 'Anniversaries', description: 'Flowers chosen to mark a meaningful shared milestone.', image: '/roseimages/6.jpeg', Icon: Heart },
  { title: 'Weddings', description: 'Floral enquiries for wedding celebrations and special details.', image: '/roseimages/7.jpeg', route: '/wedding-event-flower-decoration', Icon: Sparkles },
  { title: 'Congratulations', description: 'A thoughtful floral option for success and new beginnings.', image: '/roseimages/8.jpeg', Icon: Trophy },
  { title: 'Romantic Occasions', description: 'Elegant flowers for intimate moments and romantic gestures.', image: '/roseimages/9.jpeg', Icon: Heart },
  { title: 'Corporate Gifts', description: 'Floral gifts for professional recognition and business occasions.', image: '/roseimages/10.jpeg', route: '/hotel-corporate-flower-decoration', Icon: Building2 },
]

const benefits = [
  [Flower2, 'Carefully Selected Flowers', 'Floral options considered for quality and appearance.'],
  [Sparkles, 'Elegant Floral Arrangements', 'Arrangements shaped around your occasion and preferences.'],
  [Check, 'Quality-Focused Sourcing', 'An approach focused on sourcing flowers that suit the request.'],
  [Heart, 'Customer-Focused Service', 'A personal enquiry process with requirements discussed directly.'],
]

const relatedServices = [
  ['Flower Delivery Doha', '/flower-delivery-doha', '/images/flower-delivery-doha-hero.png'],
  ['Home Flower Decoration Qatar', '/home-flower-decoration', '/images/home-decoration-living-room.webp'],
  ['Wedding & Event Flower Decoration', '/wedding-event-flower-decoration', '/roseimages/12.jpeg'],
  ['Hotel & Corporate Flower Decoration', '/hotel-corporate-flower-decoration', '/images/luxurious-floral-living-room.webp'],
  ['Wholesale Flowers Qatar', '/wholesale-flowers-qatar', '/images/bulk-wholesale-doha-sunset.webp'],
  ['Contact Leela Flowers and Fruits', '/contact', '/Flower Bouquets Qatar3.png'],
]

const emptyForm = {
  name: '',
  phone: '',
  flowerType: '',
  colour: '',
  occasion: '',
  date: '',
  quantity: '',
  requirements: '',
}

function BouquetLanding() {
  const { language } = useLanguage()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const localizedPath = path => getLocalizedPath(path, language)

  function whatsappHref(message) {
    const base = siteConfig.whatsappUrl || `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}`
    return `${base}${base.includes('?') ? '&' : '?'}text=${encodeURIComponent(message)}`
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
  }

  function submitEnquiry(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^\+?[\d\s().-]{7,}$/.test(form.phone.trim())) nextErrors.phone = 'Please enter a valid phone number.'
    if (!form.flowerType) nextErrors.flowerType = 'Please choose a preferred flower type.'
    if (!form.occasion) nextErrors.occasion = 'Please choose an occasion.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const message = [
      'Flower bouquet enquiry',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Preferred flower type: ${form.flowerType}`,
      `Bouquet colour: ${form.colour || 'To be discussed'}`,
      `Occasion: ${form.occasion}`,
      `Preferred date: ${form.date || 'To be discussed'}`,
      `Quantity: ${form.quantity || 'To be discussed'}`,
      form.requirements ? `Additional requirements: ${form.requirements}` : '',
    ].filter(Boolean).join('\n')
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
  }

  const whatsappGeneral = whatsappHref('Hello Leela, I would like to enquire about flower bouquets in Qatar.')

  return (
    <PageLayout>
      <div className="bouquet-page">
        <section className="bouquet-hero">
          <div className="bouquet-hero-copy">
            <p className="bouquet-eyebrow">Flower Collections</p>
            <h1>{language === 'ar' ? 'باقات الزهور في قطر' : 'Flower Bouquets Qatar'}</h1>
            <h2 className="bouquet-hero-title">{language === 'ar' ? 'باقات جميلة لكل مناسبة' : 'Beautiful Bouquets for Every Occasion'}</h2>
            <p>
              Discover elegant floral arrangements with Leela Flowers and Fruits Cayambe.
              Explore beautiful roses and mixed flower bouquets for life&apos;s special moments.
            </p>
            <div className="bouquet-hero-actions">
              <a className="bouquet-button bouquet-button-primary" href="#bouquet-collections">Explore Our Bouquets</a>
              <a className="bouquet-button bouquet-button-secondary" href={whatsappGeneral} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> Enquire on WhatsApp
              </a>
            </div>
          </div>
          <figure className="bouquet-hero-image">
            <img
              src="/images/flower-bouquets-qatar-hero.png"
              alt="Premium selection of red, pink and white flower bouquets in Qatar"
              width="1672"
              height="941"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="bouquet-section bouquet-introduction">
          <div>
            <p className="bouquet-eyebrow">Inspired by Cayambe</p>
            <h2>The Beauty of Flowers</h2>
          </div>
          <div className="bouquet-introduction-content">
            <p>
              At Leela Flowers and Fruits, we appreciate the natural beauty and elegance of every bloom.
            </p>
            <p>
              Inspired by the flower-growing heritage of Cayambe, Ecuador, we focus on sourcing and supplying beautiful flowers
              for different occasions and customer preferences.
            </p>
            <p>
              Explore our flower collections and contact our team to discuss your preferred bouquet, arrangement style and availability.
            </p>
          </div>
          <figure>
            <img src="/Flower Bouquets Qatar4.png" alt="Elegant mixed bouquets arranged for Qatar customers" width="1672" height="941" loading="lazy" />
          </figure>
        </section>

        <section className="bouquet-section" id="bouquet-collections">
          <div className="bouquet-section-heading">
            <p className="bouquet-eyebrow">The catalogue</p>
            <h2>Explore Our Flower Collections</h2>
          </div>
          <div className="bouquet-card-grid bouquet-collection-grid">
            {collections.map(collection => (
              <article className="bouquet-image-card" key={collection.title}>
                <img src={collection.image} alt={`${collection.title} floral arrangement`} width="1672" height="941" loading="lazy" />
                <div>
                  <h3>{collection.title}</h3>
                  <p>{collection.description}</p>
                  <a href={whatsappHref(`Hello Leela, I would like to enquire about ${collection.title}.`)} target="_blank" rel="noreferrer">
                    Enquire <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bouquet-section bouquet-occasions">
          <div className="bouquet-section-heading">
            <p className="bouquet-eyebrow">For meaningful moments</p>
            <h2>Flowers That Make Moments Special</h2>
          </div>
          <div className="bouquet-card-grid bouquet-occasion-grid">
            {occasions.map(({ title, description, image, route, Icon }) => {
              const Card = (
                <>
                  <img src={image} alt={`${title} flower arrangement`} width="900" height="1100" loading="lazy" />
                  <div>
                    <Icon aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <span>Enquire <ArrowRight aria-hidden="true" /></span>
                  </div>
                </>
              )
              return route ? (
                <Link className="bouquet-occasion-card" to={localizedPath(route)} key={title}>{Card}</Link>
              ) : (
                <a className="bouquet-occasion-card" href={whatsappHref(`Hello Leela, I would like to enquire about flowers for ${title}.`)} target="_blank" rel="noreferrer" key={title}>{Card}</a>
              )
            })}
          </div>
        </section>

        <section className="bouquet-section bouquet-benefits">
          <div className="bouquet-section-heading">
            <p className="bouquet-eyebrow">The Leela approach</p>
            <h2>Why Choose Leela</h2>
          </div>
          <div className="bouquet-benefit-grid">
            {benefits.map(([Icon, title, description]) => (
              <article key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bouquet-section bouquet-process">
          <div className="bouquet-section-heading">
            <p className="bouquet-eyebrow">Personal and considered</p>
            <h2>Create Your Perfect Bouquet</h2>
          </div>
          <ol>
            {[
              ['Choose Your Flowers', 'Explore the available flower varieties and arrangement styles.'],
              ['Share Your Preferences', 'Tell us the occasion, preferred colours, flower types and arrangement requirements.'],
              ['Contact Leela', 'Our team can discuss current availability, pricing and fulfilment details directly.'],
            ].map(([title, description], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bouquet-section bouquet-enquiry" id="bouquet-enquiry">
          <div className="bouquet-enquiry-copy">
            <p className="bouquet-eyebrow">Bouquet enquiry</p>
            <h2>Tell Us About Your Bouquet</h2>
            <p>Share your preferences and continue directly with the Leela team on WhatsApp.</p>
            <ul>
              <li><Check aria-hidden="true" /> Discuss available flowers and styles</li>
              <li><Check aria-hidden="true" /> Confirm pricing and fulfilment directly</li>
            </ul>
          </div>
          <form className="bouquet-enquiry-form" onSubmit={submitEnquiry} noValidate>
            <div className="bouquet-form-grid">
              <label><span>Customer Name</span><input name="name" value={form.name} onChange={updateField} />{errors.name && <small>{errors.name}</small>}</label>
              <label><span>Phone Number</span><input name="phone" type="tel" value={form.phone} onChange={updateField} />{errors.phone && <small>{errors.phone}</small>}</label>
              <label>
                <span>Preferred Flower Type</span>
                <select name="flowerType" value={form.flowerType} onChange={updateField}>
                  <option value="">Choose a flower type</option>
                  <option>Red roses</option>
                  <option>Pink roses</option>
                  <option>White roses</option>
                  <option>Mixed flowers</option>
                  <option>To be discussed</option>
                </select>
                {errors.flowerType && <small>{errors.flowerType}</small>}
              </label>
              <label><span>Bouquet Colour</span><input name="colour" value={form.colour} onChange={updateField} /></label>
              <label>
                <span>Occasion</span>
                <select name="occasion" value={form.occasion} onChange={updateField}>
                  <option value="">Choose an occasion</option>
                  <option>Birthday</option><option>Anniversary</option><option>Wedding</option>
                  <option>Congratulations</option><option>Romantic occasion</option><option>Corporate gift</option>
                  <option>Other</option>
                </select>
                {errors.occasion && <small>{errors.occasion}</small>}
              </label>
              <label><span>Preferred Date</span><input name="date" type="date" value={form.date} onChange={updateField} /></label>
              <label><span>Quantity</span><input name="quantity" type="number" min="1" value={form.quantity} onChange={updateField} /></label>
              <label className="bouquet-form-full"><span>Additional Requirements</span><textarea name="requirements" rows="4" value={form.requirements} onChange={updateField} /></label>
            </div>
            <button className="bouquet-button bouquet-button-primary" type="submit"><MessageCircle aria-hidden="true" /> Enquire on WhatsApp</button>
          </form>
        </section>

        <section className="bouquet-section bouquet-related">
          <div className="bouquet-section-heading">
            <p className="bouquet-eyebrow">Explore Leela</p>
            <h2>Related Services</h2>
          </div>
          <nav className="bouquet-related-grid" aria-label={language === 'ar' ? 'صفحات ذات صلة بليلى للزهور والفواكه' : 'Related Leela Flowers and Fruits pages'}>
            {relatedServices.map(([title, route, image]) => (
              <Link to={localizedPath(route)} key={title}>
                <img src={image} alt={`${title} service`} width="900" height="600" loading="lazy" />
                <h3>{title}</h3>
                <span>Explore <ArrowRight aria-hidden="true" /></span>
              </Link>
            ))}
          </nav>
        </section>

        <section className="bouquet-final-cta">
          <div>
            <p className="bouquet-eyebrow">Leela Flowers and Fruits Cayambe</p>
            <h2>Every Bouquet Tells a Beautiful Story.</h2>
            <p>Discover the beauty of flowers with Leela Flowers and Fruits Cayambe.</p>
          </div>
          <div className="bouquet-hero-actions">
            <a className="bouquet-button bouquet-button-primary" href="#bouquet-collections">Explore Flowers</a>
            <Link className="bouquet-button bouquet-button-secondary" to={localizedPath('/contact')}>Contact Leela</Link>
          </div>
        </section>
      </div>
    </PageLayout>
  )
}

export default BouquetLanding
