import { Camera, Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import useLanguage from '../i18n/useLanguage'
import { trackEvent } from '../services/analytics'
import './Header.css'

function SocialLink({ href, Icon, label, pending, detail, eventName }) {
  const content = <Icon aria-hidden="true" />
  const accessibleLabel = detail ? `${label}: ${detail}` : `${label}. ${pending}`

  if (!href) {
    return (
      <span className="social-link social-link-pending" aria-label={accessibleLabel} title={pending}>
        {content}
      </span>
    )
  }

  const isExternal = href.startsWith('http')

  return (
    <a className="social-link" href={href} aria-label={accessibleLabel} title={detail} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noreferrer' : undefined} onClick={() => trackEvent(eventName)}>
      {content}
    </a>
  )
}

function Header() {
  const [logoMissing, setLogoMissing] = useState(false)
  const { language, setLanguage, copy } = useLanguage()

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-link" href="/" aria-label={copy.header.homeLabel}>
          {!logoMissing && (
            <img
              className="brand-logo"
              src={siteConfig.logoPath}
              alt=""
              onError={() => setLogoMissing(true)}
            />
          )}
          <span className="brand-wordmark">
            <strong>{siteConfig.wordmark}</strong>
            <small>{siteConfig.businessName}</small>
          </span>
        </a>

        <div className="header-actions">
          <div className="header-contact-details">
            {siteConfig.whatsappUrl && (
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click')}>
                <MessageCircle aria-hidden="true" />
                <span>{siteConfig.whatsappNumber}</span>
              </a>
            )}
            {siteConfig.emailAddress && (
              <a href={`mailto:${siteConfig.emailAddress}`} onClick={() => trackEvent('email_click')}>
                <Mail aria-hidden="true" />
                <span>{siteConfig.emailAddress}</span>
              </a>
            )}
          </div>

          <div className="language-switcher" role="group" aria-label={copy.header.language}>
            <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" lang="ar" aria-pressed={language === 'ar'} onClick={() => setLanguage('ar')}>العربية</button>
          </div>

          <nav className="social-links" aria-label={copy.header.socialLabel}>
            <SocialLink href={siteConfig.instagramUrl} Icon={Camera} label={copy.header.instagram} pending={copy.header.pending} detail={`@${siteConfig.instagramUsername}`} eventName="instagram_click" />
            <SocialLink href={siteConfig.whatsappUrl} Icon={MessageCircle} label={copy.header.whatsapp} pending={copy.header.pending} detail={siteConfig.whatsappNumber} eventName="whatsapp_click" />
            <SocialLink href={siteConfig.emailAddress ? `mailto:${siteConfig.emailAddress}` : ''} Icon={Mail} label={copy.header.email} pending={copy.header.pending} detail={siteConfig.emailAddress} eventName="email_click" />
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
