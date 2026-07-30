'use client'

import Image from 'next/image'
import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react'
import { MagneticButton } from '@/components/magnetic-button'
import { Counter } from '@/components/counter'

const words = ['Build', 'your', 'business', 'properly.']

const stats = [
  { value: 10, suffix: '', label: 'Service tracks' },
  { value: 14, suffix: '', label: 'Checkup steps' },
  { value: 100, suffix: '%', label: 'Remote friendly' },
]

export function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    setMounted(true)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setPointer({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      })
    }

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setScrollY(window.scrollY)
      })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >


      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p
            className="text-eyebrow animate-fade"
            style={{ animationDelay: '120ms', animationFillMode: 'both' }}
          >
            Mere Simplicity
          </p>

          <h1 className="mt-6 text-[clamp(2.75rem,7.2vw,5.25rem)] leading-[0.94] font-semibold tracking-[-0.035em] text-balance">
            {words.map((word, i) => (
              <Fragment key={word}>
                <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                  <span
                    className="inline-block"
                    style={{
                      animation: mounted
                        ? `rise 1s cubic-bezier(0.16,1,0.3,1) ${180 + i * 110}ms both`
                        : undefined,
                      opacity: mounted ? undefined : 0,
                    }}
                  >
                    {word === 'properly.' ? (
                      <span className="font-serif font-normal italic tracking-[-0.01em]">
                        properly.
                      </span>
                    ) : (
                      word
                    )}
                  </span>
                </span>
                {i < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

          <p
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty animate-fade"
            style={{ animationDelay: '680ms', animationFillMode: 'both' }}
          >
            Smart solutions made simple for business setup, websites, systems, automation, and
            growth.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-3 animate-fade"
            style={{ animationDelay: '820ms', animationFillMode: 'both' }}
          >
            <MagneticButton href="#checkup" size="lg">
              Start Checkup
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#contact" size="lg" variant="outline">
              <MessageCircle className="size-4 transition-transform duration-300 group-hover:-rotate-12" />
              Talk to us
            </MagneticButton>
          </div>

          <dl
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-7 animate-fade"
            style={{ animationDelay: '960ms', animationFillMode: 'both' }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl font-semibold tracking-tight">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* media */}
        <div className="relative">
          <div
            className="relative aspect-4/5 w-full h-full"
            style={{
              transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -10 - scrollY * 0.04}px, 0)`,
              transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <video
              src="/media/an-ai-ide-core.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-5 top-10 hidden rounded-2xl border border-border bg-card/80 px-4 py-3 backdrop-blur-md lg:block animate-float-slow"
          >
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
              Based in South Africa
            </p>
            <p className="mt-1 text-sm font-medium">Working worldwide</p>
          </div>
        </div>
      </div>

      <a
        href="#checkup"
        className="mx-auto mt-16 hidden w-fit items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground transition-colors hover:text-foreground lg:flex"
      >
        Scroll
        <ArrowDown className="size-3.5 animate-bounce" />
      </a>
    </section>
  )
}
