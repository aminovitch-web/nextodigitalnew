import { useTranslation } from 'react-i18next'

export default function Services() {
  const { t } = useTranslation()

  return (
    <section id="services" className="section services" aria-label={t('servicesSection.section_aria')}>
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('servicesSection.title')}</h2>
          <p className="section__subtitle">{t('servicesSection.subtitle')}</p>
        </header>

        <div className="services__list">
          <article className="service">
            <h3 className="service__title">{t('servicesSection.cards.design.title')}</h3>
            <p className="service__text">{t('servicesSection.cards.design.text')}</p>
          </article>

          <article className="service">
            <h3 className="service__title">{t('servicesSection.cards.dev.title')}</h3>
            <p className="service__text">{t('servicesSection.cards.dev.text')}</p>
          </article>

          <article className="service">
            <h3 className="service__title">{t('servicesSection.cards.seo.title')}</h3>
            <p className="service__text">{t('servicesSection.cards.seo.text')}</p>
          </article>
        </div>
      </div>
    </section>
  )
}
