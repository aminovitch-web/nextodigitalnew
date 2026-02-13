import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import frCommon from '../locales/fr/common.json'
import enCommon from '../locales/en/common.json'

type SupportedLanguage = 'fr' | 'en'

const LANGUAGE_STORAGE_KEY = 'calyptix_i18n'
const MANUAL_STORAGE_KEY = 'calyptix_i18n_manual'
const GEO_COUNTRY_CACHE_KEY = 'calyptix_geo_country'
const GEO_COUNTRY_CACHE_TS_KEY = 'calyptix_geo_country_ts'
const GEO_CACHE_TTL_MS = 24 * 60 * 60 * 1000

export const I18N_KEYS = {
  LANGUAGE_STORAGE_KEY,
  MANUAL_STORAGE_KEY,
} as const

const normalizeLanguage = (lng?: string | null): SupportedLanguage =>
  lng?.toLowerCase().startsWith('fr') ? 'fr' : 'en'

const setHtmlLang = (lng: string) => {
  if (typeof document === 'undefined') return
  document.documentElement.lang = normalizeLanguage(lng)
}

const getNavigatorLanguage = (): SupportedLanguage => {
  if (typeof navigator === 'undefined') return 'en'

  const langs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  return langs.some((lng) => lng?.toLowerCase().startsWith('fr')) ? 'fr' : 'en'
}

const countryToLanguage = (countryCode: string): SupportedLanguage =>
  countryCode.toUpperCase() === 'FR' ? 'fr' : 'en'

const asRecord = (value: unknown): Record<string, unknown> | null =>
  typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : null

const fetchJsonWithTimeout = async (url: string, timeoutMs: number) => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: controller.signal,
    })

    if (!res.ok) return null
    return (await res.json()) as unknown
  } catch {
    return null
  } finally {
    window.clearTimeout(timer)
  }
}

const getCachedCountryCode = (): string | null => {
  if (typeof window === 'undefined') return null

  const country = window.localStorage.getItem(GEO_COUNTRY_CACHE_KEY)
  const tsRaw = window.localStorage.getItem(GEO_COUNTRY_CACHE_TS_KEY)
  const ts = tsRaw ? Number(tsRaw) : 0

  if (!country || !Number.isFinite(ts)) return null
  if (Date.now() - ts > GEO_CACHE_TTL_MS) return null

  return country.toUpperCase()
}

const setCachedCountryCode = (countryCode: string) => {
  if (typeof window === 'undefined') return

  window.localStorage.setItem(GEO_COUNTRY_CACHE_KEY, countryCode.toUpperCase())
  window.localStorage.setItem(GEO_COUNTRY_CACHE_TS_KEY, String(Date.now()))
}

const detectCountryCode = async (): Promise<string | null> => {
  const cached = getCachedCountryCode()
  if (cached) return cached

  const endpoints = ['https://ipwho.is/', 'https://ipapi.co/json/']

  for (const endpoint of endpoints) {
    const data = await fetchJsonWithTimeout(endpoint, 1800)
    const rec = asRecord(data)
    const code = rec?.country_code

    if (typeof code === 'string' && code.length === 2) {
      setCachedCountryCode(code)
      return code.toUpperCase()
    }
  }

  return null
}

const applyAutomaticLanguage = async () => {
  if (typeof window === 'undefined') return

  const hasManualChoice = window.localStorage.getItem(MANUAL_STORAGE_KEY) === '1'
  if (hasManualChoice) return

  const countryCode = await detectCountryCode()
  const targetLanguage = countryCode
    ? countryToLanguage(countryCode)
    : getNavigatorLanguage()

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language)

  if (currentLanguage !== targetLanguage) {
    await i18n.changeLanguage(targetLanguage)
  }
}

if (typeof window !== 'undefined') {
  const hasManualChoice = window.localStorage.getItem(MANUAL_STORAGE_KEY) === '1'
  if (!hasManualChoice) {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY)
  }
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
      fallbackLng: 'en',
      supportedLngs: ['fr', 'en'],
      load: 'languageOnly',
      nonExplicitSupportedLngs: true,
      initImmediate: false,
      interpolation: { escapeValue: false },
      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage'],
        lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      },
      react: {
        useSuspense: true,
      },
    })
}

setHtmlLang(i18n.resolvedLanguage || i18n.language || 'en')
i18n.on('languageChanged', setHtmlLang)
void applyAutomaticLanguage()

export default i18n
