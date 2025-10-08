import NeonLayer from '@/components/effects/NeonField'


export default function Hero() {
  return (
    <section className="hero" aria-label="Section de présentation">
      <div className="neons" aria-hidden="true">
        <NeonLayer />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Design net. Code propre. <span className="hero__highlight">Impact business.</span>
          </h1>
          <p className="hero__subtitle">
            Sites sur-mesure, rapides et accessibles — React + TypeScript, zéro bruit, 100% efficacité.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary btn--lg">Parler de votre projet</a>
            <a href="#realisations" className="btn btn--ghost btn--lg">Voir nos réalisations</a>
          </div>
        </div>
      </div>

      <div className="wave" aria-hidden="true">
        <svg className="wave__svg" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4.5" result="coloredBlur" />
              <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <linearGradient id="khakiGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C3B091"/><stop offset="50%" stopColor="#BDB76B"/><stop offset="100%" stopColor="#C3B091"/>
            </linearGradient>
          </defs>
          <path className="wave__path" d="M0,90 C180,50 360,130 540,90 C720,50 900,130 1080,90 C1260,50 1350,110 1440,90 L1440,180 L0,180 Z" />
          <path className="wave__stroke" d="M0,90 C180,50 360,130 540,90 C720,50 900,130 1080,90 C1260,50 1350,110 1440,90" />
        </svg>
      </div>
    </section>
  )
}
