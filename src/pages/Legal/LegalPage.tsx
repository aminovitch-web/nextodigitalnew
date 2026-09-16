import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { isAxeptioConfigured, openAxeptioPreferences } from '@/components/privacy/axeptio'

type LegalType = 'legal' | 'privacy' | 'cookies'

type LegalSection = {
  heading: string
  paragraphs: string[]
}

// TODO(compliance): add only owner-approved public publisher identity, professional
// address, publication director and privacy contact details. Do not infer them from
// repository data, third-party services or personal information.

export default function LegalPage({ type }: { type: LegalType }) {
  const { t, i18n } = useTranslation()
  const pageKey = `legalPages.${type}`
  const title = t(`${pageKey}.title`)
  const intro = t(`${pageKey}.intro`)
  const sections = t(`${pageKey}.sections`, { returnObjects: true }) as LegalSection[]

  useEffect(() => {
    document.title = `${title} | Calyptix`
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', intro)
  }, [intro, title])

  return (
    <main className="legal-page section" id="contenu">
      <div className="container legal-page__inner">
        <header className="section__head">
          <h1 className="section__title">{title}</h1>
          <p className="section__subtitle">{intro}</p>
          <p className="legal-page__updated">{t(`${pageKey}.updated`)}</p>
        </header>
        <div className="legal-page__content card">
          {sections.map(({ heading, paragraphs }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {type === 'cookies' && isAxeptioConfigured(i18n.resolvedLanguage || i18n.language) && (
            <button type="button" className="btn btn--sm btn--ghost legal-page__cookie-settings" onClick={openAxeptioPreferences}>
              {t('cookiePolicy.manage_preferences')}
            </button>
          )}
        </div>
        <p className="legal-page__back"><a href="/#top">{t('legalPages.back_to_site')}</a></p>
      </div>
    </main>
  )
}
