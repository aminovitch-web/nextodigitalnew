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
  fallback: string
}

const sshot = (u: string) =>
  `https://mini.s-shot.ru/1200x900/1200/png/?${encodeURI(u)}`
const thumio = (u: string) =>
  `https://image.thum.io/get/width/1200/crop/1200x900/${encodeURI(u)}`
const microlink = (u: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(u)}&meta=false&screenshot=true&embed=screenshot.url`

const esc = (v: string) =>
  v
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

const inlineFallback = (title: string) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 900'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#f4f1ea'/>
      <stop offset='100%' stop-color='#ede7da'/>
    </linearGradient>
  </defs>
  <rect width='1200' height='900' fill='url(#g)'/>
  <rect x='46' y='46' width='1108' height='808' rx='22' fill='none' stroke='#cdbf9d' stroke-width='4'/>
  <text x='80' y='134' font-family='Inter, Arial, sans-serif' font-size='52' font-weight='700' fill='#5b4636'>${esc(title)}</text>
  <text x='80' y='188' font-family='Inter, Arial, sans-serif' font-size='30' fill='#6b5a4d'>Miniature locale de secours</text>
  </svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function useThumbChain(url: string, fallback: string, title: string) {
  return useMemo(
    () => [fallback, sshot(url), thumio(url), microlink(url), inlineFallback(title)],
    [url, fallback, title],
  )
}

function WorkCard({ item }: { item: Item }) {
  const { t } = useTranslation()
  const baseKey = `worksSection.items.${item.keyName}`
  const title = t(`${baseKey}.title`)
  const chain = useThumbChain(item.url, item.fallback, title)
  const [idx, setIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const onError = () => setIdx((i) => (i < chain.length - 1 ? i + 1 : i))
  const onLoad = () => setLoaded(true)

  const tags = t(`${baseKey}.tags`, { returnObjects: true }) as string[]

  useEffect(() => {
    setLoaded(false)
  }, [idx])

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
  { keyName: 'picxara', url: 'https://picxara.com/', fallback: '/works/picxara.png' },
  { keyName: 'alaahza', url: 'https://alaahza.com/', fallback: '/works/alaahza.png' },
  { keyName: 'cayvay', url: 'https://cay-vay.com/', fallback: '/works/cayvay.png' },
  { keyName: 'azura', url: 'https://azura.network/', fallback: '/works/azura.png' },
  { keyName: 'tyrex', url: 'https://tyrexdigital.com/', fallback: '/works/tyrex.png' },
  { keyName: 'quable', url: 'https://www.quable.com/', fallback: '/works/quable.png' },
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
