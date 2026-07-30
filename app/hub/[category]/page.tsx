import { notFound } from 'next/navigation'
import { getBusinessesByCategory, categories } from '@/lib/hub/data'
import { BusinessCard } from '@/components/hub/business-card'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export async function generateStaticParams() {
  return categories.map(c => ({ category: c.id }))
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = categories.find(c => c.id === params.category)
  if (!cat) notFound()

  const businesses = getBusinessesByCategory(params.category)

  return (
    <div className="pt-8">
      <Link href="/hub" className="inline-flex items-center gap-1.5 text-sm text-indigo-500 hover:text-indigo-700 mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Hub
      </Link>

      {/* Header */}
      <div className={`relative rounded-3xl bg-gradient-to-br ${cat.color} p-8 sm:p-10 mb-10 overflow-hidden`}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 blur-2xl translate-x-1/4 -translate-y-1/4" />
        <div className="relative flex items-center gap-5">
          <span className="text-5xl">{cat.emoji}</span>
          <div>
            <h1 className="text-3xl font-bold text-white">{cat.label}</h1>
            <p className="text-white/80 mt-1">{cat.description}</p>
            <p className="text-white/60 text-sm mt-1">{cat.count} listings on campus</p>
          </div>
        </div>
      </div>

      {/* Results */}
      {businesses.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {businesses.map(b => <BusinessCard key={b.id} business={b} />)}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">{cat.emoji}</div>
          <h2 className="text-xl font-bold text-indigo-900 mb-2">No listings yet</h2>
          <p className="text-indigo-500 mb-6">Be the first to list your {cat.label} business!</p>
          <Link href="/hub/list-business"
            className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold text-sm hover:shadow-lg transition-all"
          >
            + List Your Business
          </Link>
        </div>
      )}
    </div>
  )
}
