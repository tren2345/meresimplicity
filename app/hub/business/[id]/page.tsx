import { notFound } from 'next/navigation'
import { businesses, tutors } from '@/lib/hub/data'
import { BadgeCheck, Star, MapPin, Clock, PhoneCall, Share2, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import type { Business, Tutor } from '@/lib/hub/types'

export async function generateStaticParams() {
  return [
    ...businesses.map(b => ({ id: b.id })),
    ...tutors.map(t => ({ id: t.id }))
  ]
}

function isTutor(b: Business | Tutor): b is Tutor {
  return 'subjects' in b
}

export default function BusinessProfilePage({ params }: { params: { id: string } }) {
  const business = businesses.find(b => b.id === params.id)
  const tutor = tutors.find(t => t.id === params.id)
  const entity = business ?? tutor
  if (!entity) notFound()

  const isTut = isTutor(entity)

  return (
    <div className="pt-6 max-w-4xl mx-auto">
      <Link href="/hub" className="inline-flex items-center gap-1.5 text-sm text-indigo-500 hover:text-indigo-700 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Hub
      </Link>

      {/* Cover + Logo */}
      <div className={`relative rounded-3xl bg-gradient-to-br ${entity.coverColor} h-48 mb-16 overflow-hidden`}>
        <div className="absolute -bottom-10 left-6 sm:left-8 w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center text-4xl border-4 border-white">
          {entity.logo}
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left — Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Name + badges */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {entity.isVerified && (
                <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 rounded-full px-2.5 py-0.5 text-xs font-semibold border border-emerald-200">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified Student Business
                </span>
              )}
              {!isTut && (business as Business).isNew && (
                <span className="bg-amber-100 text-amber-700 rounded-full px-2.5 py-0.5 text-xs font-bold border border-amber-200">New</span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-indigo-950">{entity.name}</h1>
            {isTut ? (
              <p className="text-indigo-500 mt-1">{(entity as Tutor).yearLevel} · {(entity as Tutor).faculty}</p>
            ) : (
              <div className="flex items-center gap-1.5 text-indigo-500 mt-1 text-sm">
                <MapPin className="w-4 h-4" />
                {(entity as Business).location}
              </div>
            )}
            <div className="flex items-center gap-2 mt-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-indigo-900">{entity.rating}</span>
              <span className="text-indigo-400 text-sm">({entity.reviewCount} reviews)</span>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
            <h2 className="font-bold text-indigo-950 mb-3">About</h2>
            <p className="text-indigo-700 text-sm leading-relaxed">
              {isTut ? (entity as Tutor).bio : (entity as Business).description}
            </p>
          </div>

          {/* Tags / Subjects */}
          <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
            <h2 className="font-bold text-indigo-950 mb-3">{isTut ? 'Subjects & Modules' : 'Tags'}</h2>
            <div className="flex flex-wrap gap-2">
              {(isTut
                ? [...(entity as Tutor).subjects, ...(entity as Tutor).modules]
                : (entity as Business).tags
              ).map(tag => (
                <span key={tag} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm border border-indigo-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Price List or Availability */}
          {isTut ? (
            <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
              <h2 className="font-bold text-indigo-950 mb-4">Availability</h2>
              <div className="space-y-3">
                {(entity as Tutor).availability.map(a => (
                  <div key={a.day} className="flex items-start gap-3">
                    <span className="text-sm font-semibold text-indigo-700 w-28 flex-shrink-0">{a.day}</span>
                    <div className="flex flex-wrap gap-2">
                      {a.slots.map(s => (
                        <span key={s} className="bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs px-2.5 py-1 rounded-lg font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-indigo-50 flex items-center gap-2">
                <span className="text-sm text-indigo-500">Mode:</span>
                <span className="bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full text-sm font-semibold">
                  {(entity as Tutor).mode}
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
              <h2 className="font-bold text-indigo-950 mb-4">Price List</h2>
              <div className="space-y-3">
                {(entity as Business).priceList.map(item => (
                  <div key={item.name} className="flex items-center justify-between py-2 border-b border-indigo-50 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-indigo-900">{item.name}</p>
                      {item.description && <p className="text-xs text-indigo-400">{item.description}</p>}
                    </div>
                    <span className="text-sm font-bold text-indigo-600 flex-shrink-0 ml-4">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
            <h2 className="font-bold text-indigo-950 mb-4">Reviews</h2>
            {entity.reviews.length > 0 ? (
              <div className="space-y-4">
                {entity.reviews.map(r => (
                  <div key={r.id} className="flex gap-3">
                    <div className="text-2xl flex-shrink-0">{r.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-indigo-900">{r.author}</span>
                        <div className="flex">
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-xs text-indigo-400 ml-auto">{r.date}</span>
                      </div>
                      <p className="text-sm text-indigo-700">{r.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-indigo-400 text-center py-4">No reviews yet — be the first!</p>
            )}
          </div>
        </div>

        {/* Right — Sidebar */}
        <div className="space-y-4">
          {/* Contact Card */}
          <div className="bg-white rounded-2xl border border-indigo-100 p-5 shadow-sm sticky top-24">
            {isTut && (
              <div className="text-center mb-4 pb-4 border-b border-indigo-50">
                <p className="text-xs text-indigo-400 uppercase tracking-wider mb-1">Rate</p>
                <p className="text-3xl font-bold text-indigo-700">{(entity as Tutor).pricePerHour}</p>
                <p className="text-xs text-indigo-400">per hour</p>
              </div>
            )}

            <div className="space-y-2.5">
              {entity.social.whatsapp && (
                <a href={`https://wa.me/${entity.social.whatsapp}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors shadow-md"
                >
                  💬 {isTut ? 'Book via WhatsApp' : 'WhatsApp'}
                </a>
              )}
              <a href={`tel:${entity.phone}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-semibold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4" /> Call
              </a>
            </div>

            {/* Social Links */}
            {entity.social.instagram && (
              <div className="mt-4 pt-4 border-t border-indigo-50">
                <p className="text-xs text-indigo-400 mb-2">Find us on</p>
                <a href={`https://instagram.com/${entity.social.instagram}`} target="_blank" rel="noopener noreferrer"
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  @{entity.social.instagram}
                </a>
              </div>
            )}

            {!isTut && (
              <>
                {/* Opening Hours */}
                {(entity as Business).openingHours.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-indigo-50">
                    <div className="flex items-center gap-1.5 mb-3">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      <p className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">Hours</p>
                    </div>
                    {(entity as Business).openingHours.map(h => (
                      <div key={h.day} className="flex justify-between text-xs text-indigo-600 py-1">
                        <span className="font-medium">{h.day}</span>
                        <span className="text-indigo-400">{h.hours}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Campus */}
                <div className="mt-4 pt-4 border-t border-indigo-50">
                  <p className="text-xs text-indigo-400">Campus</p>
                  <p className="text-sm font-semibold text-indigo-800 mt-0.5">{entity.campus}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
