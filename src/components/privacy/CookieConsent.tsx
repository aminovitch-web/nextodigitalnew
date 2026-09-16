import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const CONSENT_KEY = 'calyptix_analytics_consent'

function loadAnalytics() {
  if (document.querySelector('script[data-calyptix-analytics]')) return
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-59ZYR5HT9G'
  script.dataset.calyptixAnalytics = 'true'
  document.head.appendChild(script)
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(['js', new Date()])
  window.dataLayer.push(['config', 'G-59ZYR5HT9G'])
}

function disableAnalytics() {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(['consent', 'update', { analytics_storage: 'denied' }])
  document.querySelector('script[data-calyptix-analytics]')?.remove()
}

declare global {
  interface Window { dataLayer: unknown[] }
}

export default function CookieConsent() {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const openSettings = () => setVisible(true)
    window.addEventListener('calyptix:open-cookie-settings', openSettings)
    const choice = window.localStorage.getItem(CONSENT_KEY)
    if (choice === 'accepted') loadAnalytics()
    setVisible(!choice)
    return () => window.removeEventListener('calyptix:open-cookie-settings', openSettings)
  }, [])

  const choose = (accepted: boolean) => {
    window.localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'refused')
    if (accepted) loadAnalytics()
    else disableAnalytics()
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside className="cookie-consent" aria-label={t('cookieConsent.aria')}>
      <p>{t('cookieConsent.message')} <a href="/cookies">{t('cookieConsent.learn_more')}</a>.</p>
      <div className="cookie-consent__actions">
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => choose(false)}>{t('cookieConsent.refuse')}</button>
        <button type="button" className="btn btn--sm btn--primary" onClick={() => choose(true)}>{t('cookieConsent.accept')}</button>
      </div>
    </aside>
  )
}
