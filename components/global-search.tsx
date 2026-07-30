'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { Search, ArrowRight, ExternalLink } from 'lucide-react'
import { searchIndex, SearchResult } from '@/lib/search-index'
import Link from 'next/link'

export function GlobalSearch() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Filter results based on query
  const results = useMemo(() => {
    if (!query.trim()) return []
    const lowerQuery = query.toLowerCase()
    return searchIndex.filter(item => 
      item.title.toLowerCase().includes(lowerQuery) || 
      item.description?.toLowerCase().includes(lowerQuery) ||
      item.type.toLowerCase().includes(lowerQuery)
    ).slice(0, 5) // Limit to top 5 results
  }, [query])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={containerRef}>
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="size-5 text-muted-foreground group-focus-within:text-foreground transition-colors" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search services, guides, FAQs..."
          className="w-full bg-card border-2 border-border rounded-full py-4 pl-12 pr-6 text-base outline-none transition-all focus:border-foreground focus:ring-4 focus:ring-foreground/5 shadow-sm"
        />
        {query && (
          <button 
            onClick={() => { setQuery(''); setIsOpen(false) }}
            className="absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            CLEAR
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {isOpen && query.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          {results.length > 0 ? (
            <ul className="divide-y divide-border">
              {results.map((result, i) => (
                <li key={i}>
                  <Link 
                    href={result.url}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-accent/10 text-accent uppercase tracking-wider">
                          {result.type}
                        </span>
                        <span className="font-semibold text-foreground group-hover:text-accent transition-colors">
                          {result.title}
                        </span>
                      </div>
                      {result.description && (
                        <p className="text-sm text-muted-foreground truncate pr-4">
                          {result.description}
                        </p>
                      )}
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center">
              <p className="text-muted-foreground font-medium">No results found for "{query}"</p>
              <p className="text-sm text-muted-foreground/70 mt-1">Try searching for "Website" or "Automation"</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
