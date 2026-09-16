declare module 'klaro/dist/klaro-no-css' {
  export type KlaroService = {
    name: string
    title?: string
    purposes?: string[]
    required?: boolean
    default?: boolean
    cookies?: Array<string | RegExp>
    callback?: (consent: boolean, service: KlaroService) => void
  }

  export type KlaroConfig = {
    version: number
    elementID: string
    storageMethod: 'cookie'
    cookieName: string
    cookieExpiresAfterDays: number
    lang: 'fr' | 'en'
    fallbackLang: 'en'
    mustConsent: boolean
    acceptAll: boolean
    hideDeclineAll: boolean
    hideLearnMore: boolean
    showNoticeTitle: boolean
    groupByPurpose: boolean
    styling: { theme: string[] }
    translations: Record<string, unknown>
    services: KlaroService[]
  }

  export function setup(config: KlaroConfig): void
  export function show(config?: KlaroConfig, modal?: boolean): false
}
