import { Camera, Clock, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { siteConfig } from '../config/siteConfig'
import useLanguage from '../i18n/useLanguage'
import { analyticsConfigured, openAnalyticsSettings, trackEvent } from '../services/analytics'
import './Footer.css'

const copyrightYear = new Date().getFullYear()

function FooterContact({ Icon, label, value, href, eventName }) {
  const content = (
    <>
      <Icon aria-hidden="true" />
      <span><small>{label}</small>{value}</span>
    </>
  )

  if (!href) return <div className="footer-link-pending">{content}</div>

  const isExternal = href.startsWith('http')

  return (
    <a href={href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noreferrer' : undefined} onClick={() => trackEvent(eventName)}>
      {content}
    </a>
  )
}

function Footer() {
  const { copy } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src={siteConfig.logoPath} alt="" width="58" height="58" loading="lazy" />
          <span className="footer-name">{siteConfig.businessName}</span>
          <span className="footer-tagline">{copy.footer.brandLabel}</span>
          <p>{copy.footer.tagline}</p>
        </div>

        <address className="footer-details">
          <h2>{copy.footer.location}</h2>
          <div>
            <MapPin aria-hidden="true" />
            <span><small>{copy.footer.location}</small>{siteConfig.location}</span>
          </div>
          <div>
            <Clock aria-hidden="true" />
            <span><small>{copy.footer.hours}</small>{copy.footer.hoursPending}</span>
          </div>
        </address>

        <nav className="footer-links" aria-label={copy.footer.connect}>
          <h2>{copy.footer.connect}</h2>
          <FooterContact Icon={Camera} label={copy.header.instagram} value={siteConfig.instagramUsername ? `@${siteConfig.instagramUsername}` : copy.footer.pending} href={siteConfig.instagramUrl} eventName="instagram_click" />
          <FooterContact Icon={MessageCircle} label={copy.header.whatsapp} value={siteConfig.whatsappNumber || copy.footer.pending} href={siteConfig.whatsappUrl} eventName="whatsapp_click" />
          <FooterContact Icon={Mail} label={copy.header.email} value={siteConfig.emailAddress || copy.footer.pending} href={siteConfig.emailAddress ? `mailto:${siteConfig.emailAddress}` : ''} eventName="email_click" />
          {analyticsConfigured && (
            <button className="footer-privacy-button" type="button" onClick={openAnalyticsSettings}>
              {copy.privacy.manage}
            </button>
          )}
        </nav>
        <nav className="footer-page-links" aria-label={copy.navigation.primary}>
          <h2>{copy.navigation.pages}</h2>
          <Link to="/">{copy.navigation.home}</Link>
          <Link to="/about">{copy.navigation.about}</Link>
          <Link to="/contact">{copy.navigation.contact}</Link>
          <Link to="/flower-delivery-doha">{copy.navigation.flowerDelivery}</Link>
          <Link to="/flower-bouquets-qatar">{copy.navigation.flowerBouquets}</Link>
          <Link to="/home-flower-decoration">{copy.navigation.homeDecoration}</Link>
          <Link to="/wholesale-flowers-qatar">{copy.navigation.wholesaleFlowers}</Link>
          <Link to="/fresh-fruits-qatar">{copy.navigation.freshFruits}</Link>
          <Link to="/hotel-corporate-flower-decoration">{copy.navigation.hotelDecoration}</Link>
          <Link to="/wedding-event-flower-decoration">{copy.navigation.weddingEventDecoration}</Link>
          <Link to="/institutional-flower-decoration-qatar">{copy.navigation.institutionalDecoration}</Link>
          <Link to="/wholesale-fruits-qatar">{copy.navigation.wholesaleFruits}</Link>
        </nav>
      </div>
      <div className="footer-copyright">
        © {copyrightYear} {siteConfig.businessName}. {copy.footer.copyright}
      </div>
    </footer>
  )
}

export default Footer
