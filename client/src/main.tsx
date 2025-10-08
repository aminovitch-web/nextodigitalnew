import React from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import '@/index.css'

import Plausible from 'plausible-tracker'   

const { trackPageview } = Plausible({
  domain: 'nexto.digital',
  apiHost: 'https://plausible.io',
})
trackPageview()

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
