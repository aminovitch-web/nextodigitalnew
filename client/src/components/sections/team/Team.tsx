import { useState } from 'react'

// images locales
import amineImg from '@/components/sections/team/amine.jpg'
import albanImg from '@/components/sections/team/alban.jpg'

// Icône LinkedIn (SVG propre)
const IconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <path fill="#0A66C2" d="M20.451 20.451h-3.554v-5.569c0-1.329-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.944v5.662H9.354V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.37-1.852 3.603 0 4.268 2.371 4.268 5.455v6.287zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.116 20.451H3.555V9h3.561v11.451zM22.225 0H1.771C.792 0 0 .774 0 1.73v20.54C0 23.226.792 24 1.771 24h20.454C23.2 24 24 23.226 24 22.27V1.73C24 .774 23.2 0 22.225 0z"/>
  </svg>
)

// URLs devicon (qualité officielle)
const DEVICON = {
    react: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    ts: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    nest: 'https://www.svgrepo.com/show/306460/nestjs.svg',
    pg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    framer: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framer/framer-original.svg'
  }
  

type Member = {
  img: string
  alt: string
  name: string
  role: string
  bio: string
  tags: string[]
  logos: { src: string; alt: string }[]
  linkedin: string
}

const members: Member[] = [
  {
    img: amineImg,
    alt: 'Portrait d’Amine Ossif',
    name: 'Amine Ossif',
    role: 'Développeur Full-Stack',
    bio: 'Architecture robuste, interfaces nettes, performance & accessibilité. Documentation claire, livraison précise.',
    tags: ['React', 'TypeScript', 'NestJS', 'PostgreSQL'],
    logos: [
      { src: DEVICON.react, alt: 'React' },
      { src: DEVICON.ts, alt: 'TypeScript' },
      { src: DEVICON.nest, alt: 'NestJS' },
      { src: DEVICON.pg, alt: 'PostgreSQL' }
    ],
    // ⚠️ remplace par l’URL réelle
    linkedin: 'https://www.linkedin.com/in/amine-ossif/'
  },
  {
    img: albanImg,
    alt: 'Portrait d’Alban',
    name: 'Alban',
    role: 'Lead Developer — Expert React',
    bio: 'Design systems réutilisables, pipelines CI/CD, optimisation front, qualité et typage strict.',
    tags: ['React', 'Framer Motion', 'DX', 'QA'],
    logos: [
      { src: DEVICON.react, alt: 'React' },
      { src: DEVICON.ts, alt: 'TypeScript' },
      { src: DEVICON.nest, alt: 'NestJS' },
      { src: DEVICON.pg, alt: 'PostgreSQL' }
    ],
    // ⚠️ remplace par l’URL réelle
    linkedin: 'https://www.linkedin.com/in/alban/'
  }
]

export default function Team() {
  const [showLogos, setShowLogos] = useState(true)

  return (
    <section id="equipe" className="section team" aria-label="Notre équipe">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">Équipe</h2>
          <p className="section__subtitle">Deux profils, une exigence : la qualité.</p>

          {/* Toggle Badges / Logos */}
          <div className="toggle" role="group" aria-label="Affichage des compétences">
            <button
              type="button"
              className={`toggle__btn ${!showLogos ? 'is-active' : ''}`}
              onClick={() => setShowLogos(false)}
            >
              Badges
            </button>
            <button
              type="button"
              className={`toggle__btn ${showLogos ? 'is-active' : ''}`}
              onClick={() => setShowLogos(true)}
            >
              Logos
            </button>
          </div>
        </header>

        <div className="grid grid--2 team__grid">
          {members.map((m) => (
            <article key={m.name} className="card member">
              <figure className="member__media">
                <img src={m.img} alt={m.alt} loading="lazy" />
              </figure>

              <div className="member__body">
                <div className="member__header">
                  <div>
                    <h3 className="member__name">{m.name}</h3>
                    <p className="member__role">{m.role}</p>
                  </div>

                  {/* LinkedIn */}
                  <a
                    className="member__social"
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn de ${m.name}`}
                    title="LinkedIn"
                  >
                    <IconLinkedIn />
                  </a>
                </div>

                <p className="member__bio">{m.bio}</p>

                {showLogos ? (
                  <div className="stack stack--logos" aria-label="Compétences (logos)">
                    {m.logos.map((l) => (
                      <span className="stack__logo" key={l.alt} title={l.alt} aria-label={l.alt}>
                        <img src={l.src} alt="" />
                      </span>
                    ))}
                  </div>
                ) : (
                  <ul className="tags" aria-label="Compétences (badges)">
                    {m.tags.map((t) => (
                      <li className="tag" key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
