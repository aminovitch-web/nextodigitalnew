export default function Services() {
    return (
      <section id="services" className="section services" aria-label="Services et résultats">
        <div className="container">
          <header className="section__head">
            <h2 className="section__title">Résultats concrets</h2>
            <p className="section__subtitle">Interfaces nettes, parcours clairs, performances élevées.</p>
          </header>
  
          <div className="grid grid--3 services__grid">
            <article className="card service"><div className="service__icon" aria-hidden="true">★</div><h3 className="service__title">Design & UX</h3><p className="service__text">Hiérarchie visuelle, micro-interactions et conversions.</p></article>
            <article className="card service"><div className="service__icon" aria-hidden="true">⚡</div><h3 className="service__title">Front-end React</h3><p className="service__text">Composants modulaires, TS strict, perf 95+.</p></article>
            <article className="card service"><div className="service__icon" aria-hidden="true">↑</div><h3 className="service__title">SEO technique</h3><p className="service__text">Sémantique, CWV, métadonnées et schémas.</p></article>
          </div>
        </div>
      </section>
    )
  }
  