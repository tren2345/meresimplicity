import { SplashScreen } from '@/components/splash-screen'
import { ScrollProgress } from '@/components/scroll-progress'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { CapabilityMarquee } from '@/components/capability-marquee'
import { CheckupSection } from '@/components/checkup-section'
import { ProcessSection } from '@/components/process-section'
import { ServicesSection } from '@/components/services-section'

import { TestimonialsSection } from '@/components/testimonials-section'
import { FaqSection } from '@/components/faq-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SplashScreen />
      <ScrollProgress />
      <SiteHeader />
      <main id="content">
        <Hero />
        <CapabilityMarquee />
        <CheckupSection />
        <ProcessSection />
        <ServicesSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
