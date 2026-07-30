'use client'

import { Quote } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    quote:
      'Mere Simplicity helped us turn a scattered business idea into something that looked clear and professional. The website structure made it easier for customers to understand what we offer and contact us.',
    name: 'Thabo Mokoena',
    role: 'Local Business Owner',
  },
  {
    quote:
      'The process was simple from the beginning. Instead of confusing tech language, everything was explained clearly. I finally had a clean online presence that matched my business.',
    name: 'Lerato Nkosi',
    role: 'Beauty Business Founder',
  },
  {
    quote:
      'What stood out was the way they thought beyond just design. They helped us understand our customer journey, enquiries, follow-ups, and how the website should actually support the business.',
    name: 'Sibusiso Dlamini',
    role: 'Service Business Owner',
  },
  {
    quote:
      'I needed help knowing where to start. The business checkup made everything clear. It showed what was missing, what mattered first, and what solution made sense for my stage.',
    name: 'Amanda Jacobs',
    role: 'Startup Founder',
  },
  {
    quote:
      'The systems approach helped us clean up our workflow. We stopped relying on scattered WhatsApp messages and started thinking properly about forms, tracking, and follow-up.',
    name: 'Kabelo Radebe',
    role: 'Operations Lead',
  },
  {
    quote:
      'The site felt clean, modern, and easy to use. Customers could see our services, contact us quickly, and understand the business without needing long explanations.',
    name: 'Nomsa Khumalo',
    role: 'Retail Business Owner',
  },
  {
    quote:
      'Mere Simplicity gave the brand a more serious online presence. The design was simple, sharp, and professional without feeling overloaded.',
    name: 'Michael van Wyk',
    role: 'Consultant',
  },
  {
    quote:
      'I liked that everything was practical. The focus was not just on looking nice, but on making the business easier to manage and easier for customers to trust.',
    name: 'Precious Maseko',
    role: 'Small Business Owner',
  },
]

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

export function TestimonialsSection() {
  return (
    <section
      id="feedback"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-secondary/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] font-bold tracking-tight text-foreground">
              What Our Customers Say
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 text-lg font-medium leading-relaxed text-foreground">
              See how Mere Simplicity helps businesses look professional, work smarter, and grow with simple digital solutions.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-4 text-sm font-semibold tracking-wide bg-background border border-border inline-block px-4 py-1.5 rounded-full text-foreground/80 shadow-sm">
              real client reviews will be added as projects are completed
            </p>
          </Reveal>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="relative break-inside-avoid rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md">
                <Quote
                  aria-hidden="true"
                  className="absolute right-6 top-6 size-6 text-foreground"
                />
                <blockquote className="text-[15px] leading-relaxed text-foreground/90 pr-8">
                  {testimonial.quote}
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full border border-border bg-background text-sm font-semibold text-foreground shadow-sm"
                  >
                    {initials(testimonial.name)}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{testimonial.name}</span>
                    <span className="text-xs font-medium text-muted-foreground">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
