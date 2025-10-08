export default function Testimonials() {
    return (
      <section id="temoignages" className="section testimonials" aria-label="Témoignages clients">
        <div className="container">
          <header className="section__head">
            <h2 className="section__title">Ils recommandent</h2>
            <p className="section__subtitle">Des collaborations simples, des livrables propres.</p>
          </header>
  
          <div className="testimonials__track">
            <figure className="testimonial card">
              <blockquote className="testimonial__quote">“Architecture front solide et résultats mesurables.”</blockquote>
              <figcaption className="testimonial__author">
                <img className="testimonial__avatar" src="https://picsum.photos/seed/avatar1/96/96" alt="" />
                <div><strong>Julie M.</strong><br />Co-fondatrice, Studio B.</div>
              </figcaption>
            </figure>
            <figure className="testimonial card">
              <blockquote className="testimonial__quote">“Temps de chargement divisés par 3, parcours clair.”</blockquote>
              <figcaption className="testimonial__author">
                <img className="testimonial__avatar" src="https://picsum.photos/seed/avatar2/96/96" alt="" />
                <div><strong>Charles L.</strong><br />CEO, SaaS C.</div>
              </figcaption>
            </figure>
            <figure className="testimonial card">
              <blockquote className="testimonial__quote">“Design précis, aucune dette technique.”</blockquote>
              <figcaption className="testimonial__author">
                <img className="testimonial__avatar" src="https://picsum.photos/seed/avatar3/96/96" alt="" />
                <div><strong>Hélène M.</strong><br />Marketing, Cabinet A.</div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    )
  }
  