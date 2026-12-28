import { Link, useLocation } from 'react-router'
import {
  ArrowRight,
  Globe2,
  PackageCheck,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
} from 'lucide-react'
import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import { getLocaleRoute, getLocalizedPath } from '../i18n/localeRouting'
import PageLayout from './PageLayout'
import './About.css'

export function meta() {
  return createPageMeta('/about')
}

const benefitIcons = [Sparkles, ShieldCheck, Truck, PackageCheck, ShoppingBag, HeartHandshake]

const aboutImageFallbacks = {
  '/about/01-about-hero.jpg': '/about/Ecuadorian%20Flower%20Farm%20Beneath%20Snowy%20Peaks.png',
  '/about/02-who-we-are.jpg': '/about/Ecuadorian%20Highlands%20Rose%20Farms%20and%20Snowy%20Peaks.png',
  '/about/03-our-story.jpg': '/about/Ecuadorian%20Flower%20Farm%20Beneath%20Snowy%20Peaks.png',
  '/about/04-passion-flowers.jpg': '/about/Luxurious%20Mixed%20Bouquet%20with%20Sunflowers.png',
  '/about/05-rose-detail.jpg': '/about/Dew-Kissed%20Red%20Rose%20Bouquet.png',
  '/about/06-quality-handling.jpg': '/about/Industrial%20Rose%20Packing%20Line.png',
  '/about/07-flower-growing.jpg': '/about/Rows%20of%20Roses%20in%20a%20Sunlit%20Greenhouse.png',
  '/about/08-flower-export.jpg': '/about/Rose%20Packing%20in%20Bloom.png',
  '/about/09-fresh-fruits.jpg': '/about/Vibrant%20Fresh%20Fruit%20Market%20Display.png',
  '/about/10-business-partnerships.jpg': '/about/Luxury%20Florist%20and%20Fruit%20Boutique.png',
}

