import Image from 'next/image'
import type { Metadata } from 'next'
import { Mail, CheckCircle2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { MagneticButton } from '@/components/magnetic-button'
import { LegalLayout } from '@/components/legal-layout'

export const metadata: Metadata = {
  title: 'Meet the Founder | Mere Simplicity',
  description: 'Building businesses through simplicity, strategy, and technology.',
}

const expertise = [
  'Website Design & Development',
  'Business Automation',
  'Branding & Identity',
  'CRM & Lead Management',
  'Business Process Optimisation',
  'Digital Strategy',
  'Online Presence Development',
  'Business Systems Integration',
  'AI-Powered Business Solutions',
  'Technical Consulting',
]

const values = [
  { title: 'Simplicity', description: 'We remove unnecessary complexity and focus on solutions that are intuitive and practical.' },
  { title: 'Excellence', description: 'Every project is delivered with attention to detail, professionalism, and quality.' },
  { title: 'Innovation', description: 'We embrace modern technology to help businesses remain competitive in an evolving digital world.' },
  { title: 'Integrity', description: 'Transparency, honesty, and trust guide every decision and every client relationship.' },
  { title: 'Growth', description: 'When our clients succeed, we succeed.' },
]

export default function FounderPage() {
  return (
    <LegalLayout>
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        
        {/* Hero Section */}
        <section className="text-center mb-24">
          <Reveal>
            <p className="text-eyebrow mb-6">Let's grow your business together.</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-[-0.03em] leading-[1.1] mb-6">
              Building businesses through simplicity, strategy, and technology.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-16 mb-10 mx-auto w-72 h-[22rem] rounded-[2rem] overflow-hidden relative shadow-2xl ring-1 ring-border border-[0.5rem] border-background">
              <Image 
                src="/media/foundr.jpeg" 
                alt="BK Sithole - Founder" 
                fill 
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="prose prose-base sm:prose-lg prose-neutral dark:prose-invert mx-auto text-left">
              <p>
                Behind Mere Simplicity is <strong>BK Sithole</strong>, a software developer, digital strategist, and entrepreneur passionate about helping businesses grow through practical technology.
              </p>
              <p>
                Rather than offering complicated solutions, BK believes that every business—whether a startup, growing company, or established brand—deserves systems that are simple, effective, and built for real results.
              </p>
              <p>
                This belief became the foundation of Mere Simplicity.
              </p>
            </div>
          </Reveal>
        </section>

        <div className="h-px w-full bg-border/60 mb-20" />

        {/* My Story */}
        <section className="prose prose-base sm:prose-lg prose-neutral dark:prose-invert mx-auto mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8">My Story</h2>
            <p>I founded Mere Simplicity with one purpose:</p>
            <p className="text-xl font-semibold text-foreground">
              To remove complexity from business.
            </p>
            <p>
              Too many businesses struggle because technology feels overwhelming. Websites become expensive, branding becomes confusing, automation feels impossible, and business owners spend more time fighting systems than growing their companies.
            </p>
            <p>I wanted to change that.</p>
            <p>
              Mere Simplicity was created to bridge the gap between business and technology by providing solutions that are professional, modern, and easy to understand.
            </p>
            <p>Every project begins with one question:</p>
            <blockquote className="font-serif italic text-2xl text-foreground mt-8">
              "How can we make this simpler?"
            </blockquote>
          </Reveal>
        </section>

        {/* What I Do */}
        <section className="mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8 text-center sm:text-left">What I Do</h2>
            <p className="text-lg text-muted-foreground mb-8 text-center sm:text-left max-w-2xl">
              I help businesses design and implement digital systems that improve efficiency, strengthen their brand, and support long-term growth.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {expertise.map((item, i) => (
              <Reveal key={item} delay={i * 30}>
                <div className="flex items-center gap-3 bg-card border border-border/50 rounded-xl p-4 transition-colors hover:border-foreground/20">
                  <CheckCircle2 className="size-5 text-foreground shrink-0" />
                  <span className="font-medium text-sm sm:text-base">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* My Philosophy */}
        <section className="mb-24 bg-secondary/30 rounded-[2rem] p-10 sm:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-accent/5 rounded-full blur-3xl -z-10" />
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8">My Philosophy</h2>
            <div className="prose prose-base sm:prose-lg prose-neutral dark:prose-invert max-w-none">
              <p>Technology should never become another obstacle.</p>
              <p><strong>It should remove obstacles.</strong></p>
              <p>
                Every website, system, workflow, and automation should save time, improve customer experience, and allow business owners to focus on what matters most—running and growing their business.
              </p>
              <p>I believe simplicity is not the absence of sophistication.</p>
              <p className="text-xl font-bold text-foreground mt-8 text-balance">
                Simplicity is sophistication executed well.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Why Mere Simplicity Exists */}
        <section className="prose prose-base sm:prose-lg prose-neutral dark:prose-invert mx-auto mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8">Why Mere Simplicity Exists</h2>
            <p>Businesses don't need more software.</p>
            <p><strong>They need better solutions.</strong></p>
            <p>
              At Mere Simplicity we combine strategy, design, automation, and technology into practical systems that solve real business problems.
            </p>
            <p>Every recommendation is made with one goal:</p>
            <p className="text-xl font-bold text-foreground mt-8 text-balance">
              Helping businesses operate smarter, grow faster, and build lasting digital foundations.
            </p>
          </Reveal>
        </section>

        {/* Our Values */}
        <section className="mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-10 text-center sm:text-left">Our Values</h2>
          </Reveal>
          <div className="grid gap-6">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 50}>
                <div className="bg-card border border-border/60 rounded-2xl p-6 sm:p-8 transition-colors hover:border-foreground/20">
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Beyond Business */}
        <section className="prose prose-base sm:prose-lg prose-neutral dark:prose-invert mx-auto mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8">Beyond Business</h2>
            <p>
              I'm constantly learning, building, and exploring new technologies—from software engineering and artificial intelligence to cybersecurity, automation, and digital transformation.
            </p>
            <p>
              This continuous learning allows Mere Simplicity to deliver modern solutions that remain relevant as technology evolves.
            </p>
          </Reveal>
        </section>

        {/* A Personal Note */}
        <section className="prose prose-base sm:prose-lg prose-neutral dark:prose-invert mx-auto mb-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight mb-8">A Personal Note</h2>
            <p>Mere Simplicity is more than a business.</p>
            <p>
              It is a commitment to helping entrepreneurs, organisations, and growing companies unlock their potential through technology that is simple, purposeful, and designed to create lasting impact.
            </p>
            <p>
              Whether you're launching your first business or scaling an existing one, my goal is to become a trusted long-term technology partner—not just another service provider.
            </p>
          </Reveal>
        </section>

        {/* Contact & CTA */}
        <section className="rounded-[2.5rem] bg-foreground text-background p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
          
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-8 text-balance">
              Let's Build Something Meaningful Together.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-background/80 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              If you're ready to strengthen your business with modern websites, intelligent systems, automation, and practical digital solutions, I'd be honoured to work with you.
            </p>
            <p className="text-xl font-bold text-background mb-12">
              Let's create something that lasts.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <MagneticButton href="https://cal.com/bonny-cfb1wp" size="lg" className="w-full sm:w-auto bg-background text-foreground hover:bg-background/90 shadow-lg">
                Book a Consultation
              </MagneticButton>
              <MagneticButton href="/#checkup" size="lg" variant="outline" className="w-full sm:w-auto border-background/20 text-background hover:bg-background/10">
                Start Business Checkup
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 pt-12 border-t border-background/10">
              <a href="mailto:bonnysithole76@gmail.com" className="flex flex-col items-center gap-2 group">
                <Mail className="size-5 text-background/60 group-hover:text-background transition-colors" />
                <span className="font-mono text-xs uppercase tracking-widest text-background/60 group-hover:text-background transition-colors">Personal</span>
                <span className="font-medium">bonnysithole76@gmail.com</span>
              </a>
              <a href="mailto:info@meresimplicity.com" className="flex flex-col items-center gap-2 group">
                <Mail className="size-5 text-background/60 group-hover:text-background transition-colors" />
                <span className="font-mono text-xs uppercase tracking-widest text-background/60 group-hover:text-background transition-colors">Company</span>
                <span className="font-medium">info@meresimplicity.com</span>
              </a>
            </div>
          </Reveal>
        </section>

      </div>
    </LegalLayout>
  )
}
