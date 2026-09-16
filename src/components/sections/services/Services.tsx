import { useTranslation } from 'react-i18next'

function ServiceIcon({ type }: { type: 'design' | 'development' | 'search' }) {
  const paths = {
    design: <><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
    development: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="14" y1="4" x2="10" y2="20" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  }[type]

  return (
    <svg className="service__icon-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths}
    </svg>
  )
}

export default function Services() {
  const { t } = useTranslation()

  return (
    <section id="services" className="section services" aria-label={t('servicesSection.section_aria')}>
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('servicesSection.title')}</h2>
          <p className="section__subtitle">{t('servicesSection.subtitle')}</p>
        </header>

        <div className="grid grid--3 services__grid">
          <article className="card service">
            <div className="service__icon"><ServiceIcon type="design" /></div>
            <h3 className="service__title">{t('servicesSection.cards.design.title')}</h3>
            <p className="service__text">{t('servicesSection.cards.design.text')}</p>
          </article>

          <article className="card service">
            <div className="service__icon"><ServiceIcon type="development" /></div>
            <h3 className="service__title">{t('servicesSection.cards.dev.title')}</h3>
            <p className="service__text">{t('servicesSection.cards.dev.text')}</p>
          </article>

          <article className="card service">
            <div className="service__icon"><ServiceIcon type="search" /></div>
            <h3 className="service__title">{t('servicesSection.cards.seo.title')}</h3>
            <p className="service__text">{t('servicesSection.cards.seo.text')}</p>
          </article>
        </div>
      </div>
    </section>
  )
}
