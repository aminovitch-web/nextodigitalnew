import { useCallback, useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { usePackStore } from '@/store/packStore'

import bronze from '@/assets/bronze.png'
import gold from '@/assets/gold.png'
import diamond from '@/assets/diamond.png'

type Status = 'idle' | 'loading'

const FORBIDDEN_RE = /<|>|<\/?script\b|javascript:|data:text\/html/i

const packStyles = {
  bronze: {
    color: '#B87333',
    bg: '#F7E9DF',
    border: '#E3C7B3',
    toastBg: '#F2DCCF',
    toastColor: '#5A341C',
    logo: bronze,
  },
  gold: {
    color: '#C9A227',
    bg: '#FBF4DA',
    border: '#E9D99A',
    toastBg: '#F7E8B8',
    toastColor: '#6A5712',
    logo: gold,
  },
  diamond: {
    color: '#3A6FF2',
    bg: '#E8EFFF',
    border: '#BFD1FF',
    toastBg: '#DCE8FF',
    toastColor: '#113A99',
    logo: diamond,
  },
} as const

function isPackId(x: unknown): x is keyof typeof packStyles {
  return x === 'bronze' || x === 'gold' || x === 'diamond'
}

function hasForbidden(input: string) {
  return FORBIDDEN_RE.test(input)
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function isPhone(v: string) {
  if (!v) return true
  return /^[+()\d\s.-]{6,}$/.test(v)
}

export default function Contact() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')
  const formStartRef = useRef<number>(Date.now())

  const selectedPack = usePackStore((s) => s.selectedPack)
  const clearPack = usePackStore((s) => s.clearPack)

  const WEB3_KEY = import.meta.env.VITE_WEB3FORMS_KEY

  const getPackLabel = useCallback(
    (packId: keyof typeof packStyles) => t(`pricing.packs.${packId}.title`),
    [t]
  )

  useEffect(() => {
    formStartRef.current = Date.now()
  }, [])

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      if (status === 'loading') return

      const tookMs = Date.now() - formStartRef.current
      const form = e.currentTarget
      const data = new FormData(form)

      if (data.get('botcheck')) return toast.error(t('contact.toasts.anti_bot'))
      if ((data.get('hp_email') as string) || (data.get('hp_company') as string)) {
        return toast.error(t('contact.toasts.anti_bot'))
      }
      if (tookMs < 3000) return toast.error(t('contact.toasts.too_fast'))

      const name = (data.get('name') as string)?.trim() || ''
      const email = (data.get('email') as string)?.trim() || ''
      const phone = (data.get('phone') as string)?.trim() || ''
      const service =
        selectedPack && isPackId(selectedPack)
          ? getPackLabel(selectedPack)
          : (data.get('service') as string)?.trim() || ''
      const message = (data.get('message') as string)?.trim() || ''

      if ([name, email, phone, message, service].some(hasForbidden)) {
        return toast.error(t('contact.toasts.forbidden'))
      }

      if (!isEmail(email)) return toast.error(t('contact.toasts.invalid_email'))
      if (!isPhone(phone)) return toast.error(t('contact.toasts.invalid_phone'))
      if (!name || !message) return toast.error(t('contact.toasts.required_missing'))
      if (!WEB3_KEY) return toast.error(t('contact.toasts.configuration_missing'))

      data.set('service', service)

      setStatus('loading')
      const sending = toast.loading(t('contact.toasts.loading'))

      data.set('access_key', WEB3_KEY)
      data.set('from_name', t('contact.from_name', { brand: t('brand.name') }))
      data.set('subject', t('contact.subject'))
      data.set('replyto', email)

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        const json = await res.json()

        if (json.success) {
          form.reset()
          clearPack()
          formStartRef.current = Date.now()

          toast.success(t('contact.toasts.sent'))

          window.history.replaceState(null, '', window.location.pathname)

          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }, 150)
        } else {
          toast.error(json.message || t('contact.toasts.error'))
        }
      } catch {
        toast.error(t('contact.toasts.network_error'))
      } finally {
        toast.dismiss(sending)
        setStatus('idle')
      }
    },
    [status, WEB3_KEY, selectedPack, clearPack, getPackLabel, t]
  )

  const serviceOptions = t('contact.service_options', { returnObjects: true }) as string[]
  const trustPoints = t('contact.trust_points', { returnObjects: true }) as string[]

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        {selectedPack && isPackId(selectedPack) && (
          <div
            className="selected-pack"
            style={{
              background: packStyles[selectedPack].bg,
              border: `1px solid ${packStyles[selectedPack].border}`,
            }}
          >
            <img
              className="selected-pack__logo"
              src={packStyles[selectedPack].logo}
              width={36}
              height={36}
            />

            <strong className="selected-pack__label" style={{ color: packStyles[selectedPack].color }}>
              {t('contact.selected_pack_prefix')} {getPackLabel(selectedPack)}
            </strong>

            <button
              type="button"
              className="selected-pack__remove"
              aria-label={t('contact.remove_selected_aria')}
              onClick={() => {
                clearPack()
                toast.success(t('contact.toasts.pack_removed'))
              }}
              style={{
                color: packStyles[selectedPack].color,
              }}
            >
              ✕
            </button>
          </div>
        )}

        <header className="section__head">
          <h2 className="section__title">{t('contact.section_title')}</h2>
          <p className="section__subtitle">{t('contact.subtitle')}</p>
        </header>

        <form className="form card" onSubmit={onSubmit} noValidate>
          <div className="form__row">
            <div className="form__field">
              <label>{t('contact.fields.name')}</label>
              <input name="name" type="text" required />
            </div>

            <div className="form__field">
              <label>{t('contact.fields.email')}</label>
              <input name="email" type="email" required />
            </div>
          </div>

          <div className="form__row">
            <div className="form__field">
              <label>{t('contact.fields.phone')}</label>
              <input name="phone" type="tel" />
            </div>

            {!selectedPack && (
              <div className="form__field">
                <label>{t('contact.fields.service')}</label>
                <select name="service">
                  {serviceOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="form__field">
            <label>{t('contact.fields.message')}</label>
            <textarea name="message" required />
          </div>

          <button
            className={`btn btn--primary btn--md ${
              status === 'loading' ? 'is-loading' : ''
            }`}
            type="submit"
          >
            {status === 'loading' ? t('contact.submitting') : t('contact.submit')}
          </button>
        </form>

        <div className="contact__details">
          <p className="contact__privacy">
            {t('contact.privacy_notice')}{' '}
            <a href="/politique-confidentialite">{t('contact.privacy_link')}</a>.
          </p>
          <p className="contact__request-note">{t('contact.request_notice')}</p>
        </div>

        <aside className="contact__trust card" aria-label={t('contact.trust_aria')}>
          <h3 className="contact__trust-title">{t('contact.trust_title')}</h3>
          <ul className="contact__trust-list">
            {trustPoints.map((point) => (
              <li className="contact__trust-item" key={point}>
                <span className="contact__trust-check" aria-hidden="true">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
