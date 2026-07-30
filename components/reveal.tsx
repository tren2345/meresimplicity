'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function useInView<T extends HTMLElement>(options?: { threshold?: number; once?: boolean }) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            if (options?.once !== false) observer.disconnect()
          } else if (options?.once === false) {
            setInView(false)
          }
        }
      },
      { threshold: options?.threshold ?? 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options?.threshold, options?.once])

  return { ref, inView }
}

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
}

/** Blur + slide reveal on scroll. Respects prefers-reduced-motion via CSS. */
export function Reveal({ children, className, delay = 0, as: Tag = 'div' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <Tag
      ref={ref}
      data-visible={inView ? 'true' : 'false'}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={cn('reveal', className)}
    >
      {children}
    </Tag>
  )
}

/** Staggers direct children with an incremental delay. */
export function RevealGroup({
  children,
  className,
  step = 90,
  start = 0,
}: {
  children: ReactNode[]
  className?: string
  step?: number
  start?: number
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={start + i * step}>
          {child}
        </Reveal>
      ))}
    </div>
  )
}
