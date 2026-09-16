type ConsentChoices = Record<string, boolean | undefined>
type AxeptioEventHandler = (choices: unknown) => void

type AxeptioSdk = {
  hasAcceptedVendor: (vendor: string) => boolean
  on: (event: string, handler: AxeptioEventHandler) => void
  off: (event: string, handler: AxeptioEventHandler) => void
  openCookies: () => void
  setCookiesVersion: (version: string) => void
}

declare global {
  interface Window {
    _axcb?: Array<(sdk: AxeptioSdk) => void>
    axeptioSDK?: AxeptioSdk
    axeptioSettings?: {
      clientId: string
      cookiesVersion: string
      googleConsentMode: { default: Record<string, string | number> }
    }
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const AXEPTIO_SCRIPT_ID = 'calyptix-axeptio-sdk'
const ANALYTICS_SCRIPT_ID = 'calyptix-google-analytics'
const clientId = import.meta.env.VITE_AXEPTIO_CLIENT_ID?.trim()
const analyticsVendor = import.meta.env.VITE_AXEPTIO_ANALYTICS_VENDOR?.trim()
const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

const getCookiesVersion = (language: string) => {
  const key = language.toLowerCase().startsWith('fr')
    ? 'VITE_AXEPTIO_COOKIES_VERSION_FR'
    : 'VITE_AXEPTIO_COOKIES_VERSION_EN'

  return import.meta.env[key]?.trim()
}

const hasChoices = (value: unknown): value is ConsentChoices =>
  typeof value === 'object' && value !== null

const setGtagConsent = (state: 'denied' | 'granted') => {
  window.dataLayer ??= []
  window.gtag ??= (...args: unknown[]) => window.dataLayer?.push(args)
  window.gtag('consent', 'update', {
    analytics_storage: state,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
}

const startAnalytics = () => {
  if (!measurementId || document.getElementById(ANALYTICS_SCRIPT_ID)) return

  window.dataLayer ??= []
  window.gtag ??= (...args: unknown[]) => window.dataLayer?.push(args)
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  setGtagConsent('granted')
  window.gtag('js', new Date())
  window.gtag('config', measurementId)

  const script = document.createElement('script')
  script.id = ANALYTICS_SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)
}

const stopAnalytics = () => {
  setGtagConsent('denied')
  document.getElementById(ANALYTICS_SCRIPT_ID)?.remove()
}

const applyAnalyticsConsent = (sdk: AxeptioSdk, choices?: unknown) => {
  if (!analyticsVendor || !measurementId) {
    stopAnalytics()
    return
  }

  const acceptedChoice = hasChoices(choices) ? choices[analyticsVendor] : undefined
  const isAccepted = typeof acceptedChoice === 'boolean'
    ? acceptedChoice
    : sdk.hasAcceptedVendor(analyticsVendor)

  if (isAccepted) startAnalytics()
  else stopAnalytics()
}

export const isAxeptioConfigured = (language: string) => Boolean(clientId && getCookiesVersion(language))

export const openAxeptioPreferences = () => {
  if (!window.axeptioSDK) return false
  window.axeptioSDK.openCookies()
  return true
}

export const activateAxeptio = (language: string) => {
  const cookiesVersion = getCookiesVersion(language)

  if (!clientId || !cookiesVersion) {
    stopAnalytics()
    return () => undefined
  }

  let isActive = true
  let removeListener: () => void = () => undefined

  const connect = (sdk: AxeptioSdk) => {
    if (!isActive) return

    sdk.setCookiesVersion(cookiesVersion)
    const handleChoices: AxeptioEventHandler = (choices) => applyAnalyticsConsent(sdk, choices)
    sdk.on('cookies:complete', handleChoices)
    applyAnalyticsConsent(sdk)
    removeListener = () => sdk.off('cookies:complete', handleChoices)
  }

  window.axeptioSettings = {
    clientId,
    cookiesVersion,
    googleConsentMode: {
      default: {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500,
      },
    },
  }

  if (window.axeptioSDK) {
    connect(window.axeptioSDK)
  } else {
    window._axcb ??= []
    window._axcb.push(connect)

    if (!document.getElementById(AXEPTIO_SCRIPT_ID)) {
      const script = document.createElement('script')
      script.id = AXEPTIO_SCRIPT_ID
      script.async = true
      script.src = 'https://static.axept.io/sdk.js'
      document.head.appendChild(script)
    }
  }

  return () => {
    isActive = false
    removeListener()
  }
}
