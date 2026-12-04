const configuredMeasurementId = import.meta.env.VITE_GA4_ID?.trim() || ''
const GA4_ID_PATTERN = /^G-[A-Z0-9]+$/i
const CONSENT_STORAGE_KEY = 'leela-analytics-consent'
const SETTINGS_EVENT = 'leela:open-analytics-settings'
const deniedConsent = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
}
const grantedConsent = {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
}

if (configuredMeasurementId && !GA4_ID_PATTERN.test(configuredMeasurementId)) {
  console.error('VITE_GA4_ID must be a valid Google Analytics 4 measurement ID such as G-XXXXXXXXXX.')
}

export const analyticsConfigured = GA4_ID_PATTERN.test(configuredMeasurementId)

let currentConsent = 'unknown'
let consentRead = false
let analyticsInitialized = false

export function getAnalyticsConsent() {
  if (!consentRead && typeof window !== 'undefined') {
    try {
      const savedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY)
      currentConsent = savedConsent === 'granted' || savedConsent === 'denied' ? savedConsent : 'unknown'
    } catch (error) {
      console.error('Unable to read analytics consent from local storage.', error)
      currentConsent = 'unavailable'
    }

    consentRead = true
  }

  return currentConsent
}

function initializeAnalytics() {
  if (!analyticsConfigured || analyticsInitialized || typeof window === 'undefined') return

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('consent', 'default', deniedConsent)
  window.gtag('consent', 'update', currentConsent === 'granted' ? grantedConsent : deniedConsent)
  window.gtag('config', configuredMeasurementId, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(configuredMeasurementId)}`
  script.addEventListener('error', () => {
    console.error('Google Analytics could not be loaded.')
  }, { once: true })
  document.head.appendChild(script)
  analyticsInitialized = true
}

export function enableAnalyticsIfConsented() {
  if (getAnalyticsConsent() !== 'granted' || !analyticsConfigured) return

  const wasInitialized = analyticsInitialized
  initializeAnalytics()
  if (!wasInitialized) {
    window.gtag('event', 'page_view', {
      page_location: window.location.href,
      page_title: document.title,
    })
  }
}

export function setAnalyticsConsent(consent) {
  if (consent !== 'granted' && consent !== 'denied') {
    throw new Error('Analytics consent must be either "granted" or "denied".')
  }

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent)
  } catch (error) {
    console.error('Unable to save analytics consent to local storage.', error)
    currentConsent = 'unavailable'
    consentRead = true
    if (analyticsInitialized) window.gtag('consent', 'update', deniedConsent)
    return false
  }

  currentConsent = consent
  consentRead = true

  if (analyticsInitialized) {
    window.gtag('consent', 'update', consent === 'granted' ? grantedConsent : deniedConsent)
  }

  if (consent === 'granted') enableAnalyticsIfConsented()
  return true
}

export function trackEvent(eventName, parameters = {}) {
  if (!analyticsConfigured || getAnalyticsConsent() !== 'granted') return

  enableAnalyticsIfConsented()
  window.gtag('event', eventName, parameters)
}

export function openAnalyticsSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SETTINGS_EVENT))
  }
}

export function subscribeToAnalyticsSettings(callback) {
  if (typeof window === 'undefined') return () => {}

  window.addEventListener(SETTINGS_EVENT, callback)
  return () => window.removeEventListener(SETTINGS_EVENT, callback)
}
