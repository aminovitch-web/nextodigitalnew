import FadeIn from '@/components/effects/FadeIn'

import Hero from '@/components/sections/hero/Hero'
import Services from '@/components/sections/services/Services'
import Team from '@/components/sections/team/Team'
import Works from '@/components/sections/works/Works'
// import Testimonials from '@/components/sections/testimonials/Testimonials'
import CTA from '@/components/sections/cta/CTA'
import Contact from '@/components/sections/contact/Contact'
import Footer from '@/layouts/Footer/Footer'

export default function Home() {
  return (
    <>
      <FadeIn as="section" trigger="mount" order={1} duration={1.6} distance={36}>
        <Hero />
      </FadeIn>

      <FadeIn as="section" order={2} trigger="view" duration={1.6} distance={48}>
        <Services />
      </FadeIn>

      <FadeIn as="section" order={3} trigger="view" duration={1.6} distance={48}>
        <Team />
      </FadeIn>

      <FadeIn as="section" order={4} trigger="view" duration={1.6} distance={48}>
        <Works />
      </FadeIn>

      {/* Testimonials section removed */}

      <FadeIn as="section" order={5} trigger="view" duration={1.6} distance={48}>
        <CTA />
      </FadeIn>

      <FadeIn as="section" order={6} trigger="view" duration={1.6} distance={48}>
        <Contact />
      </FadeIn>

      <FadeIn as="footer" order={7} trigger="view" duration={1.8} distance={32}>
        <Footer />
      </FadeIn>
    </>
  )
}

