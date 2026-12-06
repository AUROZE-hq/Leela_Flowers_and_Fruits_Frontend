import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router'
import { LanguageContext } from './languageContext'
import { getLocaleRoute } from './localeRouting'
import { messages } from './messages'

function LanguageProvider({ children }) {
  const { pathname } = useLocation()
  const { language } = getLocaleRoute(pathname)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  const value = useMemo(() => ({
    language,
    copy: messages[language],
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export default LanguageProvider
