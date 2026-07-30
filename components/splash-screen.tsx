'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export function SplashScreen() {
  const [phase, setPhase] = useState<'in' | 'out' | 'gone'>('in')

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      setPhase('gone')
      return
    }

    const out = window.setTimeout(() => setPhase('out'), 900)
    const gone = window.setTimeout(() => setPhase('gone'), 1650)
    return () => {
      window.clearTimeout(out)
      window.clearTimeout(gone)
    }
  }, [])

  useEffect(() => {
    if (phase === 'gone') return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center bg-background transition-[opacity,filter] duration-700 ease-out"
      style={{
        opacity: phase === 'out' ? 0 : 1,
        filter: phase === 'out' ? 'blur(12px)' : 'none',
      }}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="animate-rise">
          <Image src="/media/logo.PNG" alt="Mere Simplicity" width={220} height={80} className="object-contain h-12 w-auto" />
        </div>
        <div className="h-px w-40 overflow-hidden bg-border">
          <div
            className="h-full bg-foreground"
            style={{
              animation: 'splash-line 1.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          />
        </div>
      </div>
      <style>{`@keyframes splash-line { from { transform: translateX(-100%) } to { transform: translateX(0) } }`}</style>
    </div>
  )
}
