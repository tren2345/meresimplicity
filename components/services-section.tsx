'use client'

import { useState } from 'react'
import { ArrowRight, Check, Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { services } from '@/components/services-data'
import { cn } from '@/lib/utils'

export function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>(services[0].id)

  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-eyebrow">What we offer</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Ten ways to make your business{' '}
              <span className="font-serif font-normal italic">simpler</span>.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground text-pretty">
              Every track can stand alone or connect into a full digital setup. Open one to see
              what it includes and what you walk away with.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {services.map((service, i) => {
            const open = openId === service.id
            return (
              <Reveal key={service.id} delay={Math.min(i, 6) * 60}>
                <article
                  className={cn(
                    'group relative overflow-hidden rounded-[1.5rem] border transition-all duration-500 break-inside-avoid mb-4',
                    open
                      ? 'border-foreground/25 bg-card shadow-xl'
                      : 'border-border bg-card hover:-translate-y-0.5 hover:border-foreground/20',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 top-0 h-px origin-left bg-accent transition-transform duration-700',
                      open ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />

                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">
                        {service.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenId(open ? null : service.id)}
                        aria-expanded={open}
                        aria-controls={`panel-${service.id}`}
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-500',
                          open
                            ? 'rotate-45 border-foreground bg-foreground text-primary-foreground'
                            : 'border-border text-foreground hover:border-foreground/40 hover:bg-muted',
                        )}
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>

                    <h3 className="mt-5 font-serif text-[2.25rem] leading-[1.05] font-semibold tracking-tight text-foreground text-balance">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>

                    <div
                      id={`panel-${service.id}`}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-500 ease-out',
                        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-7 border-t border-border pt-7">
                          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                            What it includes
                          </p>
                          <ul className="mt-4 grid gap-2.5">
                            {service.includes.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm">
                                <Check className="mt-0.5 size-3.5 shrink-0 text-accent-foreground" />
                                <span className="text-muted-foreground">{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-7 grid content-start gap-5 rounded-2xl bg-secondary/70 p-5">
                            <div>
                              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                                Best for
                              </p>
                              <p className="mt-2 text-sm leading-relaxed">{service.bestFor}</p>
                            </div>
                            <div>
                              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                                Result
                              </p>
                              <p className="mt-2 text-sm leading-relaxed">{service.result}</p>
                            </div>
                            <a
                              href="#checkup"
                              className="group/link inline-flex items-center gap-2 text-sm font-semibold"
                            >
                              Start {service.label.split(' ')[0].toLowerCase()} checkup
                              <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
