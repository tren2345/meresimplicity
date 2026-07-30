import { events } from '@/lib/hub/data'

const typeColors: Record<string, string> = {
  market:      'bg-orange-100 text-orange-700 border-orange-200',
  workshop:    'bg-blue-100 text-blue-700 border-blue-200',
  tutor:       'bg-indigo-100 text-indigo-700 border-indigo-200',
  networking:  'bg-purple-100 text-purple-700 border-purple-200',
  competition: 'bg-amber-100 text-amber-700 border-amber-200',
}

const typeLabel: Record<string, string> = {
  market: 'Pop-Up Market', workshop: 'Workshop', tutor: 'Tutor Session',
  networking: 'Networking', competition: 'Competition'
}

export default function EventsPage() {
  return (
    <div className="pt-8">
      {/* Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 p-8 sm:p-10 mb-10 overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">📅 Campus Events</h1>
          <p className="text-white/90 max-w-lg">Markets, workshops, tutor sessions, and competitions — stay connected on campus.</p>
        </div>
      </div>

      <div className="space-y-4">
        {events.map(event => {
          const date = new Date(event.date)
          return (
            <div key={event.id} className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 hover:shadow-lg transition-shadow flex flex-col sm:flex-row gap-5">
              {/* Date Badge */}
              <div className="flex-shrink-0 w-16 text-center">
                <div className="bg-indigo-600 rounded-t-xl text-white text-xs font-bold py-1 uppercase tracking-wider">
                  {date.toLocaleString('default', { month: 'short' })}
                </div>
                <div className="bg-indigo-50 rounded-b-xl text-indigo-900 text-2xl font-black py-2 border border-t-0 border-indigo-100">
                  {date.getDate()}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${typeColors[event.type]}`}>
                    {event.emoji} {typeLabel[event.type]}
                  </span>
                </div>
                <h3 className="font-bold text-indigo-950 text-lg mb-1">{event.title}</h3>
                <p className="text-sm text-indigo-600 mb-3 line-clamp-2">{event.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-indigo-400">
                  <span>⏰ {event.time}</span>
                  <span>📍 {event.location}</span>
                  <span>👤 {event.organizer}</span>
                </div>
              </div>

              {/* RSVP */}
              {event.rsvpLink && (
                <div className="flex-shrink-0 flex items-start">
                  <a href={event.rsvpLink}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm hover:shadow-md transition-all whitespace-nowrap"
                  >
                    RSVP →
                  </a>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
