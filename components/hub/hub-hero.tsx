'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const suggestions = ['Accounting tutor', 'Logo design', 'Food near me', 'Phone repairs', 'Braids', 'Printing', 'Transport']

export function HubHero() {
  const [q, setQ] = useState('')
  const [activeSug, setActiveSug] = useState<string | null>(null)
  const router = useRouter()

  const handleSearch = (val?: string) => {
    const query = val ?? q
    if (query.trim()) router.push(`/hub?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section className="py-16 sm:py-24 text-center">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 bg-white border border-indigo-200 rounded-full px-4 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm mb-8"
      >
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        89 student businesses · 24 tutors · 1 campus
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-5xl lg:text-6xl font-bold text-indigo-950 tracking-tight text-balance mb-5"
      >
        Discover.{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-600">Support.</span>{' '}
        Grow.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg sm:text-xl text-indigo-700/70 max-w-2xl mx-auto mb-10"
      >
        Find student-owned businesses, tutors, freelancers, and campus services — all in one place.
      </motion.p>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
        className="max-w-2xl mx-auto"
      >
        <div className="flex gap-2 bg-white rounded-2xl shadow-xl border border-indigo-100 p-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
            <input
              type="text"
              value={q}
              onChange={e => setQ(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Search tutors, snacks, designers…"
              className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-transparent text-indigo-900 placeholder:text-indigo-300 focus:outline-none text-base"
            />
          </div>
          <button
            onClick={() => handleSearch()}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all"
          >
            Search
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => handleSearch(s)}
              onMouseEnter={() => setActiveSug(s)}
              onMouseLeave={() => setActiveSug(null)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                activeSug === s
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-indigo-700 border-indigo-200 hover:border-indigo-400'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
        className="flex flex-wrap justify-center gap-8 mt-12 text-indigo-800"
      >
        {[
          { label: 'Active Businesses', value: '89+' },
          { label: 'Tutors Available', value: '24' },
          { label: 'Reviews Given', value: '340+' },
          { label: 'Students Supported', value: '1,200+' },
        ].map(s => (
          <div key={s.label} className="text-center">
            <div className="text-2xl font-bold text-indigo-600">{s.value}</div>
            <div className="text-xs text-indigo-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
