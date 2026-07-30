'use client'

import { useState } from 'react'
import Link from 'next/link'
import { feedItems } from '@/lib/hub/data'
import { ArrowRight } from 'lucide-react'

export function ActivityFeed() {
  const [visible, setVisible] = useState(5)

  return (
    <section className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-indigo-950">📢 What's Happening</h2>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs font-medium text-emerald-600">Live</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden divide-y divide-indigo-50">
        {feedItems.slice(0, visible).map((item, i) => (
          <div key={item.id} className="flex items-start gap-4 px-5 py-4 hover:bg-indigo-50/50 transition-colors">
            {/* Emoji avatar */}
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-lg">
              {item.emoji}
            </div>
            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-indigo-900 leading-snug">
                {item.text}
                {item.link && (
                  <Link href={item.link} className="ml-2 text-indigo-500 font-semibold hover:text-indigo-700 underline underline-offset-2 text-xs">
                    {item.linkText} →
                  </Link>
                )}
              </p>
              <p className="text-xs text-indigo-400 mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>

      {visible < feedItems.length && (
        <div className="text-center mt-4">
          <button
            onClick={() => setVisible(v => v + 4)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1 mx-auto"
          >
            Load more <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  )
}
