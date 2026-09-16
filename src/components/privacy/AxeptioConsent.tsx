import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { activateAxeptio } from './axeptio'

export default function AxeptioConsent() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage || i18n.language

  useEffect(() => activateAxeptio(language), [language])

  return null
}
