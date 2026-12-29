import { Camera, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router'
import Ltr from '../components/Ltr'
import { siteConfig } from '../config/siteConfig'
import { getLocalizedPath } from '../i18n/localeRouting'
import useLanguage from '../i18n/useLanguage'
import { analyticsConfigured, openAnalyticsSettings, trackEvent } from '../services/analytics'
import { createContactText } from './contactArabic'

const copyrightYear = new Date().getFullYear()

const pageLinks = [['/', 'home'], ['/about', 'about'], ['/contact', 'contact']]
const serviceLinks = [
  ['/flower-delivery-doha', 'flowerDelivery'],
  ['/flower-bouquets-qatar', 'flowerBouquets'],
  ['/home-flower-decoration', 'homeDecoration'],
  ['/wholesale-flowers-qatar', 'wholesaleFlowers'],
  ['/fresh-fruits-qatar', 'freshFruits'],
  ['/hotel-corporate-flower-decoration', 'hotelDecoration'],
  ['/wedding-event-flower-decoration', 'weddingEventDecoration'],
  ['/institutional-flower-decoration-qatar', 'institutionalDecoration'],
  ['/wholesale-fruits-qatar', 'wholesaleFruits'],
]

/** Footer used by the contact page only. Other pages use components/Footer. */
function ContactFooter() {
  const { language, copy, t: translate } = useLanguage()
  const t = createContactText(language, translate)
  const renderLinks = links => links.map(([path, key]) => (
    <li key={path}><Link to={getLocalizedPath(path, language)}>{copy.navigation[key]}</Link></li>
  ))

  return (
    <footer className="lc-footer">
      <div className="lc-footer-inner">
        <div className="lc-footer-brand">
          <img src={siteConfig.logoPath} alt="" width="768" height="768" loading="lazy" />
          <div>
            <strong>{t(siteConfig.businessName)}</strong>
            <span>{copy.footer.locationValue}</span>
            <p>{copy.footer.tagline}</p>
          </div>
        </div>
        <nav aria-label={t('Quick Links')}>
          <h2>{t('Quick Links')}</h2>
          <ul>{renderLinks(pageLinks)}</ul>
        </nav>
        <nav className="lc-footer-services" aria-label={t('Our Services')}>
          <h2>{t('Our Services')}</h2>
          <ul>{renderLinks(serviceLinks)}</ul>
        </nav>
        <address>
          <h2>{t('Contact Us')}</h2>
          <ul>
            <li><a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click')}><MessageCircle aria-hidden="true" /><Ltr>{siteConfig.whatsappNumber}</Ltr></a></li>
            {siteConfig.secondaryPhoneNumber && (
              <li><a href={`tel:+${siteConfig.secondaryPhoneNumber.replace(/\D/g, '')}`} onClick={() => trackEvent('phone_click')}><Phone aria-hidden="true" /><Ltr>{siteConfig.secondaryPhoneNumber}</Ltr></a></li>
            )}
            <li><a href={`mailto:${siteConfig.emailAddress}`} onClick={() => trackEvent('email_click')}><Mail aria-hidden="true" /><Ltr>{siteConfig.emailAddress}</Ltr></a></li>
            <li><a href="https://www.google.com/maps/search/?api=1&query=Doha%2C%20Qatar" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" />{copy.footer.locationValue}</a></li>
          </ul>
        </address>
        <div className="lc-footer-follow">
          <h2>{t('Follow Us')}</h2>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('instagram_click')}>
            <Camera aria-hidden="true" /><Ltr>@{siteConfig.instagramUsername}</Ltr>
          </a>
          <img src="/contact/skyline.svg" alt="" width="290" height="122" loading="lazy" />
        </div>
      </div>
      <div className="lc-footer-bottom">
        <span>© {copyrightYear} {t(siteConfig.businessName)}. {copy.footer.copyright}</span>
        {analyticsConfigured && <button type="button" onClick={openAnalyticsSettings}>{copy.privacy.manage}</button>}
      </div>
    </footer>
  )
}

export default ContactFooter
