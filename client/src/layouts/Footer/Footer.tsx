import { useEffect, useState } from 'react'

export default function Footer() {
  const [year, setYear] = useState<number>()
  useEffect(() => { setYear(new Date().getFullYear()) }, [])

  return (
    <footer className="footer" role="contentinfo" aria-label="Pied de page">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="brand brand--small" aria-label="Retour en haut">
            <svg className="logo" width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#C3B091"/>
                  <stop offset="100%" stopColor="#BDB76B"/>
                </linearGradient>
              </defs>
              <path d="M24 4l15 8.7v17.6L24 39 9 30.3V12.7L24 4z" fill="url(#lg)"/>
              <path d="M24 12c6 0 10 4 10 10s-4 10-10 10-10-4-10-10" fill="none" stroke="#4E342E" strokeWidth="2.4" strokeLinecap="round"/>
              <circle cx="34" cy="16" r="2.2" fill="#BDB76B"/>
            </svg>
            <span className="brand__name">Nexto<span className="brand__dot">.</span>Digital</span>
          </a>
          <p className="footer__text">Sites web élégants, accessibles et rapides.</p>
        </div>
        <nav className="footer__nav" aria-label="Navigation secondaire">
          <ul className="footer__list">
            <li><a href="#services">Services</a></li>
            <li><a href="#equipe">Équipe</a></li>
            <li><a href="#realisations">Réalisations</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <small className="footer__copy">© {year} Nexto Digital. Tous droits réservés.</small>
      </div>
    </footer>
  )
}
