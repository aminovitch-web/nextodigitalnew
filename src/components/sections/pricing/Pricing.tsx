import {
  motion,
  useReducedMotion,
  cubicBezier,
  type Variants,
} from 'framer-motion'
import { useTranslation } from 'react-i18next'

import { usePackStore } from '@/store/packStore'
import toast from 'react-hot-toast'

import bronze from '@/assets/bronze.png'
import gold from '@/assets/gold.png'
import diamond from '@/assets/diamond.png'

const packStyles = {
  bronze: {
    color: '#B87333',
    button: '#A4632A',
    bg: '#F7E9DF',
    border: '#E3C7B3',
    toastBg: '#F2DCCF',
    toastColor: '#5A341C',
    logo: bronze,
  },
  gold: {
    color: '#C5A44E',
    button: '#B18F3D',
    bg: '#F6F0DC',
    border: '#E2D6B3',
    toastBg: '#F3E8C8',
    toastColor: '#5C4B1D',
    logo: gold,
  },
  diamond: {
    color: '#3A6FF2',
    button: '#2D58C4',
    bg: '#E7EEFF',
    border: '#C3D3FF',
    toastBg: '#D9E5FF',
    toastColor: '#113580',
    logo: diamond,
  },
} as const

type PackId = keyof typeof packStyles

const packIds: PackId[] = ['bronze', 'gold', 'diamond']

export default function Pricing() {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const springy = cubicBezier(0.22, 1, 0.36, 1)

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      rotateX: reduce ? 0 : -90,
      y: reduce ? 0 : 40,
      transformOrigin: 'top center',
    },
    show: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      transition: { duration: 0.75, ease: springy },
    },
  }

  const logoVariants: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : -40 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: springy, delay: 0.15 },
    },
  }

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18 } },
  }

  const packs = packIds.map((id) => ({
    id,
    title: t(`pricing.packs.${id}.title`),
    price: t(`pricing.packs.${id}.price`),
    highlight: id === 'gold',
    badge: t(`pricing.packs.${id}.badge`),
    description: t(`pricing.packs.${id}.description`),
    features: t(`pricing.packs.${id}.features`, { returnObjects: true }) as string[],
    logo: packStyles[id].logo,
    cta: t(`pricing.packs.${id}.cta`),
  }))

  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t('pricing.title')}</h2>
          <p className="section__subtitle">{t('pricing.subtitle')}</p>
        </header>

        <motion.div
          className="pricing__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -6% 0px' }}
          variants={container}
        >
          {packs.map((pack) => (
            <motion.div
              key={pack.id}
              className={`pack card ${pack.highlight ? 'pack--highlight' : ''}`}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.35, ease: springy }}
              style={{
                borderColor: pack.highlight ? packStyles[pack.id].color : undefined,
              }}
            >
              {pack.badge ? (
                <div
                  className="pack__badge"
                  style={{ background: packStyles[pack.id].bg }}
                >
                  {pack.badge}
                </div>
              ) : null}

              <motion.img
                variants={logoVariants}
                src={pack.logo}
                alt=""
                className="pack__logo"
                width={60}
                height={60}
              />

              <h3 className="pack__title">{pack.title}</h3>
              <p className="pack__price">{pack.price}</p>
              <p className="pack__desc">{pack.description}</p>

              <ul className="pack__features">
                {pack.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <button
                className="btn btn--md pack__cta"
                style={{
                  background: packStyles[pack.id].button,
                  borderColor: packStyles[pack.id].button,
                  color: '#fff',
                }}
                onClick={() => {
                  usePackStore.getState().setSelectedPack(pack.id)

                  toast.success(t('pricing.selected_toast', { title: pack.title }), {
                    style: {
                      background: packStyles[pack.id].toastBg,
                      color: packStyles[pack.id].toastColor,
                    },
                    iconTheme: {
                      primary: packStyles[pack.id].toastColor,
                      secondary: packStyles[pack.id].toastBg,
                    },
                  })

                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {pack.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
