import { Link } from 'react-router'
import { getLocalizedPath } from '../../i18n/localeRouting'

function LocalLink({ to, language, children, className = '' }) {
  return (
    <Link
      className={`book-link ${className}`}
      to={getLocalizedPath(to, language)}
      data-grabfold-no-peek
      onPointerDown={event => event.stopPropagation()}
      onClick={event => event.stopPropagation()}
    >
      {children}
    </Link>
  )
}

function BookPage({ pageType, language, copy }) {
  const key = pageType

  if (key === 'cover:front:outside') {
    return (
      <article className="book-cover book-cover-front">
        <div className="book-cover-ornament" aria-hidden="true">✦</div>
        <p>{language === 'ar' ? 'ليلا' : 'Leela'}</p>
        <h2>{language === 'ar' ? 'الزهور والفواكه' : 'Flowers & Fruits'}</h2>
        <small>{language === 'ar' ? 'قطر' : 'Qatar'}</small>
      </article>
    )
  }

  if (key === 'cover:back:outside') {
    return (
      <article className="book-cover book-cover-back">
        <p>{language === 'ar' ? 'ليلا' : 'Leela'}</p>
        <h2>{language === 'ar' ? 'تواصل معنا' : 'Get in touch'}</h2>
      </article>
    )
  }

  if (key === 'cover:front:inside' || key === 'cover:back:inside') {
    return (
      <article className="book-page book-endpaper">
        <span className="book-endpaper-mark">L</span>
      </article>
    )
  }

  if (key === 'front:0') {
    return (
      <article className="book-page book-page-feature">
        <p className="book-page-eyebrow">{copy.hero.location}</p>
        <h2>{copy.hero.title}</h2>
        <p className="book-page-lead">{copy.hero.subtitle}</p>
        <img src="/images/luxurious-floral-living-room.webp" alt={copy.services.homeImageAlt} loading="lazy" />
        <LocalLink to="/" language={language}>{language === 'ar' ? 'اكتشف الصفحة الرئيسية' : 'Explore the homepage'}</LocalLink>
      </article>
    )
  }

  if (key === 'back:0') {
    return (
      <article className="book-page">
        <p className="book-page-eyebrow">{copy.pages.about.eyebrow}</p>
        <h2>{copy.pages.about.title}</h2>
        <p>{copy.pages.about.description}</p>
        <ul className="book-page-list">
          {copy.pages.about.points.slice(0, 3).map(point => <li key={point}>{point}</li>)}
        </ul>
        <LocalLink to="/about" language={language}>{copy.pages.about.cta}</LocalLink>
      </article>
    )
  }

  if (key === 'front:1') {
    return (
      <article className="book-page">
        <p className="book-page-eyebrow">{copy.services.eyebrow}</p>
        <h2>{copy.services.homeTitle}</h2>
        <p>{copy.services.homeDescription}</p>
        <img src={copy.services.homeImageAlt ? '/images/home-decoration-living-room.webp' : '/images/home-decoration-living-room.webp'} alt={copy.services.homeImageAlt} loading="lazy" />
        <div className="book-page-actions">
          <LocalLink to="/home-flower-decoration" language={language}>{copy.navigation.homeDecoration}</LocalLink>
          <LocalLink to="/home-flower-decoration" language={language}>{language === 'ar' ? 'اكتشف' : 'Explore'}</LocalLink>
        </div>
      </article>
    )
  }

  if (key === 'back:1') {
    return (
      <article className="book-page">
        <p className="book-page-eyebrow">{copy.services.wholesaleTitle}</p>
        <h2>{language === 'ar' ? 'الزهور والفواكه للأعمال' : 'Flowers & fruit for business'}</h2>
        <p>{copy.services.wholesaleDescription}</p>
        <img src="/images/bulk-wholesale-doha-sunset.webp" alt={copy.services.wholesaleImageAlt} loading="lazy" />
        <div className="book-page-actions">
          <LocalLink to="/wholesale-flowers-qatar" language={language}>{copy.navigation.wholesaleFlowers}</LocalLink>
          <LocalLink to="/fresh-fruits-qatar" language={language}>{copy.navigation.freshFruits}</LocalLink>
        </div>
      </article>
    )
  }

  if (key === 'front:2') {
    return (
      <article className="book-page">
        <p className="book-page-eyebrow">{copy.pages.contact.eyebrow}</p>
        <h2>{copy.pages.contact.title}</h2>
        <p>{copy.pages.contact.description}</p>
        <div className="book-contact-details">
          <strong>{copy.contact.location}</strong>
          <span>{copy.footer.locationValue}</span>
          {copy.footer.whatsappValue && <span>{copy.footer.whatsappValue}</span>}
        </div>
        <LocalLink to="/contact" language={language}>{copy.contact.title}</LocalLink>
      </article>
    )
  }

  return (
    <article className="book-page book-page-closing">
      <p className="book-page-eyebrow">{language === 'ar' ? 'استكشف ليلا' : 'Explore Leela'}</p>
      <h2>{language === 'ar' ? 'تواصل بشكل شخصي' : 'Speak with us personally'}</h2>
      <p>{copy.contact.description}</p>
      <div className="book-page-actions">
        <LocalLink to="/flower-delivery-doha" language={language}>{copy.navigation.flowerDelivery}</LocalLink>
        <LocalLink to="/contact" language={language}>{copy.navigation.contact}</LocalLink>
      </div>
    </article>
  )
}

export default BookPage
