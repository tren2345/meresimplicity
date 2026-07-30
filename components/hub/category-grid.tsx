'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { categories } from '@/lib/hub/data'

export function CategoryGrid() {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-indigo-950">Browse Categories</h2>
        <span className="text-sm text-indigo-500 font-medium">{categories.length} categories</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Link href={`/hub/${cat.id}`}>
              <div className={`group relative bg-gradient-to-br ${cat.color} rounded-2xl p-4 h-28 flex flex-col justify-between overflow-hidden cursor-pointer hover:scale-105 hover:shadow-xl transition-all duration-300`}>
                {/* Glow circle */}
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/10 group-hover:scale-150 transition-transform duration-500" />

                <span className="text-3xl">{cat.emoji}</span>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">{cat.label}</p>
                  <p className="text-white/70 text-xs mt-0.5">{cat.count} listings</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
