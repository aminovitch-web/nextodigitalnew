import * as klaro from 'klaro/dist/klaro-no-css'
import type { KlaroConfig } from 'klaro/dist/klaro-no-css'

import 'klaro/dist/klaro.css'
import './_Klaro.scss'

declare global {
  interface Window {
    dataLayer?: unknown[][]
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

const ANALYTICS_SCRIPT_ID = 'calyptix-google-analytics'
const CONSENT_COOKIE_NAME = 'calyptix_consent'
const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

let activeConfig: KlaroConfig | undefined

const getLanguage = (language: string): 'fr' | 'en' =>
  language.toLowerCase().startsWith('fr') ? 'fr' : 'en'

const getAnalyticsDisableKey = (id: string): `ga-disable-${string}` => `ga-disable-${id}`

const getAnalyticsCookieDomains = () => {
  const hostname = window.location.hostname
  const labels = hostname.split('.')
  const registrableDomain = labels.length > 1 ? labels.slice(-2).join('.') : undefined

  return [...new Set([undefined, hostname, `.${hostname}`, registrableDomain, registrableDomain && `.${registrableDomain}`])]
}

const removeAnalyticsCookies = () => {
  const cookieNames = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=', 1)[0]?.trim())
    .filter((name): name is string => Boolean(name && (name === '_ga' || name.startsWith('_ga_'))))

  for (const name of cookieNames) {
    for (const domain of getAnalyticsCookieDomains()) {
      const domainPart = domain ? `; Domain=${domain}` : ''
      document.cookie = `${name}=; Max-Age=0; Path=/${domainPart}; SameSite=Lax`
    }
  }
}

const denyAnalyticsStorage = () => {
  if (!window.gtag) return

  window.gtag('consent', 'update', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
}

const startAnalytics = () => {
  if (!measurementId || document.getElementById(ANALYTICS_SCRIPT_ID)) return

  window[getAnalyticsDisableKey(measurementId)] = false
  window.dataLayer ??= []
  window.gtag ??= (...args: unknown[]) => window.dataLayer?.push(args)
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
  })
  window.gtag('js', new Date())
  window.gtag('config', measurementId)

  const script = document.createElement('script')
  script.id = ANALYTICS_SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)
}

const stopAnalytics = () => {
  if (measurementId) {
    window[getAnalyticsDisableKey(measurementId)] = true
  }

  denyAnalyticsStorage()
  document.getElementById(ANALYTICS_SCRIPT_ID)?.remove()
  removeAnalyticsCookies()
}

const translations = {
  fr: {
    decline: 'Tout refuser',
    ok: 'Tout accepter',
    save: 'Enregistrer mes choix',
    close: 'Fermer',
    privacyPolicyUrl: '/politique-confidentialite',
    privacyPolicy: { name: 'politique de confidentialité' },
    consentNotice: {
      title: 'Vos préférences de confidentialité',
      description: 'Nous utilisons des stockages nécessaires au fonctionnement du site. Vous pouvez aussi accepter ou refuser la mesure d’audience.',
      learnMore: 'Personnaliser',
    },
    consentModal: {
      title: 'Personnaliser vos préférences',
      description: 'Les services nécessaires restent actifs. La mesure d’audience est facultative et peut être modifiée ou retirée à tout moment.',
    },
    purposes: {
      functional: { title: 'Nécessaires', description: 'Ces stockages sont nécessaires au fonctionnement et à la mémorisation de vos préférences.' },
      analytics: { title: 'Mesure d’audience', description: 'Ces données nous aident à comprendre l’utilisation du site.' },
    },
    service: {
      required: { title: '(toujours requis)', description: 'Ce service est toujours nécessaire.' },
    },
    site_preferences: { title: 'Préférences du site', description: 'Mémorise votre choix de langue et vos préférences de consentement.' },
    google_analytics: { title: 'Google Analytics', description: 'Mesure d’audience facultative, activée uniquement avec votre accord.' },
  },
  en: {
    decline: 'Reject all',
    ok: 'Accept all',
    save: 'Save my choices',
    close: 'Close',
    privacyPolicyUrl: '/politique-confidentialite',
    privacyPolicy: { name: 'privacy policy' },
    consentNotice: {
      title: 'Your privacy preferences',
      description: 'We use storage that is necessary for the website to work. You may also accept or refuse audience measurement.',
      learnMore: 'Customize',
    },
    consentModal: {
      title: 'Customize your preferences',
      description: 'Necessary services stay enabled. Audience measurement is optional and can be changed or withdrawn at any time.',
    },
    purposes: {
      functional: { title: 'Necessary', description: 'This storage is needed for the website to work and remember your preferences.' },
      analytics: { title: 'Analytics', description: 'This data helps us understand how the website is used.' },
    },
    service: {
      required: { title: '(always required)', description: 'This service is always required.' },
    },
    site_preferences: { title: 'Website preferences', description: 'Remembers your language choice and consent preferences.' },
    google_analytics: { title: 'Google Analytics', description: 'Optional audience measurement, enabled only with your consent.' },
  },
}

const createConfig = (language: 'fr' | 'en'): KlaroConfig => ({
  version: 1,
  elementID: 'calyptix-klaro',
  storageMethod: 'cookie',
  cookieName: CONSENT_COOKIE_NAME,
  cookieExpiresAfterDays: 120,
  lang: language,
  fallbackLang: 'en',
  mustConsent: false,
  acceptAll: true,
  hideDeclineAll: false,
  hideLearnMore: false,
  showNoticeTitle: true,
  groupByPurpose: true,
  styling: { theme: ['light', 'top', 'wide'] },
  translations,
  services: [
    {
      name: 'site_preferences',
      purposes: ['functional'],
      required: true,
    },
    {
      name: 'google_analytics',
      purposes: ['analytics'],
      default: false,
      cookies: [/^_ga(?:_.+)?$/],
      callback: (consent) => {
        if (consent) startAnalytics()
        else stopAnalytics()
      },
    },
  ],
})

export const activateKlaro = (language: string) => {
  activeConfig = createConfig(getLanguage(language))
  klaro.setup(activeConfig)
}

export const openKlaroPreferences = () => {
  if (!activeConfig) return false

  klaro.show(activeConfig, true)
  return true
}
