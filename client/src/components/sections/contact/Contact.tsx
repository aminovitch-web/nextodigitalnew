import { useCallback, useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'

type Status = 'idle' | 'loading'

const FORBIDDEN_RE = /<|>|<\/?script\b|javascript:|data:text\/html/i
const MAX_LEN = {
  name: 100,
  email: 200,
  phone: 40,
  message: 4000,
}

function hasForbidden(input: string) {
  return FORBIDDEN_RE.test(input)
}

function isEmail(v: string) {
  // raisonnable & tolérant
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function isPhone(v: string) {
  // facultatif → si rempli, format simple international/FR
  if (!v) return true
  return /^[+()\d\s.-]{6,}$/.test(v)
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const formStartRef = useRef<number>(Date.now())

  // clé Web3Forms
  const WEB3_KEY =
    import.meta.env.VITE_WEB3FORMS_KEY || 'd9e96b34-62fe-4412-9a2b-1a51713496ae'

  useEffect(() => {
    formStartRef.current = Date.now()
  }, [])

  const onSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'loading') return

    const tookMs = Date.now() - formStartRef.current
    const form = e.currentTarget
    const data = new FormData(form)

    // --- Anti-bot #1: Honeypots
    // (1) checkbox honeypot
    if (data.get('botcheck')) {
      toast.error('Vérification anti-bot.')
      return
    }
    // (2) input caché “hp_email”
    if ((data.get('hp_email') as string) || (data.get('hp_company') as string)) {
      toast.error('Vérification anti-bot.')
      return
    }
    // (3) délai minimum (3s) avant soumission
    if (tookMs < 3000) {
      toast.error('Soumission trop rapide. Réessayez.')
      return
    }

    // --- Validation front
    const name = (data.get('name') as string)?.trim() || ''
    const email = (data.get('email') as string)?.trim() || ''
    const phone = (data.get('phone') as string)?.trim() || ''
    const service = (data.get('service') as string)?.trim() || ''
    const message = (data.get('message') as string)?.trim() || ''

    // longueurs
    if (name.length > MAX_LEN.name || email.length > MAX_LEN.email
      || phone.length > MAX_LEN.phone || message.length > MAX_LEN.message) {
      toast.error('Un champ dépasse la longueur autorisée.')
      return
    }

    // caractères interdits
    if ([name, email, phone, message, service].some(hasForbidden)) {
      toast.error('Certains caractères ne sont pas autorisés.')
      return
    }

    if (!isEmail(email)) {
      toast.error('Adresse e-mail invalide.')
      return
    }
    if (!isPhone(phone)) {
      toast.error('Téléphone invalide.')
      return
    }
    if (!name || !message) {
      toast.error('Veuillez remplir les champs obligatoires.')
      return
    }

    // --- Envoi
    setStatus('loading')
    const sending = toast.loading('Envoi en cours…')

    // champs requis/optionnels pour Web3Forms
    data.set('access_key', WEB3_KEY)
    data.set('from_name', 'Nexto Digital – Formulaire')
    data.set('subject', 'Nouvelle demande de contact')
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
        formStartRef.current = Date.now()
        toast.success('Merci ! Votre message a bien été envoyé.')
      } else {
        toast.error(json.message || 'Une erreur est survenue.')
      }
    } catch {
      toast.error('Connexion au service impossible.')
    } finally {
      toast.dismiss(sending)
      setStatus('idle')
    }
  }, [status, WEB3_KEY])

  return (
    <section id="contact" className="section contact" aria-label="Contact">
      <div className="container contact__grid">
        <header className="section__head">
          <h2 className="section__title">Contact</h2>
          <p className="section__subtitle contact__meta">
            <span className="contact__badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 4h4l2 5l-2 2c1.5 3 3.5 5 6 6l2-2l5 2v4c0 1-1 2-2 2c-9 0-18-9-18-18c0-1 1-2 3-2z"/>
                </g>
              </svg>
            </span>
            Réponse sous 24h ouvrées
          </p>
        </header>

        <form className="form card" onSubmit={onSubmit} aria-label="Formulaire de contact" noValidate>
          {/* Honeypots invisibles */}
          <input
            type="checkbox"
            name="botcheck"
            className="sr-only"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="hp_email">E-mail (ne pas remplir)</label>
            <input id="hp_email" name="hp_email" type="text" tabIndex={-1} autoComplete="off" />
            <label htmlFor="hp_company">Société (ne pas remplir)</label>
            <input id="hp_company" name="hp_company" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="form__row">
            <div className="form__field">
              <label htmlFor="name">Nom</label>
              <input
                id="name" name="name" type="text" placeholder="Votre nom" required
                maxLength={MAX_LEN.name}
                inputMode="text"
              />
            </div>
            <div className="form__field">
              <label htmlFor="email">Email</label>
              <input
                id="email" name="email" type="email" placeholder="vous@exemple.com" required
                maxLength={MAX_LEN.email}
                inputMode="email"
              />
            </div>
          </div>

          <div className="form__row">
            <div className="form__field">
              <label htmlFor="phone">Téléphone <span className="sr-only">(optionnel)</span></label>
              <input
                id="phone" name="phone" type="tel" placeholder="+33 6 12 34 56 78"
                maxLength={MAX_LEN.phone}
                inputMode="tel"
              />
            </div>
            <div className="form__field">
              <label htmlFor="service">Service</label>
              <select id="service" name="service" defaultValue="Site vitrine">
                <option>Site vitrine</option>
                <option>App React</option>
                <option>Design system</option>
                <option>SEO technique</option>
              </select>
            </div>
          </div>

          <div className="form__field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message" name="message" rows={5} placeholder="Parlez-nous de votre projet" required
              maxLength={MAX_LEN.message}
            />
          </div>

          <button
            className={`btn btn--primary btn--md ${status === 'loading' ? 'is-loading' : ''}`}
            type="submit"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Envoi…' : 'Envoyer'}
          </button>
        </form>

        <aside className="contact__info">
          <ul className="list">
            <li><strong>Email : </strong><a href="mailto:contact@nexto.digital">contact@nexto.digital</a></li>
            <li><strong>Horaires : </strong>Lun–Ven, 9h–18h</li>
            <li><strong>Basés à : </strong>Remote (FR/ES)</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
