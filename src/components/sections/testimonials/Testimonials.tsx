import { useTranslation } from 'react-i18next'

type TestimonialItem = {
  quote: string
  name: string
  role: string
}

export default function Testimonials() {
  const { t } = useTranslation()
  const items = t('testimonials.items', { returnObjects: true }) as TestimonialItem[]

  return (
    <section id="temoignages" className="section testimonials" aria-label={t('testimonials.section_aria')}>
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('testimonials.title')}</h2>
          <p className="section__subtitle">{t('testimonials.subtitle')}</p>
        </header>

        <div className="testimonials__track">
          {items.map((item, index) => (
            <figure key={item.name + index} className="testimonial card">
              <blockquote className="testimonial__quote">{item.quote}</blockquote>
              <figcaption className="testimonial__author">
                <img className="testimonial__avatar" src={`https://picsum.photos/seed/avatar${index + 1}/96/96`} alt="" />
                <div><strong>{item.name}</strong><br />{item.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
