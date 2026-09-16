import { useTranslation } from 'react-i18next'

export default function CTA() {
  const { t } = useTranslation()

  return (
    <section className="section cta" aria-label={t('cta.section_aria')}>
      <div className="container cta__inner">
        <h2 className="cta__title">{t('cta.title')}</h2>
        <p className="cta__text">{t('cta.text')}</p>

        <div className="cta__actions">
          <a
            href="https://calendly.com/calyptixdev/30min"
            className="btn btn--primary btn--lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('cta.call_30')}
          </a>

          <a className="btn btn--ghost btn--lg" href="#contact">
            {t('cta.quote')}
          </a>
        </div>
      </div>
    </section>
  )
}