function AboutImage({ src, fallback, alt, width, height, loading = 'lazy', fetchPriority }) {
  const fallbackSrc = fallback || aboutImageFallbacks[src]
  const optimizedSrc = fallbackSrc?.replace(/\.png$/, '.webp')

  function handleError(event) {
    if (!fallbackSrc) return
    const fallbackUrl = new URL(fallbackSrc, window.location.origin).href
    if (event.currentTarget.currentSrc !== fallbackUrl) {
      event.currentTarget.src = fallbackSrc
    }
  }

  return (
    <img
      src={optimizedSrc || fallbackSrc || src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={handleError}
    />
  )
}

const benefits = [
  ['Premium Quality', 'Carefully selected, high-quality flowers and fresh fruits.'],
  ['Freshness-Focused Handling', 'Freshness and proper handling are priorities throughout the supply process.'],
  ['Reliable Supply', 'Dependable supply solutions for our customers.'],
  ['Door-to-Door Delivery', 'We provide Door-to-Door Delivery Services to our customers in Doha.'],
  ['Retail and Wholesale Solutions', 'Solutions for individuals, retailers, wholesalers and business customers.'],
  ['Customer Satisfaction', 'Building long-term relationships through trust, transparency and professional service.'],
]

const services = [
  { title: 'Flower Growing & Sourcing', description: 'Premium flowers grown and sourced with attention to quality and freshness.', route: '/flower-bouquets-qatar', image: '/about/07-flower-growing.jpg', alt: 'Flower growing and sourcing greenhouse setting' },
  { title: 'Flower Export & Supply', description: 'Flower supply connections for international buyers and business customers.', route: '/wholesale-flowers-qatar', image: '/about/08-flower-export.jpg', alt: 'Prepared flowers arranged for export and supply' },
  { title: 'Fresh Fruit Supply', description: 'Fresh fruit supply enquiries for retail and business requirements.', route: '/fresh-fruits-qatar', image: '/about/09-fresh-fruits.jpg', alt: 'Fresh premium fruit prepared for supply' },
  { title: 'Wholesale Supply', description: 'Wholesale solutions for retailers, wholesalers and organisations.', route: '/wholesale-flowers-qatar', image: '/about/08-flower-export.jpg', alt: 'Flowers prepared for wholesale supply' },
  { title: 'Retail Flower & Fruit Sales', description: 'Retail-oriented flower and fruit experiences for individual customers.', route: '/flower-bouquets-qatar', image: '/about/10-business-partnerships.jpg', alt: 'Premium floral and fruit retail presentation' },
  { title: 'Business-to-Business Partnerships', description: 'Collaborative supply relationships for businesses and international partners.', route: '/contact', image: '/about/10-business-partnerships.jpg', alt: 'Professional floral and fruit business partnership presentation' },
]

function About() {
  const { language, copy, t } = useLanguage()
  const { pathname } = useLocation()
  const { language: routeLanguage } = getLocaleRoute(pathname)
  const activeLanguage = language || routeLanguage
  const localizedPath = path => getLocalizedPath(path, activeLanguage)
  const heroHeading = routeLanguage === 'ar' ? copy.pages.about.title : "Bringing Nature's Beauty and Freshness Closer to You."

  return (
    <PageLayout>
      <article className="about-page">
        <section className="about-hero">
          <div className="about-hero-copy">
            <p className="about-eyebrow">{t('About Leela Flowers & Fruits')}</p>
            <h1>{heroHeading}</h1>
            <p>
              {t('Leela Flowers and Fruits is an Ecuador-based flower and fruit business rooted in Cayambe, with a commitment to quality, freshness and trusted international supply.')}
            </p>
            <div className="about-hero-actions">
              <Link className="about-button about-button-primary" to={localizedPath('/')}>{t('Explore Our Services')} <ArrowRight aria-hidden="true" /></Link>
              <Link className="about-button about-button-secondary" to={localizedPath('/contact')}>{t('Contact Us')}</Link>
            </div>
          </div>
          <figure className="about-hero-image">
            <AboutImage
              src="/about/01-about-hero.jpg"
              alt={t('Premium Ecuadorian flower farm and Cayambe landscape')}
              width="1600"
              height="1000"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="about-section about-who">
          <div className="about-section-heading">
            <p className="about-eyebrow">{t('Our identity')}</p>
            <h2>{t('Who We Are')}</h2>
          </div>
          <div className="about-who-grid">
            <div className="about-who-copy">
              <p>{t('Leela Flowers and Fruits is an Ecuador-based business located in Cayambe, specializing in premium floral products and fresh produce. We are in a region internationally recognized for its exceptional flower-growing conditions.')}</p>
              <p>{t('We specialize in growing, sourcing, exporting, and supplying high-quality fresh flowers and fruits to meet the needs of customers across different markets.')}</p>
              <p>{t('With a strong commitment to quality, freshness, and reliability, we serve as a trusted partner for international buyers, wholesalers, and business customers.')}</p>
              <p>{t('Expanding our reach into Qatar, we are developing our retail and wholesale supply services to bring premium flowers and fresh products closer to local customers and businesses.')}</p>
              <p>{t('At Leela Flowers and Fruits, we combine agricultural expertise, product quality, and customer-focused service to create sustainable business relationships and deliver value from farm to market.')}</p>
            </div>
            <figure className="about-who-image">
              <AboutImage src="/about/02-who-we-are.jpg" alt={t('Flower-growing environment representing Leela\'s Ecuadorian agricultural expertise')} width="1000" height="1250" />
            </figure>
          </div>
        </section>

        <section className="about-section about-story">
          <div className="about-section-heading">
            <p className="about-eyebrow">{t('From Cayambe to the world')}</p>
            <h2>{t('Our Story')}</h2>
          </div>
          <figure className="about-story-image">
            <AboutImage src="/about/03-our-story.jpg" alt={t('Cayambe Ecuador floral-growing landscape illustrating Leela\'s story')} width="1600" height="900" />
          </figure>
          <div className="about-story-grid">
            <div className="about-story-copy">
              <p>{t('Leela Flowers and Fruits was established in 2026 in Cayambe, Ecuador, with a vision to bring the natural beauty and freshness of Ecuadorian flowers and fruits to international markets.')}</p>
              <p>{t('Located in one of Ecuador\'s renowned flower-growing regions, we began our journey with a commitment to quality, freshness, and excellence.')}</p>
              <p>{t('Our business focuses on growing, sourcing, exporting, and supplying premium flowers and fresh fruits while building strong and reliable relationships with customers and business partners.')}</p>
              <p>{t('In 2027, we are taking an important step forward by expanding our business into Qatar, introducing retail and wholesale supply services to serve individual customers and businesses.')}</p>
              <p>{t('From our beginnings in Ecuador to our expansion into Qatar, our journey reflects our ambition to grow, connect markets, and deliver nature\'s finest products with quality and care.')}</p>
              <blockquote>{t('“Our journey is just beginning, and we look forward to growing together.”')}</blockquote>
            </div>
            <ol className="about-timeline" aria-label={t('Our timeline')}>
              <li>
                <strong>2026</strong>
                <span>{t('Established in Cayambe, Ecuador.')}</span>
              </li>
              <li>
                <strong>2027</strong>
                <span>{t('Planned expansion into Qatar.')}</span>
              </li>
              <li>
                <strong>{t('Future')}</strong>
                <span>{t('International growth and partnerships.')}</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="about-section about-mission">
          <div className="about-section-heading">
            <p className="about-eyebrow">{t('Purpose and direction')}</p>
            <h2>{t('Our Mission and Vision')}</h2>
          </div>
          <div className="about-mission-grid">
            <article>
              <Leaf aria-hidden="true" />
              <p className="about-card-eyebrow">{t('Our Mission')}</p>
              <p>{t('To grow, source, and deliver high-quality fresh flowers and fruits while maintaining the highest standards of freshness, quality, and reliability.')}</p>
              <p>{t('We are committed to satisfying our customers, building lasting business relationships, and connecting Ecuadorian agricultural excellence with international markets.')}</p>
            </article>
            <article>
              <Globe2 aria-hidden="true" />
              <p className="about-card-eyebrow">{t('Our Vision')}</p>
              <p>{t('To become a trusted and recognized international name in the flower and fruit industry by expanding our global presence, strengthening our partnerships, and delivering exceptional products and services.')}</p>
              <p>{t('We aspire to establish a strong position in Qatar and continue exploring opportunities in international markets.')}</p>
            </article>
          </div>
        </section>

        <section className="about-section about-benefits">
          <div className="about-section-heading">
            <p className="about-eyebrow">{t('The Leela difference')}</p>
            <h2>{t('Why Choose Us?')}</h2>
          </div>
          <div className="about-benefits-grid">
            {benefits.map(([title, description], index) => {
              const Icon = benefitIcons[index]
              return (
                <article key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{t(title)}</h3>
                  <p>{t(description)}</p>
                </article>
              )
            })}
          </div>
          <p className="about-closing-line">{t('At Leela Flowers and Fruits, quality is our commitment, freshness is our priority, and customer satisfaction is our promise.')}</p>
        </section>

        <section className="about-section about-passion">
          <div className="about-passion-copy">
            <p className="about-eyebrow">{t('Beauty, emotion and joy')}</p>
            <h2>{t('Our Passion for Flowers')}</h2>
            <p>{t('At Leela Flowers and Fruits, our passion for flowers goes beyond business. We believe every flower tells a story of beauty, elegance, and emotion.')}</p>
            <p>{t('Inspired by the natural richness of Cayambe, Ecuador, we are dedicated to growing, sourcing, and supplying beautiful, high-quality flowers.')}</p>
            <p>{t('From vibrant roses to elegant anthuriums and cheerful sunflowers, we appreciate the uniqueness and natural beauty of every bloom.')}</p>
            <p>{t('For us, flowers are more than just products; they connect people, express emotions, celebrate special moments, and create lasting memories.')}</p>
            <blockquote>{t('Every Bloom Tells a Story; Every Flower Brings Joy.')}</blockquote>
          </div>
          <figure className="about-passion-images">
            <AboutImage src="/about/04-passion-flowers.jpg" alt={t('Elegant portrait of premium roses and tropical flowers')} width="1000" height="1250" />
            <AboutImage src="/about/05-rose-detail.jpg" alt={t('Detailed close-up of fresh premium rose petals')} width="1000" height="1250" />
          </figure>
        </section>

        <section className="about-section about-quality">
          <figure className="about-quality-image">
            <AboutImage src="/about/06-quality-handling.jpg" alt={t('Careful flower handling and quality packaging process')} width="1600" height="1000" />
          </figure>
          <div className="about-quality-copy">
            <p className="about-eyebrow">{t('How we work')}</p>
            <h2>{t('Our Commitment to Quality')}</h2>
            <p>{t('At Leela Flowers and Fruits, quality is at the heart of everything we do.')}</p>
            <p>{t('We are committed to maintaining high standards throughout every stage of our operations, from growing and sourcing to careful handling, packaging, and delivery.')}</p>
            <p>{t('We focus on selecting premium-quality flowers and fresh fruits, ensuring that every product meets our expectations for freshness, appearance, and quality.')}</p>
            <p>{t('Through attention to detail, responsible handling, and a commitment to continuous improvement, we strive to provide products that meet our customers\' expectations.')}</p>
            <blockquote>{t('Quality in Every Bloom, Freshness in Every Delivery.')}</blockquote>
          </div>
        </section>

        <section className="about-section about-services-preview">
          <div className="about-section-heading">
            <p className="about-eyebrow">{t('What we offer')}</p>
            <h2>{t('Our Services')}</h2>
          </div>
          <div className="about-services-grid">
            {services.map(service => (
              <article key={service.title}>
                <AboutImage src={service.image} alt={t(service.alt)} width="1600" height="1000" />
                <div>
                  <h3>{t(service.title)}</h3>
                  <p>{t(service.description)}</p>
                  <Link to={localizedPath(service.route)}>{t('Learn More')} <ArrowRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {copy.pages.about.relatedLinks?.length > 0 && (
          <nav className="about-context-links" aria-label={copy.pages.about.relatedLinksLabel}>
            <h2>{copy.pages.about.relatedLinksTitle}</h2>
            <ul>
              {copy.pages.about.relatedLinks.map(link => (
                <li key={link.href}>
                  <Link to={localizedPath(link.href)}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <section className="about-final-cta">
          <Sprout aria-hidden="true" />
          <p className="about-eyebrow">{t('Let\'s grow together')}</p>
          <h2>{t('Let\'s Grow Together.')}</h2>
          <p>{t('Discover the beauty and freshness of Leela Flowers and Fruits.')}</p>
          <div className="about-hero-actions">
            <Link className="about-button about-button-primary" to={localizedPath('/contact')}>{t('Contact Us')}</Link>
            <Link className="about-button about-button-secondary" to={localizedPath('/')}>{t('Explore Our Services')}</Link>
          </div>
        </section>
      </article>
    </PageLayout>
  )
}

export default About
