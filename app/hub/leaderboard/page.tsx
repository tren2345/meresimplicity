import { leaderboard } from '@/lib/hub/data'
import Link from 'next/link'

const medals = ['🥇', '🥈', '🥉']

export default function LeaderboardPage() {
  return (
    <div className="pt-8">
      {/* Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 p-8 sm:p-10 mb-10 overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">🏆 Leaderboard</h1>
          <p className="text-white/90 max-w-lg">The top performing businesses and tutors on campus this month.</p>
        </div>
      </div>

      {/* Top 3 podium-style */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {leaderboard.slice(0, 3).map((entry, i) => (
          <Link key={entry.id} href={`/hub/business/${entry.id}`}>
            <div className={`relative bg-white rounded-2xl border shadow-lg p-5 text-center hover:shadow-xl transition-all cursor-pointer ${i === 0 ? 'border-amber-300 ring-2 ring-amber-200 -mt-4 pt-8' : 'border-indigo-100'}`}>
              {i === 0 && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-white text-xs font-bold px-3 py-1 rounded-full">👑 #1</div>}
              <div className="text-4xl mb-2">{entry.logo}</div>
              <div className="text-2xl mb-1">{medals[i]}</div>
              <h3 className="font-bold text-indigo-950 text-sm leading-tight mb-1">{entry.name}</h3>
              <p className="text-xs text-indigo-400 mb-2">{entry.category}</p>
              <p className="text-xs font-semibold text-indigo-600">{entry.metric}</p>
              <span className="inline-block mt-2 text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full border border-indigo-100">
                {entry.badge}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Ranked List */}
      <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-indigo-50">
          <h2 className="font-bold text-indigo-950">Full Rankings</h2>
        </div>
        <div className="divide-y divide-indigo-50">
          {leaderboard.map(entry => (
            <Link key={entry.id} href={`/hub/business/${entry.id}`} className="block hover:bg-indigo-50/50 transition-colors">
              <div className="flex items-center gap-4 px-6 py-4">
                <span className="text-lg font-black text-indigo-300 w-6 text-center">
                  {entry.rank <= 3 ? medals[entry.rank - 1] : `#${entry.rank}`}
                </span>
                <span className="text-2xl">{entry.logo}</span>
                <div className="flex-1">
                  <p className="font-bold text-indigo-950 text-sm">{entry.name}</p>
                  <p className="text-xs text-indigo-400">{entry.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-indigo-700">{entry.metric}</p>
                  <span className="text-[10px] text-indigo-400">{entry.badge}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
