import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { openCookieSettings } from '@/components/privacy/cookieSettings'

type LegalType = 'legal' | 'privacy' | 'cookies'

type LegalSection = {
  heading: string
  paragraphs: string[]
}

export default function LegalPage({ type }: { type: LegalType }) {
  const { t } = useTranslation()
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
        </header>
        <div className="legal-page__content card">
          {sections.map(({ heading, paragraphs }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {type === 'cookies' && (
            <button type="button" className="btn btn--sm btn--ghost legal-page__cookie-settings" onClick={openCookieSettings}>
              {t('cookieConsent.change_choice')}
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
