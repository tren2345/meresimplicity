'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Star, BadgeCheck, ChevronLeft, ChevronRight, MapPin, PhoneCall } from 'lucide-react'
import { getFeaturedBusinesses } from '@/lib/hub/data'
import { tutors } from '@/lib/hub/data'

const featured = [...getFeaturedBusinesses(), ...tutors.filter(t => t.isFeatured)]

export function FeaturedCarousel() {
  const [idx, setIdx] = useState(0)
  const current = featured[idx]

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % featured.length), 5000)
    return () => clearInterval(t)
  }, [])

  if (!current) return null
  const isTutor = 'subjects' in current

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-indigo-950">✨ Featured This Week</h2>
          <p className="text-sm text-indigo-400 mt-0.5">Hand-picked top performers on campus</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIdx(i => (i - 1 + featured.length) % featured.length)} className="w-8 h-8 rounded-full bg-white border border-indigo-200 flex items-center justify-center text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => setIdx(i => (i + 1) % featured.length)} className="w-8 h-8 rounded-full bg-white border border-indigo-200 flex items-center justify-center text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className={`relative rounded-3xl bg-gradient-to-br ${current.coverColor} overflow-hidden shadow-2xl`}>
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-black/10 blur-2xl -translate-x-1/4 translate-y-1/4" />

        <div className="relative p-8 sm:p-10 flex flex-col sm:flex-row gap-8 items-start sm:items-center">
          {/* Logo */}
          <div className="flex-shrink-0 w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-5xl shadow-lg border border-white/30">
            {current.logo}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {current.isVerified && (
                <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white rounded-full px-2.5 py-0.5 text-xs font-semibold">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified
                </span>
              )}
              <span className="bg-amber-400/90 text-amber-900 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
                {isTutor ? '⭐ Top Tutor' : '🏆 Featured Business'}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">{current.name}</h3>
            <p className="text-white/80 text-sm sm:text-base mb-4 max-w-lg line-clamp-2">
              {isTutor ? (current as any).bio : (current as any).tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-white/90">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                <span className="font-bold">{current.rating}</span>
                <span className="text-white/60 text-sm">({current.reviewCount} reviews)</span>
              </div>
              {!isTutor && (
                <div className="flex items-center gap-1.5 text-sm">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{(current as any).location}</span>
                </div>
              )}
              {isTutor && (
                <div className="text-sm font-semibold text-amber-200">
                  {(current as any).pricePerHour}/hour
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="flex-shrink-0 flex flex-col gap-2">
            <Link href={`/hub/business/${current.id}`}
              className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 transition-colors shadow-md text-center"
            >
              View Profile
            </Link>
            <a href={`https://wa.me/${current.social.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white font-semibold text-sm hover:bg-white/30 transition-colors text-center border border-white/30"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {featured.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
