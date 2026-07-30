'use client'

import { useState } from 'react'
import { ArrowRight, Check, Clock, Calendar, Loader2, Mail, MessageCircle, Phone } from 'lucide-react'
import { MagneticButton } from '@/components/magnetic-button'
import { Reveal } from '@/components/reveal'
import { OfficeHours } from '@/components/office-hours'
import { PopularTimes } from '@/components/popular-times'
import { cn } from '@/lib/utils'

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'Info@meresimplicity.com',
    href: 'mailto:Info@meresimplicity.com',
  },
  { icon: Phone, label: 'Phone', value: '065 281 5190', href: 'tel:+27652815190' },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us',
    href: 'https://wa.me/27652815190',
  },
  {
    icon: Calendar, 
    label: 'Booking', 
    value: 'Schedule a call', 
    href: 'https://cal.com/bonny-cfb1wp' 
  },
]

const fields = [
  { id: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { id: 'business', label: 'Business name', type: 'text', autoComplete: 'organization' },
] as const

export function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status !== 'idle') return
    setStatus('sending')
    window.setTimeout(() => setStatus('sent'), 1100)
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">


      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Get in touch. Let&apos;s build something{' '}
              <span className="font-serif font-normal italic">simple</span> that works.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground text-pretty">
              We can assist you online, from anywhere in South Africa and across the world. Free
              consultation for websites, systems, automation, marketing, branding, and business
              support.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {/* channels */}
          <div className="grid content-start gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {channels.map((channel, i) => (
                <Reveal key={channel.label} delay={i * 70}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-400 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[0_20px_40px_-32px_rgba(0,0,0,0.5)]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary transition-colors duration-300 group-hover:bg-accent/25">
                      <channel.icon className="size-4 transition-transform duration-300 group-hover:-rotate-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                        {channel.label}
                      </span>
                      <span className="mt-1 block truncate text-sm font-medium">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground" />
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={280}>
              <div className="rounded-2xl border border-border bg-secondary/60 p-6">
                <div className="flex items-center gap-2.5">
                  <Clock className="size-4" />
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase">Office hours</p>
                </div>
                <OfficeHours />
                
                <PopularTimes />
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={140}>
            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-border bg-card p-7 sm:p-9">
              {status === 'sent' ? (
                <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center animate-rise">
                  <span className="grid size-14 place-items-center rounded-full bg-accent/25">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">Thank you</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    Your details are ready to send. We&apos;ll come back to you with a clear next
                    step, usually within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-7 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                      Book a consultation
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Tell us a little about your business and we&apos;ll take it from there.
                    </p>
                  </div>

                  {fields.map((field) => (
                    <div key={field.id} className="group relative">
                      <input
                        id={field.id}
                        name={field.id}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        required={field.id !== 'business'}
                        placeholder=" "
                        className="peer w-full rounded-xl border border-border bg-background px-4 pt-6 pb-2.5 text-sm transition-colors outline-none focus:border-foreground/40"
                      />
                      <label
                        htmlFor={field.id}
                        className="pointer-events-none absolute left-4 top-4 origin-left text-sm text-muted-foreground transition-all duration-300 peer-focus:top-2 peer-focus:scale-[0.82] peer-focus:text-foreground peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.82]"
                      >
                        {field.label}
                      </label>
                    </div>
                  ))}

                  <div className="group relative">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder=" "
                      className="peer w-full resize-none rounded-xl border border-border bg-background px-4 pt-6 pb-2.5 text-sm transition-colors outline-none focus:border-foreground/40"
                    />
                    <label
                      htmlFor="message"
                      className="pointer-events-none absolute left-4 top-4 origin-left text-sm text-muted-foreground transition-all duration-300 peer-focus:top-2 peer-focus:scale-[0.82] peer-focus:text-foreground peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.82]"
                    >
                      What do you need help with?
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticButton
                      type="submit"
                      size="lg"
                      disabled={status === 'sending'}
                      className={cn(status === 'sending' && 'pointer-events-none')}
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Sending
                        </>
                      ) : (
                        <>
                          Book a consultation
                          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </MagneticButton>
                    <a
                      href="#checkup"
                      className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      Or start the business checkup
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
