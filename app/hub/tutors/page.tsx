import { tutors } from '@/lib/hub/data'
import { BusinessCard } from '@/components/hub/business-card'
import { BookOpen, Users, Star } from 'lucide-react'
import Link from 'next/link'

export default function TutorsPage() {
  const allSubjects = [...new Set(tutors.flatMap(t => t.subjects))]

  return (
    <div className="pt-8">
      {/* Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 p-8 sm:p-10 mb-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">📚 Campus Tutors</h1>
          <p className="text-white/80 max-w-xl mb-6">Find a tutor for any subject. All verified student tutors — peer support that works.</p>
          <div className="flex flex-wrap gap-4 text-white/90 text-sm">
            <div className="flex items-center gap-2"><Users className="w-4 h-4" /> {tutors.length} tutors available</div>
            <div className="flex items-center gap-2"><BookOpen className="w-4 h-4" /> {allSubjects.length} subjects covered</div>
            <div className="flex items-center gap-2"><Star className="w-4 h-4 fill-amber-300 text-amber-300" /> Average 4.8 rating</div>
          </div>
        </div>
      </div>

      {/* Subject Filter Chips */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">Filter by Subject</h2>
        <div className="flex flex-wrap gap-2">
          <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-sm font-medium">All</button>
          {allSubjects.map(s => (
            <button key={s} className="px-4 py-1.5 rounded-full bg-white text-indigo-700 text-sm font-medium border border-indigo-200 hover:border-indigo-400 transition-colors">
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Tutor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tutors.map(t => (
          <Link key={t.id} href={`/hub/business/${t.id}`} className="block">
            <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              {/* Cover */}
              <div className={`h-24 bg-gradient-to-br ${t.coverColor} relative flex items-center justify-center`}>
                <span className="text-5xl">{t.logo}</span>
                {t.isVerified && (
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                    ✓ Verified
                  </div>
                )}
                <div className="absolute bottom-2 left-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                  {t.pricePerHour}/hr
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-indigo-950 text-base">{t.name}</h3>
                <p className="text-xs text-indigo-400 mt-0.5 mb-3">{t.yearLevel}</p>

                {/* Subjects */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t.subjects.map(s => (
                    <span key={s} className="bg-indigo-50 text-indigo-600 text-[11px] font-medium px-2 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Stats row */}
                <div className="flex items-center justify-between pt-3 border-t border-indigo-50 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-indigo-900">{t.rating}</span>
                    <span className="text-indigo-400">({t.reviewCount})</span>
                  </div>
                  <span className="text-xs text-indigo-400">{t.totalSessions} sessions</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${t.mode === 'Online' ? 'bg-blue-50 text-blue-600' : t.mode === 'In-Person' ? 'bg-green-50 text-green-600' : 'bg-purple-50 text-purple-600'}`}>
                    {t.mode}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Become a tutor CTA */}
      <div className="mt-12 text-center bg-white rounded-2xl border border-indigo-100 p-8 shadow-sm">
        <h2 className="text-xl font-bold text-indigo-950 mb-2">Are you a strong student?</h2>
        <p className="text-indigo-500 mb-5">Join the Hub as a tutor and earn while helping your peers.</p>
        <Link href="/hub/list-business"
          className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold text-sm hover:shadow-lg transition-all"
        >
          🎓 Register as a Tutor
        </Link>
      </div>
    </div>
  )
}
