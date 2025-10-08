import FadeIn from '@/components/effects/FadeIn'
import { Toaster } from 'react-hot-toast' // 👈 ajoute ici

import Header from '@/layouts/Header/Header'
import Footer from '@/layouts/Footer/Footer'

import Hero from '@/components/sections/hero/Hero'
import Services from '@/components/sections/services/Services'
import Team from '@/components/sections/team/Team'
import Works from '@/components/sections/works/Works'
import Testimonials from '@/components/sections/testimonials/Testimonials'
import CTA from '@/components/sections/cta/CTA'
import Contact from '@/components/sections/contact/Contact'
import Process from '@/components/sections/process/Process'

export default function App() {
  return (
    <div className="theme" id="top">
      <a className="skip-link" href="#contenu">Aller au contenu</a>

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
          <Team />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={4} duration={1.5} distance={48}>
          <Works />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={5} duration={1.5} distance={48}>
          <Testimonials />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={6} duration={1.5} distance={48}>
          <CTA />
        </FadeIn>

        <FadeIn as="section" trigger="view" order={7} duration={1.5} distance={48}>
          <Contact />
        </FadeIn>
      </main>

      <FadeIn as="footer" trigger="mount" duration={1.4} distance={24}>
        <Footer />
      </FadeIn>

      {/* ✅ Toaster global (affiche les messages de succès/erreur du contact) */}
      <Toaster
        position="bottom-right"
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
    </div>
  )
}
