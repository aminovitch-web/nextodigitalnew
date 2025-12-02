import {
  motion,
  useReducedMotion,
  cubicBezier,
  type Variants,
  useInView,
} from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

type Item = {
  url: string
  title: string
  text: string
  alt: string
  tags: string[]
}

/* ---- Providers SANS clé API ---- */
const sshot = (u: string) =>
  `https://mini.s-shot.ru/1200x900/1200/png/?${encodeURI(u)}`
const thumio = (u: string) =>
  `https://image.thum.io/get/width/1200/crop/1200x900/${encodeURI(u)}`
const microlink = (u: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(u)}&meta=false&screenshot=true&embed=screenshot.url`

function useThumbChain(url: string) {
  return useMemo(() => [sshot(url), thumio(url), microlink(url)], [url])
}

function WorkCard({ item }: { item: Item }) {
  const chain = useThumbChain(item.url)
  const [idx, setIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const onError = () => setIdx(i => (i < chain.length - 1 ? i + 1 : i))
  const onLoad  = () => setLoaded(true)

  return (
    <>
      <a
        className="work__link"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvrir ${item.title}`}
      >
        <figure className={`work__figure ${loaded ? 'is-loaded' : ''}`}>
          <img
            src={chain[idx]}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            onError={onError}
            onLoad={onLoad}
            referrerPolicy="no-referrer"
          />
        </figure>
      </a>
      <div className="work__body">
        <h3 className="work__title">
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.title}
          </a>
        </h3>
        <p className="work__text">{item.text}</p>
        <ul className="tags">
          {item.tags.map(t => (
            <li className="tag" key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

const items: Item[] = [
  {
    url: 'https://picxara.com/',
    title: 'Picxara — Remove Background',
    text: 'Outil gratuit et ultra-rapide pour supprimer l’arrière-plan des images (PNG transparent, batch, qualité nette).',
    alt: 'Miniature de Picxara (remove background)',
    tags: ['BG Removal', 'Perf', 'UX']
  },
  {
    url: 'https://alaahza.com/',
    title: 'Alaahza — Apprentissage des langues',
    text: 'Solution camerounaise multi-plateforme pour apprendre les langues : leçons, quiz et suivi de progression.',
    alt: 'Miniature de Alaahza (apprentissage des langues)',
    tags: ['EdTech', 'Multi-plateforme', 'A11y']
  },
  {
    url: 'https://cay-vay.com/',
    title: 'Cay-Vay — CV & optimisation',
    text: 'Création et optimisation de CV : modèles propres, export rapide, conseils lisibilité/ATS.',
    alt: 'Miniature de Cay-Vay (création et optimisation de CV)',
    tags: ['CV', 'ATS', 'UX']
  },
  {
    url: 'https://azura.network/',
    title: 'Azura Network — Communauté gaming',
    text: 'Plateforme de communauté de gaming : actualités, discussions, tournois, et outils pour joueurs passionnés.',
    alt: 'Miniature de Azura Network (plateforme de communauté gaming)',
    tags: ['Gaming', 'Community', 'WebApp']
  },
  {
    url: 'https://tyrexdigital.com/',
    title: 'Tyrex Digital — Agence digitale',
    text: 'Agence numérique aidant les entreprises à concevoir, développer et propulser leurs projets digitaux avec impact.',
    alt: 'Miniature de Tyrex Digital (agence digitale)',
    tags: ['Agence', 'Design', 'Stratégie']
  },
  {
    url: 'https://www.quable.com/',
    title: 'Quable — PIM & DAM SaaS',
    text: 'SaaS français de PIM/DAM pour centraliser, enrichir et diffuser données produits et médias sur tous les canaux.',
    alt: 'Miniature de Quable (PIM/DAM)',
    tags: ['PIM', 'DAM', 'SaaS']
  },
]

/** utilitaire async */
function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms))
}

export default function Works() {
  const reduce = useReducedMotion()
  const springy = cubicBezier(0.22, 1, 0.36, 1)

  // same variants as Process
  const container: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.8,
        ease: springy,
        when: 'beforeChildren',
        staggerChildren: reduce ? 0 : 0.12,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.8, ease: springy },
    },
  }

  // auto-hover séquentiel
  const rootRef = useRef<HTMLDivElement | null>(null)
  const inView = useInView(rootRef, { once: true, amount: 0.25 })
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (!inView || reduce) return
    let cancelled = false
    ;(async () => {
      await wait(250)
      for (let i = 0; i < items.length; i++) {
        if (cancelled) break
        setActive(i)
        await wait(420)
      }
      setActive(null)
    })()
    return () => { cancelled = true }
  }, [inView, reduce])

  return (
    <section id="realisations" className="section works" aria-label="Réalisations">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">Réalisations</h2>
          <p className="section__subtitle">Sélection de projets représentatifs (miniatures dynamiques).</p>
        </header>

        <motion.div
          ref={rootRef}
          className="grid grid--3 works__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={container}
        >
          {items.map((it, i) => {
            const auto = active === i
            return (
              <motion.article
                key={it.title}
                className={`card work ${auto ? 'is-autohover' : ''}`}
                variants={item}
                whileHover={{ y: -4, scale: 1.01 }}
                animate={auto ? { y: -4, scale: 1.01 } : { y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: springy }}
              >
                <WorkCard item={it} />
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
