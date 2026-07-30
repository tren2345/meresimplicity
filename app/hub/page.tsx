import { HubHero } from '@/components/hub/hub-hero'
import { CategoryGrid } from '@/components/hub/category-grid'
import { FeaturedCarousel } from '@/components/hub/featured-carousel'
import { TrendingSection } from '@/components/hub/trending-section'
import { ActivityFeed } from '@/components/hub/activity-feed'
import { BusinessCard } from '@/components/hub/business-card'
import { tutors } from '@/lib/hub/data'
import Link from 'next/link'

export default function HubPage() {
  const featuredTutors = tutors.filter(t => t.isFeatured)

  return (
    <div className="pt-8">
      <HubHero />
      <CategoryGrid />
      <FeaturedCarousel />
      <TrendingSection />

      {/* Top Tutors Preview */}
      <section className="mb-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-indigo-950">📚 Top Tutors</h2>
          <Link href="/hub/tutors" className="text-sm text-indigo-500 font-medium hover:text-indigo-700 transition-colors flex items-center gap-1">
            View all tutors →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {featuredTutors.map(t => <BusinessCard key={t.id} business={t} />)}
        </div>
      </section>

      {/* Activity Feed */}
      <ActivityFeed />

      {/* CTA Banner */}
      <section className="mb-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-8 sm:p-12 overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-black/10 blur-2xl" />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Run a campus business?</h2>
            <p className="text-white/80 max-w-lg mx-auto mb-6 text-sm sm:text-base">
              Get your own professional profile, reach hundreds of students, and grow your business — completely free.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/hub/list-business"
                className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 transition-colors shadow-md"
              >
                🚀 List Your Business — Free
              </Link>
              <Link href="/checkup"
                className="px-6 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30"
              >
                Take the Business Checkup
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
