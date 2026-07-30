'use client'

import Image from 'next/image'
import { Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { MagneticButton } from '@/components/magnetic-button'
import { Counter } from '@/components/counter'

const expertise = [
  'Business Systems',
  'Website Development',
  'Automation',
  'Business Strategy',
  'Process Improvement',
  'UI/UX Design',
  'Branding',
  'Digital Transformation',
]

const timeline = [
  { year: 'Present', role: 'Helping Businesses Grow', desc: 'Focusing on smart systems and digital foundations.' },
  { year: '2023', role: 'Founded Mere Simplicity', desc: 'Started with a mission to simplify technology for business owners.' },
  { year: '2021', role: 'Industrial Engineering Student', desc: 'Developing a systems-thinking mindset to solve complex problems.' },
]

export function FounderSection() {
  return (
    <section id="founder" className="relative overflow-hidden py-16 sm:py-24 bg-secondary/30">
      {/* Subtle Blueprint Pattern */}
      <div 
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] items-start">
          
          {/* Left Column: Image & Visuals */}
          <div className="relative mx-auto w-full max-w-[18rem] lg:sticky lg:top-32">
            <Reveal>
              <div className="group relative aspect-square w-full rounded-full border border-border bg-card p-4 shadow-xl transition-transform duration-700 hover:scale-[1.02]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src="/media/foundr.jpeg"
                    alt="Bonny Sithole"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                  />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -right-2 top-12 animate-float-slow rounded-full border border-border bg-card/90 px-4 py-2 shadow-lg backdrop-blur-md sm:-right-6">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">
                    Founder & CEO
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-12 text-center">
                <blockquote className="font-serif text-xl italic leading-relaxed text-muted-foreground">
                  "The best technology isn't the most complicated—it's the one that makes your business simpler."
                </blockquote>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <div className="h-px w-8 bg-border" />
                  <span className="font-serif text-[1.75rem] italic tracking-tight text-foreground">
                    Bonny Sithole
                  </span>
                  <div className="h-px w-8 bg-border" />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Content */}
          <div className="grid gap-12">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">
                  Meet the Founder
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-semibold tracking-tight">
                  Hi, I'm Bonny Sithole.
                </h2>
              </Reveal>
              <Reveal delay={150}>
                <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
                  <p>
                    Founder & CEO of <strong className="font-semibold text-foreground">Mere Simplicity</strong> and an <strong className="font-semibold text-foreground">Industrial Engineering student</strong> passionate about solving business problems through technology, systems, and automation.
                  </p>
                  <p>
                    I started Mere Simplicity because I believe technology shouldn't make running a business more complicated—it should make it simpler. My focus is helping entrepreneurs and growing businesses build strong digital foundations through websites, business systems, automation, branding, and practical solutions that save time and create opportunities for growth.
                  </p>
                  <p>
                    Every project is approached with a systems-thinking mindset: understanding how a business works before recommending the right digital solution. The goal isn't just to build websites—it's to build businesses that operate smarter, communicate better, and grow with confidence.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Counters */}
            <Reveal delay={200}>
              <div className="grid grid-cols-3 gap-4 border-y border-border py-6 text-center sm:text-left">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    <Counter to={50} suffix="+" />
                  </div>
                  <div className="mt-2 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Businesses Helped
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    <Counter to={120} suffix="+" />
                  </div>
                  <div className="mt-2 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Projects Completed
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    <Counter to={80} suffix="+" />
                  </div>
                  <div className="mt-2 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Systems Built
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-10 sm:grid-cols-2">
              {/* Timeline */}
              <Reveal delay={250}>
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">
                    The Journey
                  </h3>
                  <div className="mt-6 border-l border-border pl-6 space-y-8">
                    {timeline.map((item, i) => (
                      <div key={i} className="relative">
                        <span className="absolute -left-[1.65rem] top-1.5 size-2 rounded-full bg-accent ring-4 ring-background" />
                        <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground">{item.year}</span>
                        <h4 className="mt-1.5 font-semibold text-foreground">{item.role}</h4>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Expertise */}
              <Reveal delay={300}>
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">
                    Areas of Expertise
                  </h3>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {expertise.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* CTA */}
            <Reveal delay={350}>
              <div className="mt-4 overflow-hidden rounded-[2rem] bg-foreground p-8 text-background sm:p-10 relative isolate">
                {/* Decorative blob inside CTA */}
                <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-background/5 blur-3xl" />
                
                <h3 className="font-serif text-[1.75rem] sm:text-3xl leading-tight font-semibold tracking-tight text-background">
                  Let's build something meaningful together.
                </h3>
                <p className="mt-4 text-base text-background/80 leading-relaxed max-w-lg">
                  Whether you're starting a new business, improving an existing one, or looking to automate your operations, I'd love to hear about your vision.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <MagneticButton
                    href="mailto:bonnysithole76@gmail.com?subject=Let's%20build%20something%20meaningful"
                    size="lg"
                    className="bg-background text-foreground hover:bg-background/90 font-medium"
                  >
                    <Mail className="size-4" />
                    Let's Talk
                  </MagneticButton>
                  <a href="mailto:bonnysithole76@gmail.com" className="font-mono text-xs font-bold tracking-widest text-background/80 hover:text-background underline underline-offset-4 transition-colors">
                    bonnysithole76@gmail.com
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
