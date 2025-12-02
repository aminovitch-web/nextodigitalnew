import { useCallback, useRef } from 'react'

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void
      closePopupWidget: () => void
    }
  }
}

export function useCalendly() {
  const loaded = useRef(false)
  const loading = useRef<Promise<void> | null>(null)

  const loadScript = useCallback(() => {
    if (loaded.current) return Promise.resolve()
    if (loading.current) return loading.current

    loading.current = new Promise<void>((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://assets.calendly.com/assets/external/widget.js'
      s.async = true
      s.onload = () => { loaded.current = true; resolve() }
      s.onerror = () => reject(new Error('Calendly script failed'))
      document.body.appendChild(s)
    })

    return loading.current
  }, [])

  const openCalendly = useCallback(async (url: string) => {
    await loadScript()
    window.Calendly?.initPopupWidget({ url })
  }, [loadScript])

  return { openCalendly }
}
