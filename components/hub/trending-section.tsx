import Link from 'next/link'
import { getTrendingBusinesses, getNewBusinesses } from '@/lib/hub/data'
import { BusinessCard } from './business-card'
import { ArrowRight } from 'lucide-react'

export function TrendingSection() {
  const trending = getTrendingBusinesses()
  const newOnes = getNewBusinesses()

  return (
    <>
      {/* Trending */}
      <section className="mb-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-indigo-950">🔥 Trending This Week</h2>
          <Link href="/hub" className="flex items-center gap-1 text-sm text-indigo-500 font-medium hover:text-indigo-700 transition-colors">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {trending.map(b => <BusinessCard key={b.id} business={b} />)}
        </div>
      </section>

      {/* New Arrivals */}
      {newOnes.length > 0 && (
        <section className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-indigo-950">🆕 New Arrivals</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {newOnes.map(b => <BusinessCard key={b.id} business={b} />)}
          </div>
        </section>
      )}
    </>
  )
}
