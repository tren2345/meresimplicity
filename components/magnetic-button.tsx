'use client'

import { useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
  variant?: 'solid' | 'outline'
  size?: 'sm' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
}

/**
 * Button with a subtle magnetic pull toward the cursor plus a soft radial
 * highlight that follows the pointer. Falls back to a plain button when the
 * pointer is coarse or motion is reduced.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = 'solid',
  size = 'sm',
  type = 'button',
  disabled,
}: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [glow, setGlow] = useState({ x: 50, y: 50, on: false })

  const handleMove = (e: React.PointerEvent) => {
    const node = ref.current
    if (!node || e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = node.getBoundingClientRect()
    const relX = e.clientX - rect.left
    const relY = e.clientY - rect.top
    setOffset({
      x: ((relX - rect.width / 2) / rect.width) * 10,
      y: ((relY - rect.height / 2) / rect.height) * 8,
    })
    setGlow({ x: (relX / rect.width) * 100, y: (relY / rect.height) * 100, on: true })
  }

  const reset = () => {
    setOffset({ x: 0, y: 0 })
    setGlow((g) => ({ ...g, on: false }))
  }

  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight',
    'transition-[transform,box-shadow,background-color,color,border-color] duration-300 ease-out',
    'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:scale-[0.97]',
    size === 'lg' ? 'px-7 py-4 text-[15px]' : 'px-5 py-2.5 text-sm',
    variant === 'solid'
      ? 'bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.16)] hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)]'
      : 'border border-border bg-card/60 text-foreground hover:border-foreground/30 hover:bg-card',
    disabled && 'pointer-events-none opacity-50',
    className,
  )

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, color-mix(in oklab, var(--accent) 55%, transparent), transparent 70%)`,
          opacity: glow.on ? 0.9 : 0,
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  )

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  } as React.CSSProperties

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className={classes}
        style={style}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      disabled={disabled}
      className={classes}
      style={style}
    >
      {inner}
    </button>
  )
}
