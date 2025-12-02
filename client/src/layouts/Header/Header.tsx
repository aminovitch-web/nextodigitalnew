import { useEffect, useRef, useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { 
      if (e.key === 'Escape') setOpen(false) 
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="header" role="banner" aria-label="En-tête du site">
      <div className="container header__inner">

        {/* Logo */}
        <a href="#top" className="brand" aria-label="Accueil Nexto Digital">
          <svg className="logo" width="30" height="30" viewBox="0 0 48 48" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#C3B091"/>
                <stop offset="100%" stopColor="#BDB76B"/>
              </linearGradient>
              <filter id="glowMark" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="M24 4l15 8.7v17.6L24 39 9 30.3V12.7L24 4z"
              fill="url(#lg)"
              filter="url(#glowMark)"
            />
            <path
              d="M24 12c6 0 10 4 10 10s-4 10-10 10-10-4-10-10"
              fill="none"
              stroke="#4E342E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="34" cy="16" r="2.2" fill="#BDB76B">
              <animate attributeName="r" values="2.2;3;2.2" dur="2.8s" repeatCount="indefinite" />
            </circle>
          </svg>

          <span className="brand__name">
            Nexto<span className="brand__dot">.</span>Digital
          </span>
        </a>

        {/* Toggle mobile */}
        <button
          ref={btnRef}
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(v => !v)}
        >
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="sr-only">Ouvrir le menu</span>
        </button>

        {/* Navigation */}
        <nav className={"nav" + (open ? " is-open" : "")} id="primary-nav" aria-label="Navigation principale">
          <ul className="nav__list">

            <li>
              <a className="nav__link" href="#services" onClick={() => setOpen(false)}>
                Services
              </a>
            </li>

           
            <li>
              <a className="nav__link" href="#pricing" onClick={() => setOpen(false)}>
                Tarifs
              </a>
            </li>
            <li>
              <a className="nav__link" href="#equipe" onClick={() => setOpen(false)}>
                Équipe
              </a>
            </li>

            <li>
              <a className="nav__link" href="#realisations" onClick={() => setOpen(false)}>
                Réalisations
              </a>
            </li>

            <li>
              <a className="nav__link" href="#temoignages" onClick={() => setOpen(false)}>
                Témoignages
              </a>
            </li>

            <li>
              <a className="nav__link" href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>
          </ul>

          <a
            className="btn btn--primary btn--sm header__cta"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Demander un devis
          </a>
        </nav>
      </div>
    </header>
  )
}
