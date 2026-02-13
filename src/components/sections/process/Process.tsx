import {
  motion,
  useReducedMotion,
  cubicBezier,
  type Variants,
  useInView,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

type Step = {
  id: number
  keyName: 'step1' | 'step2' | 'step3' | 'step4'
  Icon: React.FC<React.SVGProps<SVGSVGElement>>
}

const steps: Step[] = [
  {
    id: 1,
    keyName: 'step1',
    Icon: (props) => (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 30c0 6 4 9 8 9s6-3 6-6c0-4-3-5-3-9 0-6-4-11-11-11S5 18 5 25" />
          <path d="M33 10h10v8l-4-2-6 2z" />
        </g>
      </svg>
    ),
  },
  {
    id: 2,
    keyName: 'step2',
    Icon: (props) => (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="12" width="26" height="20" rx="6" />
          <path d="M32 20l10-6v20l-10-6z" />
        </g>
      </svg>
    ),
  },
  {
    id: 3,
    keyName: 'step3',
    Icon: (props) => (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 8h18l8 8v20a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" />
          <path d="M28 8v8h8M14 26l4 4 8-8M14 18h12" />
        </g>
      </svg>
    ),
  },
  {
    id: 4,
    keyName: 'step4',
    Icon: (props) => (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 30l-8 10 10-8M30 18l10-8-8 10" />
          <path d="M18 30c6 2 14-6 12-12L28 16 16 28l2 2z" />
          <path d="M6 38c6-2 10-2 14 2" />
        </g>
      </svg>
    ),
  },
]

export default function Process() {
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

  const rootRef = useRef<HTMLOListElement | null>(null)
  const inView = useInView(rootRef, { once: true, amount: 0.12 })
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (!inView || reduce) return
    let cancelled = false

    ;(async () => {
      await wait(250)
      for (let i = 0; i < steps.length; i++) {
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
    <section id="process" className="section process" aria-label={t('process.section_aria')}>
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('process.title')}</h2>
          <p className="section__subtitle">{t('process.subtitle')}</p>
        </header>

        <div className="process__track" aria-hidden="true"></div>

        <motion.ol
          ref={rootRef}
          className="grid grid--4 process__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -6% 0px' }}
          variants={container}
        >
          {steps.map(({ id, keyName, Icon }, i) => {
            const auto = active === i
            return (
              <motion.li
                key={id}
                className={`process__card card ${auto ? 'is-autohover' : ''}`}
                variants={item}
                whileHover={{ y: -4, scale: 1.01 }}
                animate={auto ? { y: -4, scale: 1.01 } : { y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: springy }}
              >
                <div className="process__icon" aria-hidden="true">
                  <Icon width="36" height="36" />
                  <span className="process__step">0{id}</span>
                </div>
                <h3 className="process__title">{t(`process.steps.${keyName}.title`)}</h3>
                <p className="process__text">{t(`process.steps.${keyName}.text`)}</p>
              </motion.li>
            )
          })}
        </motion.ol>

        <div className="process__cta">
          <a className="btn btn--primary btn--lg" href="#contact">{t('process.cta')}</a>
        </div>
      </div>
    </section>
  )
}

function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms))
}
