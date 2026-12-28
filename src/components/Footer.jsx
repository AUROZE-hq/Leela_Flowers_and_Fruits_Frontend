import { Camera, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { siteConfig } from '../config/siteConfig'
import { getLocalizedPath } from '../i18n/localeRouting'
import useLanguage from '../i18n/useLanguage'
import { analyticsConfigured, openAnalyticsSettings, trackEvent } from '../services/analytics'
import Ltr from './Ltr'
import './Footer.css'

const copyrightYear = new Date().getFullYear()

function FooterContact({ Icon, label, value, href, eventName }) {
  const content = (
    <>
      <Icon aria-hidden="true" />
      <span><small>{label}</small>{href ? <Ltr>{value}</Ltr> : value}</span>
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
  const { language, copy, t } = useLanguage()
  const localizedPath = path => getLocalizedPath(path, language)

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img
            src={siteConfig.logoPath}
            alt=""
            width={siteConfig.imageDimensions[siteConfig.logoPath].width}
            height={siteConfig.imageDimensions[siteConfig.logoPath].height}
            loading="lazy"
          />
          <span className="footer-name">{t(siteConfig.businessName)}</span>
          <span className="footer-tagline">{copy.footer.brandLabel}</span>
          <p>{copy.footer.tagline}</p>
        </div>

        <address className="footer-details">
          <h2>{copy.footer.location}</h2>
          <div>
            <MapPin aria-hidden="true" />
            <span><small>{copy.footer.location}</small>{copy.footer.locationValue}</span>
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
          {siteConfig.secondaryPhoneNumber && (
            <FooterContact
              Icon={Phone}
              label={copy.footer.phone}
              value={siteConfig.secondaryPhoneNumber}
              href={`tel:+${siteConfig.secondaryPhoneNumber.replace(/\D/g, '')}`}
              eventName="phone_click"
            />
          )}
          <FooterContact Icon={Mail} label={copy.header.email} value={siteConfig.emailAddress || copy.footer.pending} href={siteConfig.emailAddress ? `mailto:${siteConfig.emailAddress}` : ''} eventName="email_click" />
          {analyticsConfigured && (
            <button className="footer-privacy-button" type="button" onClick={openAnalyticsSettings}>
              {copy.privacy.manage}
            </button>
          )}
        </nav>
        <nav className="footer-page-links" aria-label={copy.navigation.primary}>
          <h2>{copy.navigation.pages}</h2>
          <Link to={localizedPath('/')}>{copy.navigation.home}</Link>
          <Link to={localizedPath('/about')}>{copy.navigation.about}</Link>
          <Link to={localizedPath('/contact')}>{copy.navigation.contact}</Link>
          <Link to={localizedPath('/flower-delivery-doha')}>{copy.navigation.flowerDelivery}</Link>
          <Link to={localizedPath('/flower-bouquets-qatar')}>{copy.navigation.flowerBouquets}</Link>
          <Link to={localizedPath('/home-flower-decoration')}>{copy.navigation.homeDecoration}</Link>
          <Link to={localizedPath('/wholesale-flowers-qatar')}>{copy.navigation.wholesaleFlowers}</Link>
          <Link to={localizedPath('/fresh-fruits-qatar')}>{copy.navigation.freshFruits}</Link>
          <Link to={localizedPath('/hotel-corporate-flower-decoration')}>{copy.navigation.hotelDecoration}</Link>
          <Link to={localizedPath('/wedding-event-flower-decoration')}>{copy.navigation.weddingEventDecoration}</Link>
          <Link to={localizedPath('/institutional-flower-decoration-qatar')}>{copy.navigation.institutionalDecoration}</Link>
          <Link to={localizedPath('/wholesale-fruits-qatar')}>{copy.navigation.wholesaleFruits}</Link>
        </nav>
      </div>
      <div className="footer-copyright">
        © {copyrightYear} {t(siteConfig.businessName)}. {copy.footer.copyright}
      </div>
    </footer>
  )
}

export default Footer
