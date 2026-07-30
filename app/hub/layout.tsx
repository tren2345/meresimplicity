import type { Metadata } from 'next'
import { HubNav } from '@/components/hub/hub-nav'
import { HubFooter } from '@/components/hub/hub-footer'

export const metadata: Metadata = {
  title: 'Campus Business Hub | Mere Simplicity',
  description: 'Discover student-owned businesses, tutors, freelancers, and campus services — all in one place.',
}

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f0f0ff 0%, #faf9ff 60%, #fff7ed 100%)' }}>
      <HubNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {children}
      </main>
      <HubFooter />
    </div>
  )
}
