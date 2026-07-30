'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MagneticButton } from '@/components/magnetic-button'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const pathname = usePathname() || '/'

  const getLinks = (path: string) => [
    { label: 'Home', href: path === '/' ? '#home' : '/#home' },
    { label: 'Checkup', href: path === '/checkup' ? '#checkup-start' : '/checkup', isCheckup: true },
    { label: 'Services', href: path === '/' ? '#services' : '/#services' },
    { label: 'Feedback', href: path === '/' ? '#feedback' : '/#feedback' },
    { label: 'FAQ', href: path === '/' ? '#faq' : '/#faq' },
    { label: 'Contact', href: path === '/' ? '#contact' : '/#contact' },
  ]

  const links = getLinks(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (pathname !== '/') return

    const sections = links
      .filter((l) => l.href.startsWith('#'))
      .map((l) => {
        try {
          return document.querySelector<HTMLElement>(l.href)
        } catch (e) {
          return null
        }
      })
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname, links])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleCheckupClick = (e: React.MouseEvent, link: any) => {
    if (link.isCheckup && pathname === '/checkup') {
      e.preventDefault()
      const saved = localStorage.getItem('smart-business-checkup-v2')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          parsed.currentStep = 1
          localStorage.setItem('smart-business-checkup-v2', JSON.stringify(parsed))
        } catch (err) {}
      }
      window.location.reload()
    }
    setOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[100] pointer-events-auto transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500',
        scrolled
          ? 'border-b border-border/80 bg-background/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href={pathname === '/' ? '#home' : '/#home'} className="shrink-0" aria-label="Mere Simplicity home">
          <Image src="/media/logo.PNG" alt="Mere Simplicity" width={180} height={60} className="object-contain h-8 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const id = link.href.replace('/#', '').replace('#', '')
              const isActive = (pathname === '/' && active === id) || (link.isCheckup && pathname === '/checkup')
              
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleCheckupClick(e, link)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'group relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        'absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-foreground transition-transform duration-500 ease-out',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MagneticButton href="/checkup" className="hidden sm:inline-flex">
            Start Checkup
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 ease-out lg:hidden',
          open ? 'max-h-[26rem] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
          <ul className="flex flex-col">
            {links.map((link, i) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={(e) => handleCheckupClick(e, link)}
                  style={{ transitionDelay: open ? `${i * 45}ms` : '0ms' }}
                  className={cn(
                    'flex items-center justify-between border-b border-border/60 py-3.5 text-base font-medium transition-all duration-500',
                    open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
                  )}
                >
                  {link.label}
                  <ArrowRight className="size-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/checkup"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground"
          >
            Start Checkup
            <ArrowRight className="size-4" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
