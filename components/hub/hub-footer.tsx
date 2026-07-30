import Link from 'next/link'

export function HubFooter() {
  return (
    <footer className="bg-indigo-950 text-indigo-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-sm font-bold">H</div>
              <span className="font-bold text-white text-base">Campus Hub</span>
            </div>
            <p className="text-sm leading-relaxed text-indigo-400">
              The student business directory. Discover, support, and grow campus entrepreneurship.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Discover</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/hub', label: 'Home' },
                { href: '/hub/tutors', label: 'Tutors' },
                { href: '/hub/deals', label: 'Student Deals' },
                { href: '/hub/events', label: 'Events' },
                { href: '/hub/leaderboard', label: 'Leaderboard' },
              ].map(l => (
                <li key={l.href}><Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Categories</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/hub/food', label: '🍔 Food & Snacks' },
                { href: '/hub/tutors', label: '📚 Tutors' },
                { href: '/hub/design', label: '🎨 Design & Creative' },
                { href: '/hub/beauty', label: '💇 Beauty' },
                { href: '/hub/tech', label: '💻 Tech Services' },
              ].map(l => (
                <li key={l.href}><Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">For Entrepreneurs</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/hub/list-business', label: 'List Your Business' },
                { href: '/hub/resources', label: 'Free Resources' },
                { href: '/checkup', label: 'Business Checkup' },
                { href: '/', label: 'Mere Simplicity Home' },
              ].map(l => (
                <li key={l.href}><Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-indigo-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-indigo-500">
          <p>© {new Date().getFullYear()} Campus Business Hub by Mere Simplicity. All rights reserved.</p>
          <p>Made with ❤️ for student entrepreneurs</p>
        </div>
      </div>
    </footer>
  )
}
