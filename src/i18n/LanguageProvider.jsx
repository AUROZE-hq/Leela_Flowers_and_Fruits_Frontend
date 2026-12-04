import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './languageContext'
import { messages } from './messages'

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  const value = useMemo(() => ({
    language,
    setLanguage,
    copy: messages[language],
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export default LanguageProvider
