import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getServiceBySlug, servicesData } from '@/lib/services-data'
import { LegalLayout } from '@/components/legal-layout'
import { Reveal } from '@/components/reveal'
import { MagneticButton } from '@/components/magnetic-button'
import { CheckCircle2, ArrowRight } from 'lucide-react'

// Generate static parameters for all services so they are built at build time
export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  
  if (!service) {
    return { title: 'Service Not Found | Mere Simplicity' }
  }

  return {
    title: `${service.title} | Mere Simplicity`,
    description: service.description,
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return (
    <LegalLayout>
      {/* Hero Section */}
      <section className="bg-background py-20 sm:py-32 border-b border-border">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-eyebrow mb-6">Service</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-tight mb-8 text-balance">
              {service.title}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
              {service.description}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-12 flex items-center justify-center gap-4">
              <MagneticButton href="https://cal.com/bonny-cfb1wp" size="lg">
                Book Consultation
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
        
        {/* Overview */}
        <section className="mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-6">Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {service.overview}
            </p>
          </Reveal>
        </section>

        {/* Benefits */}
        <section className="mb-24 bg-secondary/30 rounded-3xl p-8 sm:p-12">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8">Key Benefits</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {service.benefits.map((benefit, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="size-6 text-foreground shrink-0 mt-0.5" />
                  <p className="text-lg font-medium">{benefit}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-12">Our Process</h2>
          </Reveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal key={i} delay={i * 75}>
                <div className="relative group">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="grid size-10 place-items-center rounded-full bg-secondary text-foreground font-mono font-bold transition-colors group-hover:bg-foreground group-hover:text-background">
                      {i + 1}
                    </span>
                    {i !== service.process.length - 1 && (
                      <div className="hidden sm:block absolute top-5 left-14 right-0 h-px bg-border -z-10" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold">{step}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-10">Frequently Asked Questions</h2>
          </Reveal>
          <div className="grid gap-6">
            {service.faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
                  <h3 className="text-xl font-bold mb-4">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-foreground text-background p-10 sm:p-16 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              Ready to get started?
            </h2>
            <p className="text-background/80 text-lg mb-10 max-w-lg mx-auto">
              Let's discuss how we can implement {service.title.toLowerCase()} for your business.
            </p>
            <MagneticButton href="https://cal.com/bonny-cfb1wp" size="lg" className="bg-background text-foreground hover:bg-background/90">
              Schedule a Call <ArrowRight className="size-4 ml-2" />
            </MagneticButton>
          </Reveal>
        </section>

      </div>
    </LegalLayout>
  )
}
