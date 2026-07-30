import type { Metadata } from 'next'
import { LegalLayout } from '@/components/legal-layout'
import { MagneticButton } from '@/components/magnetic-button'
import { Reveal } from '@/components/reveal'
import { Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Coming Soon | Mere Simplicity',
  description: 'This page is currently under construction.',
}

export default function ComingSoonPage() {
  return (
    <LegalLayout>
      <div className="mx-auto max-w-3xl px-5 py-32 sm:px-8 sm:py-48 text-center flex flex-col items-center justify-center">
        <Reveal>
          <div className="inline-flex items-center justify-center p-4 bg-secondary rounded-full mb-8">
            <Clock className="size-8 text-muted-foreground" />
          </div>
        </Reveal>
        
        <Reveal delay={100}>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Coming Soon
          </h1>
        </Reveal>
        
        <Reveal delay={200}>
          <p className="text-lg text-muted-foreground mb-12 max-w-md mx-auto">
            We are working hard to bring you this content. Please check back later or return to the homepage to explore our available services.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <MagneticButton href="/" size="lg">
            Return to Homepage
          </MagneticButton>
        </Reveal>
      </div>
    </LegalLayout>
  )
}
