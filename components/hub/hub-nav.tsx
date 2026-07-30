'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, Menu, X, ChevronDown } from 'lucide-react'
import { categories } from '@/lib/hub/data'
import { useRouter } from 'next/navigation'

export function HubNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const [q, setQ] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (q.trim()) router.push(`/hub?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-indigo-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4">

          {/* Logo */}
          <Link href="/hub" className="flex items-center gap-2 flex-shrink-0">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shadow-md">H</div>
            <span className="font-bold text-indigo-900 text-base hidden sm:block">Campus Hub</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-300" />
              <input
                type="text"
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search tutors, food, designers..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-indigo-200 bg-indigo-50 text-sm text-indigo-900 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all"
              />
            </div>
          </form>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {/* Categories Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setCatOpen(true)}
                onMouseLeave={() => setCatOpen(false)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-indigo-700 hover:bg-indigo-50 transition-colors"
              >
                Categories <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {catOpen && (
                <div
                  onMouseEnter={() => setCatOpen(true)}
                  onMouseLeave={() => setCatOpen(false)}
                  className="absolute top-full left-0 mt-1 w-56 bg-white rounded-2xl shadow-xl border border-indigo-100 p-2 grid grid-cols-1 gap-0.5"
                >
                  {categories.map(c => (
                    <Link key={c.id} href={`/hub/${c.id}`}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-indigo-50 text-indigo-800 text-sm transition-colors"
                      onClick={() => setCatOpen(false)}
                    >
                      <span className="text-base">{c.emoji}</span>
                      <span>{c.label}</span>
                      <span className="ml-auto text-xs text-indigo-400">{c.count}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/hub/tutors"     className="px-3 py-2 rounded-lg text-indigo-700 hover:bg-indigo-50 transition-colors">Tutors</Link>
            <Link href="/hub/deals"      className="px-3 py-2 rounded-lg text-indigo-700 hover:bg-indigo-50 transition-colors">Deals</Link>
            <Link href="/hub/events"     className="px-3 py-2 rounded-lg text-indigo-700 hover:bg-indigo-50 transition-colors">Events</Link>
            <Link href="/hub/leaderboard" className="px-3 py-2 rounded-lg text-indigo-700 hover:bg-indigo-50 transition-colors">Leaderboard</Link>
          </nav>

          {/* CTA */}
          <Link
            href="/hub/list-business"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            + List Your Business
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-indigo-700 hover:bg-indigo-50"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-300" />
            <input
              type="text"
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search tutors, food, designers..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-indigo-200 bg-indigo-50 text-sm text-indigo-900 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
            />
          </div>
        </form>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-indigo-100 bg-white px-4 py-4 space-y-1">
          {[
            { href: '/hub', label: 'Home' },
            { href: '/hub/tutors', label: '📚 Tutors' },
            { href: '/hub/deals', label: '🏷️ Deals' },
            { href: '/hub/events', label: '📅 Events' },
            { href: '/hub/leaderboard', label: '🏆 Leaderboard' },
            { href: '/hub/resources', label: '📦 Resources' },
          ].map(item => (
            <Link key={item.href} href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-indigo-800 font-medium hover:bg-indigo-50 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link href="/hub/list-business"
              onClick={() => setMenuOpen(false)}
              className="block text-center px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold"
            >
              + List Your Business
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
