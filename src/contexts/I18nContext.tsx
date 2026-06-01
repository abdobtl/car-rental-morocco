import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

interface I18nContextValue {
  locale: string
  dir: 'ltr' | 'rtl'
  setLocale: (locale: string) => void
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'fr',
  dir: 'ltr',
  setLocale: () => {},
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation()
  const [locale, setLocaleState] = useState(i18n.language || 'fr')
  const dir: 'ltr' | 'rtl' = locale === 'ar' ? 'rtl' : 'ltr'

  function setLocale(newLocale: string) {
    i18n.changeLanguage(newLocale)
    localStorage.setItem('i18nextLng', newLocale)
    setLocaleState(newLocale)
  }

  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = locale
  }, [locale, dir])

  return (
    <I18nContext.Provider value={{ locale, dir, setLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
