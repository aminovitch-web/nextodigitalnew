import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import amineImg from '@/components/sections/team/amine.jpg'
import albanImg from '@/components/sections/team/alban.jpg'

const IconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <path fill="#0A66C2" d="M20.451 20.451h-3.554v-5.569c0-1.329-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.944v5.662H9.354V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.37-1.852 3.603 0 4.268 2.371 4.268 5.455v6.287zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.116 20.451H3.555V9h3.561v11.451zM22.225 0H1.771C.792 0 0 .774 0 1.73v20.54C0 23.226.792 24 1.771 24h20.454C23.2 24 24 23.226 24 22.27V1.73C24 .774 23.2 0 22.225 0z" />
  </svg>
)

const DEVICON = {
  react: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  ts: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  nest: 'https://www.svgrepo.com/show/306460/nestjs.svg',
  pg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
} as const

type MemberKey = 'amine' | 'alban'

type Member = {
  keyName: MemberKey
  img: string
  logos: { src: string; alt: string }[]
  linkedin: string
}

const members: Member[] = [
  {
    keyName: 'amine',
    img: amineImg,
    logos: [
      { src: DEVICON.react, alt: 'React' },
      { src: DEVICON.ts, alt: 'TypeScript' },
      { src: DEVICON.nest, alt: 'NestJS' },
      { src: DEVICON.pg, alt: 'PostgreSQL' },
    ],
    linkedin: 'https://www.linkedin.com/in/amine/',
  },
  {
    keyName: 'alban',
    img: albanImg,
    logos: [
      { src: DEVICON.react, alt: 'React' },
      { src: DEVICON.ts, alt: 'TypeScript' },
      { src: DEVICON.nest, alt: 'NestJS' },
      { src: DEVICON.pg, alt: 'PostgreSQL' },
    ],
    linkedin: 'https://www.linkedin.com/in/alban/',
  },
]

export default function Team() {
  const { t } = useTranslation()
  const [showLogos, setShowLogos] = useState(true)

  return (
    <section id="equipe" className="section team" aria-label={t('teamSection.section_aria')}>
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('teamSection.title')}</h2>
          <p className="section__subtitle">{t('teamSection.subtitle')}</p>

          <div className="toggle" role="group" aria-label={t('teamSection.toggle_aria')}>
            <button
              type="button"
              className={`toggle__btn ${!showLogos ? 'is-active' : ''}`}
              onClick={() => setShowLogos(false)}
            >
              {t('teamSection.toggle_badges')}
            </button>
            <button
              type="button"
              className={`toggle__btn ${showLogos ? 'is-active' : ''}`}
              onClick={() => setShowLogos(true)}
            >
              {t('teamSection.toggle_logos')}
            </button>
          </div>
        </header>

        <div className="grid grid--2 team__grid">
          {members.map((m) => {
            const baseKey = `teamSection.members.${m.keyName}`
            const tags = t(`${baseKey}.tags`, { returnObjects: true }) as string[]

            return (
              <article key={m.keyName} className="card member">
                <figure className="member__media">
                  <img src={m.img} alt={t(`${baseKey}.alt`)} loading="lazy" />
                </figure>

                <div className="member__body">
                  <div className="member__header">
                    <div>
                      <h3 className="member__name">{t(`${baseKey}.name`)}</h3>
                      <p className="member__role">{t(`${baseKey}.role`)}</p>
                    </div>

                    <a
                      className="member__social"
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(`${baseKey}.linkedin_aria`)}
                      title={t('teamSection.linkedin_title')}
                    >
                      <IconLinkedIn />
                    </a>
                  </div>

                  <p className="member__bio">{t(`${baseKey}.bio`)}</p>

                  {showLogos ? (
                    <div className="stack stack--logos" aria-label={t('teamSection.skills_logos_aria')}>
                      {m.logos.map((l) => (
                        <span className="stack__logo" key={l.alt} title={l.alt} aria-label={l.alt}>
                          <img src={l.src} alt="" />
                        </span>
                      ))}
                    </div>
                  ) : (
                    <ul className="tags" aria-label={t('teamSection.skills_badges_aria')}>
                      {tags.map((tag) => (
                        <li className="tag" key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
