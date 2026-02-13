import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import frCommon from '../locales/fr/common.json'
import enCommon from '../locales/en/common.json'

const setHtmlLang = (lng: string) => {
  if (typeof document === 'undefined') return
  const normalized = lng.startsWith('en') ? 'en' : 'fr'
  document.documentElement.lang = normalized
}

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        fr: { common: frCommon },
        en: { common: enCommon },
      },
      ns: ['common'],
      defaultNS: 'common',
      fallbackLng: 'fr',
      supportedLngs: ['fr', 'en'],
      load: 'languageOnly',
      nonExplicitSupportedLngs: true,
      initImmediate: false,
      interpolation: { escapeValue: false },
      detection: {
        order: ['localStorage'],
        caches: ['localStorage'],
        lookupLocalStorage: 'calyptix_i18n',
      },
      react: {
        useSuspense: true,
      },
    })
}

setHtmlLang(i18n.resolvedLanguage || i18n.language || 'fr')
i18n.on('languageChanged', setHtmlLang)

export default i18n
