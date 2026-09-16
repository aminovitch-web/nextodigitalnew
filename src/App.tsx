import FadeIn from '@/components/effects/FadeIn'
import { Toaster } from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Header from '@/layouts/Header/Header'
import Footer from '@/layouts/Footer/Footer'

import Hero from '@/components/sections/hero/Hero'
import Services from '@/components/sections/services/Services'
import Process from '@/components/sections/process/Process'
import Pricing from '@/components/sections/pricing/Pricing'
import Team from '@/components/sections/team/Team'
import Works from '@/components/sections/works/Works'
// import Testimonials from '@/components/sections/testimonials/Testimonials'
import CTA from '@/components/sections/cta/CTA'
import Contact from '@/components/sections/contact/Contact'
import LegalPage from '@/pages/Legal/LegalPage'
import CookieConsent from '@/components/privacy/CookieConsent'

function HomeContent() {
  const { t } = useTranslation()
  const isMobile =
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 960px)').matches
  const HEADER = isMobile ? 68 : 72

  const viewportMobileFix = isMobile
    ? { once: true, amount: 0.1, margin: `-${HEADER}px 0px -${HEADER}px 0px` }
    : { once: true, amount: 0.25 }

  const toastPosition = isMobile ? 'bottom-center' : 'bottom-right'

  return (
    <>
      <a className="skip-link" href="#contenu">
        {t('app.skip_to_content')}
      </a>

      <Header />

      <main id="contenu">
        <FadeIn as="section" trigger="mount" duration={1.4} distance={36}>
          <Hero />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={1} duration={1.5} distance={48}>
          <Services />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={2} duration={1.5} distance={48}>
          <Process />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={3} duration={1.5} distance={48}>
          <Pricing />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={4} duration={1.5} distance={48}>
          <Team />
        </FadeIn>

        <FadeIn
          as="section"
          trigger="view"
          order={5}
          duration={1.5}
          distance={48}
          viewport={viewportMobileFix}
        >
          <Works />
        </FadeIn>

        {/* Testimonials section removed */}

        <FadeIn as="section" trigger="view" order={6} duration={1.5} distance={48}>
          <CTA />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={7} duration={1.5} distance={48}>
          <Contact />
        </FadeIn>
      </main>

      <Toaster
        position={toastPosition}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#4E342E',
            color: '#fff',
            borderRadius: '12px',
            padding: '12px 16px',
            fontSize: '14px',
          },
          success: {
            style: { background: '#BDB76B', color: '#000' },
            iconTheme: { primary: '#000', secondary: '#BDB76B' },
          },
          error: {
            style: { background: '#C94C4C' },
          },
        }}
      />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="theme" id="top">
        <Header />
        <Routes>
          <Route path="/" element={<HomeContent />} />
          <Route path="/mentions-legales" element={<LegalPage type="legal" />} />
          <Route path="/politique-confidentialite" element={<LegalPage type="privacy" />} />
          <Route path="/cookies" element={<LegalPage type="cookies" />} />
          <Route path="*" element={<HomeContent />} />
        </Routes>
        <FadeIn as="footer" trigger="mount" duration={1.4} distance={24}>
          <Footer />
        </FadeIn>
        <CookieConsent />
      </div>
    </BrowserRouter>
  )
}
