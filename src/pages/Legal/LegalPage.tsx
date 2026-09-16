import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { openCookieSettings } from '@/components/privacy/cookieSettings'

type LegalType = 'legal' | 'privacy' | 'cookies'

const content = {
  fr: {
    legal: {
      title: 'Mentions légales',
      intro: 'Informations relatives à l’édition et à l’hébergement du site.',
      sections: [
        ['Éditeur du site', '[À compléter : nom ou raison sociale de l’éditeur].', '[À compléter : adresse].', '[À compléter : email].', '[À compléter : SIRET ou SIREN].'],
        ['Responsable de publication', '[À compléter : nom du responsable de publication].'],
        ['Hébergement', '[À compléter : informations de l’hébergeur].'],
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      intro: 'Cette page présente, de façon simple, l’utilisation des informations transmises via le site.',
      sections: [
        ['Informations collectées', 'Le formulaire peut collecter votre nom, votre adresse email, votre numéro de téléphone, le service souhaité et le contenu de votre message.'],
        ['Finalité et utilisation', 'Ces informations servent uniquement à répondre à votre demande, préciser votre besoin et préparer un échange ou une proposition. Elles ne sont pas utilisées à d’autres fins dans le code actuel du site.'],
        ['Accès aux informations', 'Les informations sont accessibles à l’équipe Calyptix chargée de traiter votre demande et au prestataire de formulaire utilisé par le site pour transmettre le message.'],
        ['Conservation', '[À compléter : durée ou critères de conservation des demandes].'],
        ['Vos droits', 'Vous pouvez demander l’accès, la rectification ou la suppression des informations vous concernant, sous réserve des obligations applicables.'],
        ['Contact confidentialité', '[À compléter : adresse email à utiliser pour toute question relative à la confidentialité].'],
      ],
    },
    cookies: {
      title: 'Cookies',
      intro: 'Le site utilise un outil de mesure d’audience optionnel, activé uniquement après votre accord.',
      sections: [
        ['Mesure d’audience', 'Google Analytics peut être chargé après votre consentement afin de mesurer la fréquentation du site. Vous pouvez accepter ou refuser cette mesure depuis le bandeau affiché lors de votre première visite.'],
        ['Cookies nécessaires', 'Le site utilise le stockage local du navigateur pour mémoriser la langue choisie et votre choix concernant la mesure d’audience.'],
        ['Modifier votre choix', 'Pour modifier votre choix, supprimez les données de site de votre navigateur puis rechargez la page.'],
      ],
    },
  },
  en: {
    legal: {
      title: 'Legal notices',
      intro: 'Information about the publication and hosting of this website.',
      sections: [['Website publisher', '[To complete: publisher name or company].', '[To complete: address].', '[To complete: email].', '[To complete: SIRET or SIREN].'], ['Publication director', '[To complete: publication director].'], ['Hosting', '[To complete: hosting provider information].']],
    },
    privacy: {
      title: 'Privacy policy',
      intro: 'This page explains how information sent through the website is used.',
      sections: [['Information collected', 'The form may collect your name, email address, phone number, requested service and message.'], ['Purpose and use', 'This information is used only to reply to your request, clarify your needs and prepare a conversation or proposal.'], ['Access', 'The information is accessible to the Calyptix team handling your request and the form provider used to deliver the message.'], ['Retention', '[To complete: retention period or criteria for contact requests].'], ['Your rights', 'You may request access to, correction of or deletion of your information, subject to applicable obligations.'], ['Privacy contact', '[To complete: email address for privacy questions].']],
    },
    cookies: {
      title: 'Cookies',
      intro: 'The website uses an optional analytics tool, enabled only after your consent.',
      sections: [['Analytics', 'Google Analytics may load after your consent to measure website traffic. You can accept or refuse it using the banner shown on your first visit.'], ['Necessary storage', 'The site uses browser local storage to remember your language choice and analytics preference.'], ['Change your choice', 'To change your choice, clear this site’s data in your browser and reload the page.']],
    },
  },
} as const

export default function LegalPage({ type }: { type: LegalType }) {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'
  const page = content[language][type]

  useEffect(() => {
    document.title = `${page.title} | Calyptix`
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', page.intro)
  }, [page.intro, page.title])

  return (
    <main className="legal-page section" id="contenu">
      <div className="container legal-page__inner">
        <header className="section__head">
          <h1 className="section__title">{page.title}</h1>
          <p className="section__subtitle">{page.intro}</p>
        </header>
        <div className="legal-page__content card">
          {page.sections.map(([heading, ...paragraphs]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {type === 'cookies' && (
            <button type="button" className="btn btn--sm btn--ghost legal-page__cookie-settings" onClick={openCookieSettings}>
              {language === 'en' ? 'Change cookie choice' : 'Modifier mon choix'}
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
