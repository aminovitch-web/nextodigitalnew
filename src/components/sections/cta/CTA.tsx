import { useEffect } from 'react'

export default function CTA() {
  // On charge le script Calendly une seule fois, sans créer de badge
  useEffect(() => {
    const link = document.createElement('link')
    link.href = 'https://assets.calendly.com/assets/external/widget.css'
    link.rel = 'stylesheet'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.head.removeChild(link)
      document.body.removeChild(script)
    }
  }, [])

  return (
    <section className="section cta" aria-label="Appel à l'action final">
      <div className="container cta__inner">
        <h2 className="cta__title">Discutons de votre projet.</h2>
        <p className="cta__text">
          Un échange de 30&nbsp;minutes pour comprendre vos besoins et poser les bases du site idéal.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          {/* Ouvre Calendly dans un nouvel onglet (aucun badge ni branding) */}
          <a
            href="https://calendly.com/amineossif75017/30min"
            className="btn btn--primary btn--lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Prendre un appel 30&nbsp;min
          </a>

          <a className="btn btn--ghost btn--lg" href="#contact">
            Obtenir un devis
          </a>
        </div>
      </div>
    </section>
  )
}
