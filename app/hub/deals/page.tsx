import { deals } from '@/lib/hub/data'
import Link from 'next/link'

export default function DealsPage() {
  const hotDeals = deals.filter(d => d.isHot)
  const otherDeals = deals.filter(d => !d.isHot)

  return (
    <div className="pt-8">
      {/* Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 p-8 sm:p-10 mb-10 overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">🏷️ Student Deals</h1>
          <p className="text-white/90 max-w-lg">Exclusive promotions from campus businesses — only for students.</p>
        </div>
      </div>

      {/* Hot Deals */}
      {hotDeals.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-indigo-950 mb-4">🔥 Hot Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotDeals.map(deal => <DealCard key={deal.id} deal={deal} />)}
          </div>
        </section>
      )}

      {/* All Deals */}
      <section>
        <h2 className="text-xl font-bold text-indigo-950 mb-4">All Deals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherDeals.map(deal => <DealCard key={deal.id} deal={deal} />)}
        </div>
      </section>
    </div>
  )
}

function DealCard({ deal }: { deal: typeof deals[0] }) {
  return (
    <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
      <div className={`h-16 bg-gradient-to-br ${deal.coverColor} flex items-center justify-between px-4`}>
        <span className="text-3xl">{deal.businessLogo}</span>
        <span className="bg-white/90 text-indigo-700 font-black text-sm px-3 py-1 rounded-full">
          {deal.discount}
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs text-indigo-400 font-medium">{deal.businessName}</p>
        <h3 className="font-bold text-indigo-950 mt-0.5 mb-1">{deal.title}</h3>
        <p className="text-sm text-indigo-600 mb-3">{deal.description}</p>
        {deal.dealPrice && (
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-black text-indigo-700">{deal.dealPrice}</span>
            {deal.originalPrice && <span className="text-sm text-indigo-300 line-through">{deal.originalPrice}</span>}
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-400">⏰ {deal.expiresAt}</span>
          <a href={`https://wa.me/${deal.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
            className="text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 px-3 py-1.5 rounded-lg transition-colors"
          >
            Claim →
          </a>
        </div>
      </div>
    </div>
  )
}
