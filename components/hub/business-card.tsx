import Link from 'next/link'
import { Star, MapPin, BadgeCheck } from 'lucide-react'
import type { Business, Tutor } from '@/lib/hub/types'

interface BusinessCardProps {
  business: Business | Tutor
  variant?: 'grid' | 'list'
}

function isTutor(b: Business | Tutor): b is Tutor {
  return 'subjects' in b
}

export function BusinessCard({ business: b, variant = 'grid' }: BusinessCardProps) {
  const isTut = isTutor(b)
  const href = `/hub/business/${b.id}`

  return (
    <Link href={href} className="block group">
      <div className="bg-white rounded-2xl border border-indigo-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        {/* Cover */}
        <div className={`h-24 bg-gradient-to-br ${b.coverColor} relative flex items-center justify-center`}>
          <span className="text-5xl">{b.logo}</span>
          {b.isVerified && (
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 text-xs font-semibold text-emerald-600">
              <BadgeCheck className="w-3.5 h-3.5" />
              Verified
            </div>
          )}
          {(b as Business).isNew && (
            <div className="absolute top-2 left-2 bg-amber-400 text-amber-900 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              New
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-4">
          <h3 className="font-bold text-indigo-950 text-sm group-hover:text-indigo-600 transition-colors leading-tight">{b.name}</h3>
          
          {isTut ? (
            <p className="text-xs text-indigo-400 mt-0.5">{(b as Tutor).yearLevel}</p>
          ) : (
            <div className="flex items-center gap-1 text-xs text-indigo-400 mt-0.5">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{(b as Business).location}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-1 mt-2">
            {(isTut ? (b as Tutor).subjects : (b as Business).tags).slice(0, 2).map(tag => (
              <span key={tag} className="bg-indigo-50 text-indigo-600 text-[10px] font-medium px-2 py-0.5 rounded-full">{tag}</span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-indigo-50">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-indigo-900">{b.rating}</span>
              <span className="text-xs text-indigo-400">({b.reviewCount})</span>
            </div>
            {isTut ? (
              <span className="text-xs font-bold text-indigo-600">{(b as Tutor).pricePerHour}/hr</span>
            ) : (
              <span className="text-xs text-indigo-400">{(b as Business).views} views</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
