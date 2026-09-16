import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { I18N_KEYS } from '@/i18n'

type LanguageSwitcherProps = {
  onSelect?: () => void
}

function LanguageFlag({ language }: { language: 'fr' | 'en' }) {
  if (language === 'fr') {
    return (
      <svg data-language-flag="fr" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
        <path fill="#002395" d="M0 0h6v12H0z" />
        <path fill="#fff" d="M6 0h6v12H6z" />
        <path fill="#ED2939" d="M12 0h6v12h-6z" />
      </svg>
    )
  }

  return (
    <svg data-language-flag="en" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <path fill="#012169" d="M0 0h18v12H0z" />
      <path fill="#fff" d="m0 0 18 12M18 0 0 12" stroke="#fff" strokeWidth="2.4" />
      <path fill="#C8102E" d="m0 0 18 12M18 0 0 12" stroke="#C8102E" strokeWidth="1.1" />
      <path fill="#fff" d="M7 0h4v12H7zM0 4h18v4H0z" />
      <path fill="#C8102E" d="M8 0h2v12H8zM0 5h18v2H0z" />
    </svg>
  )
}

export function LanguageSwitcher({ onSelect }: LanguageSwitcherProps) {
  const { t, i18n } = useTranslation()
  const activeLang = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'

  const switchLanguage = async (lng: 'fr' | 'en') => {
    if (activeLang === lng) return
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(I18N_KEYS.MANUAL_STORAGE_KEY, '1')
      window.localStorage.setItem(I18N_KEYS.LANGUAGE_STORAGE_KEY, lng)
    }
    await i18n.changeLanguage(lng)
    onSelect?.()
  }

  return (
    <div className="lang-switcher" role="group" aria-label={t('header.language_selector')}>
      <button
        type="button"
        className={`btn btn--sm lang-switcher__btn ${activeLang === 'fr' ? 'btn--primary' : 'btn--ghost'}`}
        aria-pressed={activeLang === 'fr'}
        title={t('header.lang_fr')}
        onClick={() => switchLanguage('fr')}
      >
        <LanguageFlag language="fr" /> FR
      </button>
      <button
        type="button"
        className={`btn btn--sm lang-switcher__btn ${activeLang === 'en' ? 'btn--primary' : 'btn--ghost'}`}
        aria-pressed={activeLang === 'en'}
        title={t('header.lang_en')}
        onClick={() => switchLanguage('en')}
      >
        <LanguageFlag language="en" /> EN
      </button>
    </div>
  )
}

export default function Header() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 960px)').matches
    if (!isMobile) return
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  return (
    <header className="header" role="banner" aria-label={t('header.banner_aria')}>
      <div className="container header__inner">
        <a
          href="#top"
          className="brand"
          aria-label={t('header.home_aria', { brand: t('brand.name') })}
        >
          <svg className="logo" width="30" height="30" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#C3B091" />
                <stop offset="100%" stopColor="#BDB76B" />
              </linearGradient>
              <filter id="glowMark" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle cx="50" cy="50" r="44" stroke="url(#lg)" strokeWidth="6" fill="none" filter="url(#glowMark)" />
            <path d="M50 30 L65 70 L35 70 Z" fill="url(#lg)" />
          </svg>

          <span className="brand__name">{t('brand.name')}</span>
        </a>

        <button
          type="button"
          ref={btnRef}
          className="nav-toggle"
          aria-label={open ? t('header.menu_close') : t('header.menu_open')}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="sr-only">{t('header.menu_sr')}</span>
        </button>

        <nav
          className={'nav' + (open ? ' is-open' : '')}
          id="primary-nav"
          aria-label={t('header.nav_aria')}
        >
          <ul className="nav__list">
            <li>
              <a className="nav__link" href="#services" onClick={() => setOpen(false)}>
                {t('common.services')}
              </a>
            </li>

            <li>
              <a className="nav__link" href="#pricing" onClick={() => setOpen(false)}>
                {t('common.pricing')}
              </a>
            </li>
            <li>
              <a className="nav__link" href="#equipe" onClick={() => setOpen(false)}>
                {t('common.team')}
              </a>
            </li>

            <li>
              <a className="nav__link" href="#realisations" onClick={() => setOpen(false)}>
                {t('common.works')}
              </a>
            </li>

            <li>
              <a className="nav__link" href="#contact" onClick={() => setOpen(false)}>
                {t('common.contact')}
              </a>
            </li>
          </ul>

          <LanguageSwitcher onSelect={() => setOpen(false)} />

          <a
            className="btn btn--primary btn--sm header__cta"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            {t('common.cta_quote')}
          </a>
        </nav>
      </div>
    </header>
  )
}
