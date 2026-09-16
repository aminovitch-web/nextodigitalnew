import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { activateKlaro } from './klaro'

export default function KlaroConsent() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage || i18n.language

  useEffect(() => {
    activateKlaro(language)
  }, [language])

  return null
}
