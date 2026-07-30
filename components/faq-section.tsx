'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Minus, ThumbsUp, ThumbsDown, MessageCircle, Calendar } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { MagneticButton } from '@/components/magnetic-button'
import { cn } from '@/lib/utils'
import { faqs, FaqCategory } from './faq-data'

const CATEGORIES: FaqCategory[] = ['All', 'Checkup', 'Websites', 'Branding', 'Marketing', 'Automation', 'Pricing', 'Support', 'General']

export function FaqSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All')
  const [openId, setOpenId] = useState<string | null>(faqs[0].id)
  const [feedbackState, setFeedbackState] = useState<Record<string, 'up' | 'down'>>({})

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch = faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory])

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const handleFeedback = (id: string, type: 'up' | 'down') => {
    setFeedbackState(prev => ({ ...prev, [id]: type }))
  }

  const getRelatedFaqs = (relatedIds?: string[]) => {
    if (!relatedIds) return []
    return faqs.filter(f => relatedIds.includes(f.id))
  }

  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-32 bg-secondary/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <Reveal>
            <p className="text-eyebrow">FAQ</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Everything you need to <span className="font-serif font-normal italic text-accent">know</span>.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-6 max-w-xl mx-auto text-lg leading-relaxed text-muted-foreground text-pretty">
              Find quick answers to your questions about our Smart Business Checkup, services, pricing, and processes.
            </p>
          </Reveal>
        </div>

        {/* Search & Filters */}
        <Reveal delay={220}>
          <div className="space-y-8 mb-12">
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <Search className="size-5 text-muted-foreground group-focus-within:text-foreground transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-background border border-border/80 rounded-full pl-14 pr-6 py-4 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all duration-300 placeholder:text-muted-foreground"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat)
                    setSearchQuery('')
                  }}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300",
                    activeCategory === cat 
                      ? "bg-foreground text-background shadow-md scale-105" 
                      : "bg-background border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* FAQ Accordion */}
        <div className="min-h-[400px]">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-20 animate-fade">
              <Search className="size-8 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground">No questions found</h3>
              <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or browsing all categories.</p>
            </div>
          ) : (
            <div className="divide-y divide-border/60 border-y border-border/60">
              {filteredFaqs.map((faq, i) => {
                const isOpen = openId === faq.id
                const related = getRelatedFaqs(faq.relatedIds)

                return (
                  <Reveal key={faq.id} delay={i * 50}>
                    <div>
                      <h3>
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? null : faq.id)}
                          aria-expanded={isOpen}
                          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                        >
                          <span
                            className={cn(
                              'text-base font-medium transition-colors sm:text-lg',
                              isOpen ? 'text-accent' : 'text-foreground group-hover:text-accent',
                            )}
                          >
                            {faq.question}
                          </span>
                          <span
                            className={cn(
                              'grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-500',
                              isOpen
                                ? 'border-accent bg-accent text-accent-foreground rotate-180'
                                : 'border-border text-muted-foreground group-hover:border-accent/40 group-hover:text-accent',
                            )}
                          >
                            {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                          </span>
                        </button>
                      </h3>
                      
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="pb-8 pt-2">
                              {/* Answer */}
                              <p className="text-base leading-relaxed text-muted-foreground text-pretty max-w-2xl">
                                {faq.answer}
                              </p>
                              
                              {/* Helpful Feedback */}
                              <div className="mt-6 flex items-center gap-4 border-t border-border/50 pt-4">
                                <span className="text-xs text-muted-foreground">Was this helpful?</span>
                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => handleFeedback(faq.id, 'up')}
                                    className={cn(
                                      "p-1.5 rounded-md transition-colors",
                                      feedbackState[faq.id] === 'up' ? "bg-green-500/10 text-green-600" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                    )}
                                  >
                                    <ThumbsUp className="size-4" />
                                  </button>
                                  <button 
                                    onClick={() => handleFeedback(faq.id, 'down')}
                                    className={cn(
                                      "p-1.5 rounded-md transition-colors",
                                      feedbackState[faq.id] === 'down' ? "bg-red-500/10 text-red-600" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                    )}
                                  >
                                    <ThumbsDown className="size-4" />
                                  </button>
                                </div>
                              </div>

                              {/* Related Questions */}
                              {related.length > 0 && (
                                <div className="mt-4 bg-secondary/50 rounded-xl p-4">
                                  <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">Related Questions</h4>
                                  <ul className="space-y-2">
                                    {related.map(r => (
                                      <li key={r.id}>
                                        <button 
                                          onClick={() => {
                                            setActiveCategory('All');
                                            setSearchQuery('');
                                            setOpenId(r.id);
                                            // Optional: Scroll to the button if needed, but opening it is usually enough
                                          }}
                                          className="text-sm text-foreground hover:text-accent transition-colors flex items-center gap-2 text-left"
                                        >
                                          <div className="size-1 rounded-full bg-accent/50" />
                                          {r.question}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <Reveal delay={200}>
          <div className="mt-20 rounded-[2rem] border border-border bg-card p-10 text-center relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-32 bg-accent/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 p-32 bg-foreground/5 rounded-full blur-3xl -z-10" />
            
            <h3 className="font-serif text-2xl font-semibold tracking-tight mb-3">
              Still have a question?
            </h3>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Can't find the answer you're looking for? Please chat to our friendly team or book a free consultation to discuss your specific needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <MagneticButton href="mailto:bonnysithole76@gmail.com" size="lg" className="bg-foreground text-background">
                <MessageCircle className="size-4" />
                Contact Us
              </MagneticButton>
              <MagneticButton href="https://cal.com/bonny-cfb1wp" size="lg" variant="outline" className="bg-card">
                <Calendar className="size-4" />
                Book Consultation
              </MagneticButton>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

