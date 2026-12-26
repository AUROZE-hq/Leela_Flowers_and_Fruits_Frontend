import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router'
import { LanguageContext } from './languageContext'
import { getLocaleRoute } from './localeRouting'
import { messages } from './messages'
import { arabicText } from './arabicText'

/** Text for the current language, with {names} filled in from `values`. */
function translate(language, text, values) {
  const template = language === 'ar' ? arabicText[text] ?? text : text
  if (!values) return template
  return template.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match)
}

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
    t: (text, values) => translate(language, text, values),
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export default LanguageProvider
