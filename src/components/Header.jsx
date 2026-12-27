import { Camera, Mail, Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { siteConfig } from '../config/siteConfig'
import { getLocalizedPath } from '../i18n/localeRouting'
import useLanguage from '../i18n/useLanguage'
import { trackEvent } from '../services/analytics'
import Ltr from './Ltr'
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
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const menuNavRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { language, copy, t } = useLanguage()
  const localizedPath = path => getLocalizedPath(path, language)
  const changeLanguage = nextLanguage => {
    setIsMenuOpen(false)
    navigate(getLocalizedPath(pathname, nextLanguage))
  }
  const closeMenuOnLinkClick = event => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setIsMenuOpen(false)
    }
  }
  const closeMenuOnEscape = event => {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  useEffect(() => {
    if (isMenuOpen) menuNavRef.current?.querySelector('a')?.focus()
  }, [isMenuOpen])

  return (
    <header className="site-header" onKeyDown={closeMenuOnEscape}>
      <div className="header-inner">
        <Link className="brand-link" to={localizedPath('/')} aria-label={copy.header.homeLabel}>
          {!logoMissing && (
            <img
              className="brand-logo"
              src={siteConfig.logoPath}
              alt=""
              width={siteConfig.imageDimensions[siteConfig.logoPath].width}
              height={siteConfig.imageDimensions[siteConfig.logoPath].height}
              onError={() => setLogoMissing(true)}
            />
          )}
          <span className="brand-wordmark">
            <img
              className="brand-wordmark-image"
              src="/images/leela-wordmark.png"
              alt="Leela"
              width={siteConfig.imageDimensions['/images/leela-wordmark.png'].width}
              height={siteConfig.imageDimensions['/images/leela-wordmark.png'].height}
              loading="eager"
              decoding="async"
            />
            <small>{copy.header.brandSubtitle}</small>
          </span>
        </Link>

        <nav
          ref={menuNavRef}
          id="primary-navigation"
          className={`primary-nav${isMenuOpen ? ' is-open' : ''}`}
          aria-label={copy.navigation.primary}
          onClick={closeMenuOnLinkClick}
        >
          <Link to={localizedPath('/')}>{copy.navigation.home}</Link>
          <Link to={localizedPath('/about')}>{copy.navigation.about}</Link>
          <Link to={localizedPath('/contact')}>{copy.navigation.contact}</Link>
          <details className="primary-nav-services">
            <summary>{copy.navigation.services}</summary>
            <div className="primary-nav-dropdown">
              <Link to={localizedPath('/flower-delivery-doha')}>{copy.navigation.flowerDelivery}</Link>
              <Link to={localizedPath('/flower-bouquets-qatar')}>{copy.navigation.flowerBouquets}</Link>
              <Link to={localizedPath('/home-flower-decoration')}>{copy.navigation.homeDecoration}</Link>
              <Link to={localizedPath('/wholesale-flowers-qatar')}>{copy.navigation.wholesaleFlowers}</Link>
              <Link to={localizedPath('/fresh-fruits-qatar')}>{copy.navigation.freshFruits}</Link>
              <Link to={localizedPath('/hotel-corporate-flower-decoration')}>{copy.navigation.hotelDecoration}</Link>
              <Link to={localizedPath('/wedding-event-flower-decoration')}>{copy.navigation.weddingEventDecoration}</Link>
              <Link to={localizedPath('/institutional-flower-decoration-qatar')}>{copy.navigation.institutionalDecoration}</Link>
              <Link to={localizedPath('/wholesale-fruits-qatar')}>{copy.navigation.wholesaleFruits}</Link>
            </div>
          </details>
            <nav className="mobile-menu-socials" aria-label={copy.header.socialLabel}>
              <SocialLink href={siteConfig.instagramUrl} Icon={Camera} label={copy.header.instagram} pending={copy.header.pending} detail={`@${siteConfig.instagramUsername}`} eventName="instagram_click" />
              <SocialLink href={siteConfig.whatsappUrl} Icon={MessageCircle} label={copy.header.whatsapp} pending={copy.header.pending} detail={siteConfig.whatsappNumber} eventName="whatsapp_click" />
              <SocialLink href={siteConfig.emailAddress ? `mailto:${siteConfig.emailAddress}` : ''} Icon={Mail} label={copy.header.email} pending={copy.header.pending} detail={siteConfig.emailAddress} eventName="email_click" />
            </nav>
        </nav>

        <div className="header-actions">
          <div className="header-contact-details">
            {siteConfig.whatsappUrl && (
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click')}>
                <MessageCircle aria-hidden="true" />
                <span><Ltr>{siteConfig.whatsappNumber}</Ltr></span>
              </a>
            )}
            {siteConfig.emailAddress && (
              <a href={`mailto:${siteConfig.emailAddress}`} onClick={() => trackEvent('email_click')}>
                <Mail aria-hidden="true" />
                <span><Ltr>{siteConfig.emailAddress}</Ltr></span>
              </a>
            )}
          </div>

          <div className="language-switcher" role="group" aria-label={copy.header.language}>
            <button type="button" aria-pressed={language === 'en'} lang="en" onClick={() => changeLanguage('en')}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" lang="ar" aria-pressed={language === 'ar'} onClick={() => changeLanguage('ar')}>العربية</button>
          </div>

          <nav className="social-links" aria-label={copy.header.socialLabel}>
            <SocialLink href={siteConfig.instagramUrl} Icon={Camera} label={copy.header.instagram} pending={copy.header.pending} detail={`@${siteConfig.instagramUsername}`} eventName="instagram_click" />
            <SocialLink href={siteConfig.whatsappUrl} Icon={MessageCircle} label={copy.header.whatsapp} pending={copy.header.pending} detail={siteConfig.whatsappNumber} eventName="whatsapp_click" />
            <SocialLink href={siteConfig.emailAddress ? `mailto:${siteConfig.emailAddress}` : ''} Icon={Mail} label={copy.header.email} pending={copy.header.pending} detail={siteConfig.emailAddress} eventName="email_click" />
          </nav>

          <button
            ref={menuButtonRef}
            className="mobile-menu-toggle"
            type="button"
            aria-label={isMenuOpen ? copy.header.closeMenu : copy.header.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen(open => !open)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
