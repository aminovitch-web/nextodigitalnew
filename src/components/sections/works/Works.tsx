import {
  motion,
  useReducedMotion,
  cubicBezier,
  type Variants,
  useInView,
} from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

type ItemKey = 'picxara' | 'alaahza' | 'cayvay' | 'azura' | 'tyrex' | 'quable'

type Item = {
  keyName: ItemKey
  url: string
}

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
  const { t } = useTranslation()
  const chain = useThumbChain(item.url)
  const [idx, setIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const onError = () => setIdx((i) => (i < chain.length - 1 ? i + 1 : i))
  const onLoad = () => setLoaded(true)

  const baseKey = `worksSection.items.${item.keyName}`
  const title = t(`${baseKey}.title`)
  const tags = t(`${baseKey}.tags`, { returnObjects: true }) as string[]

  return (
    <>
      <a
        className="work__link"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('worksSection.open_aria', { title })}
      >
        <figure className={`work__figure ${loaded ? 'is-loaded' : ''}`}>
          <img
            src={chain[idx]}
            alt={t(`${baseKey}.alt`)}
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
            {title}
          </a>
        </h3>
        <p className="work__text">{t(`${baseKey}.text`)}</p>
        <ul className="tags">
          {tags.map((tag) => (
            <li className="tag" key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

const items: Item[] = [
  { keyName: 'picxara', url: 'https://picxara.com/' },
  { keyName: 'alaahza', url: 'https://alaahza.com/' },
  { keyName: 'cayvay', url: 'https://cay-vay.com/' },
  { keyName: 'azura', url: 'https://azura.network/' },
  { keyName: 'tyrex', url: 'https://tyrexdigital.com/' },
  { keyName: 'quable', url: 'https://www.quable.com/' },
]

function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms))
}

export default function Works() {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const springy = cubicBezier(0.22, 1, 0.36, 1)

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

  const rootRef = useRef<HTMLDivElement | null>(null)
  const inView = useInView(rootRef, { once: true, amount: 0.08 })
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
    return () => {
      cancelled = true
    }
  }, [inView, reduce])

  return (
    <section id="realisations" className="section works" aria-label={t('worksSection.section_aria')}>
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('worksSection.title')}</h2>
          <p className="section__subtitle">{t('worksSection.subtitle')}</p>
        </header>

        <motion.div
          ref={rootRef}
          className="grid grid--3 works__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08, margin: '0px 0px -4% 0px' }}
          variants={container}
        >
          {items.map((it, i) => {
            const auto = active === i
            return (
              <motion.article
                key={it.keyName}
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
