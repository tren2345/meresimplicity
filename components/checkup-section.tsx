'use client'

import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  MapPin,
  RotateCcw,
  Settings2,
  Sparkles,
  Target,
} from 'lucide-react'
import { MagneticButton } from '@/components/magnetic-button'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type Step = {
  id: string
  title: string
  description: string
  icon: typeof Globe
  options: string[]
}

const steps: Step[] = [
  {
    id: 'stage',
    title: 'Business stage',
    description: 'Where is your business right now?',
    icon: MapPin,
    options: ['Just an idea', 'Newly registered', 'Trading already', 'Established & growing'],
  },
  {
    id: 'presence',
    title: 'Online presence',
    description: 'How do customers currently find you?',
    icon: Globe,
    options: ['Nothing online yet', 'Social media only', 'Basic website', 'Website + listings'],
  },
  {
    id: 'admin',
    title: 'Daily admin',
    description: 'How are enquiries and follow-ups handled?',
    icon: Settings2,
    options: ['Scattered WhatsApp', 'Notebook & memory', 'Spreadsheets', 'A proper system'],
  },
  {
    id: 'goal',
    title: 'Next goal',
    description: 'What would make the biggest difference?',
    icon: Target,
    options: ['Look professional', 'Get more enquiries', 'Save admin time', 'Sell online'],
  },
]

const highlights = [
  'Guided questions, no jargon',
  'Clear picture of what is missing',
  'A recommended starting point',
]

export function CheckupSection() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const total = steps.length
  const step = steps[index]
  const answered = Object.keys(answers).length
  const progress = done ? 100 : Math.round((answered / total) * 100)

  const recommendation = useMemo(() => {
    const goal = answers.goal
    if (goal === 'Sell online') return 'Online Store / Ecommerce'
    if (goal === 'Save admin time') return 'Business Systems & Automation'
    if (goal === 'Get more enquiries') return 'Marketing & Brand Growth'
    if (answers.presence === 'Nothing online yet') return 'Website Services'
    return 'Full Business Digital Setup'
  }, [answers])

  const select = (value: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: value }))
    window.setTimeout(() => {
      if (index < total - 1) setIndex(index + 1)
      else setDone(true)
    }, 260)
  }

  const reset = () => {
    setAnswers({})
    setIndex(0)
    setDone(false)
  }

  return (
    <section id="checkup" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-secondary/70 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-eyebrow">Smart Business Checkup</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
                Let&apos;s understand your business{' '}
                <span className="font-serif font-normal italic">properly</span>.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground text-pretty">
                Answer a few guided questions so Mere Simplicity can understand where your business
                is, what is missing, and which solution will help you move forward.
              </p>
            </Reveal>

            <ul className="mt-9 space-y-3.5">
              {highlights.map((item, i) => (
                <Reveal key={item} delay={220 + i * 80}>
                  <li className="flex items-center gap-3 text-sm">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent/25 text-accent-foreground">
                      <Check className="size-3" />
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* interactive card */}
          <Reveal delay={120}>
            <div className="relative rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_30px_70px_-56px_rgba(0,0,0,0.5)] sm:p-9">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                    {done ? 'Complete' : `Step ${index + 1} of ${total}`}
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {done ? 'Your quick snapshot' : step.title}
                  </p>
                </div>
                <span className="font-mono text-sm tabular-nums text-muted-foreground">
                  {progress}%
                </span>
              </div>

              <div
                className="mt-4 h-1 overflow-hidden rounded-full bg-secondary"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Checkup progress"
              >
                <div
                  className="h-full rounded-full bg-foreground transition-[width] duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* step dots */}
              <div className="mt-6 flex items-center gap-2">
                {steps.map((s, i) => {
                  const complete = Boolean(answers[s.id])
                  const current = !done && i === index
                  return (
                    <span
                      key={s.id}
                      className={cn(
                        'h-1.5 flex-1 rounded-full transition-colors duration-500',
                        complete
                          ? 'bg-accent'
                          : current
                            ? 'bg-foreground/40'
                            : 'bg-secondary',
                      )}
                    />
                  )
                })}
              </div>

              <div className="mt-8 min-h-[19rem]">
                {done ? (
                  <div key="done" className="animate-rise">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase">
                      <Sparkles className="size-3 text-accent-foreground" />
                      Suggested focus
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                      {recommendation}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      Based on your answers, this is the strongest place to start. The full checkup
                      goes deeper across 14 short steps, then we confirm everything with you
                      directly.
                    </p>

                    <dl className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
                      {steps.map((s) => (
                        <div key={s.id} className="bg-card p-4">
                          <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                            {s.title}
                          </dt>
                          <dd className="mt-1.5 text-sm font-medium">{answers[s.id] ?? '—'}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <MagneticButton href="/checkup" size="lg">
                        Start Full Checkup
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </MagneticButton>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <RotateCcw className="size-3.5" />
                        Start again
                      </button>
                    </div>
                  </div>
                ) : (
                  <div key={step.id} className="animate-rise">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-secondary">
                        <step.icon className="size-4.5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label={step.description}
                      className="mt-6 grid gap-2.5 sm:grid-cols-2"
                    >
                      {step.options.map((option, i) => {
                        const selected = answers[step.id] === option
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => select(option)}
                            style={{ animationDelay: `${i * 60}ms` }}
                            className={cn(
                              'animate-fade group flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-medium transition-all duration-300',
                              'hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[0_12px_28px_-20px_rgba(0,0,0,0.5)]',
                              selected
                                ? 'border-foreground bg-secondary'
                                : 'border-border bg-card',
                            )}
                          >
                            {option}
                            <span
                              className={cn(
                                'grid size-5 shrink-0 place-items-center rounded-full border transition-all duration-300',
                                selected
                                  ? 'border-foreground bg-foreground text-primary-foreground'
                                  : 'border-border text-transparent group-hover:border-foreground/40',
                              )}
                            >
                              <Check className="size-3" />
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                      <button
                        type="button"
                        onClick={() => setIndex((i) => Math.max(0, i - 1))}
                        disabled={index === 0}
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 disabled:hover:text-muted-foreground"
                      >
                        <ArrowLeft className="size-3.5" />
                        Back
                      </button>
                      <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                        Preview of the full checkup
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
