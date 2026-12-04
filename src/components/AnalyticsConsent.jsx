import { useEffect, useState } from 'react'
import useLanguage from '../i18n/useLanguage'
import {
  analyticsConfigured,
  enableAnalyticsIfConsented,
  getAnalyticsConsent,
  setAnalyticsConsent,
  subscribeToAnalyticsSettings,
} from '../services/analytics'
import './AnalyticsConsent.css'

function AnalyticsConsent() {
  const { copy } = useLanguage()
  const [consent, setConsent] = useState(getAnalyticsConsent)
  const [isOpen, setIsOpen] = useState(() => analyticsConfigured && getAnalyticsConsent() !== 'granted' && getAnalyticsConsent() !== 'denied')
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    if (consent === 'granted') enableAnalyticsIfConsented()
    return subscribeToAnalyticsSettings(() => {
      setStorageError(false)
      setIsOpen(true)
    })
  }, [consent])

  if (!analyticsConfigured || !isOpen) return null

  function chooseConsent(value) {
    if (!setAnalyticsConsent(value)) {
      setStorageError(true)
      return
    }

    setConsent(value)
    setIsOpen(false)
  }

  return (
    <aside className="analytics-consent" role="region" aria-labelledby="analytics-consent-title">
      <div className="analytics-consent-copy">
        <h2 id="analytics-consent-title">{copy.privacy.title}</h2>
        <p>{copy.privacy.description}</p>
        {storageError && <p className="analytics-consent-error" role="alert">{copy.privacy.storageError}</p>}
      </div>
      <div className="analytics-consent-actions">
        <button type="button" className="analytics-consent-decline" onClick={() => chooseConsent('denied')}>
          {copy.privacy.reject}
        </button>
        <button type="button" className="analytics-consent-accept" onClick={() => chooseConsent('granted')}>
          {copy.privacy.accept}
        </button>
      </div>
    </aside>
  )
}

export default AnalyticsConsent
