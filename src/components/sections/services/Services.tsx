export default function Services() {
  return (
    <section id="services" className="section services" aria-label="Services et résultats">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">Résultats concrets</h2>
          <p className="section__subtitle">Des sites clairs, rapides et fiables, construits avec des technologies modernes et stables.</p>
        </header>

        <div className="grid grid--3 services__grid">

          <article className="card service">
            <div className="service__icon" aria-hidden="true">★</div>
            <h3 className="service__title">Design & UX</h3>
            <p className="service__text">
              Un design propre et moderne pour présenter votre activité de manière claire et professionnelle.
            </p>
          </article>

          <article className="card service">
            <div className="service__icon" aria-hidden="true">⚡</div>
            <h3 className="service__title">Développement Web</h3>
            <p className="service__text">
              Sites rapides, stables et agréables à utiliser, développés avec des technologies modernes.
            </p>
          </article>

          <article className="card service">
            <div className="service__icon" aria-hidden="true">↑</div>
            <h3 className="service__title">Visibilité Google</h3>
            <p className="service__text">
              Structure propre et bonnes pratiques SEO pour améliorer votre présence sur Google.
            </p>
          </article>

        </div>
      </div>
    </section>
  )
}
