'use client'

import { useState } from 'react'

const events = [
  { date: 'JAN 14', title: 'Miami-Dade School Board Meeting', loc: 'Miami-Dade County · 6:00 PM' },
  { date: 'JAN 16', title: 'Broward Parent Advocacy Night', loc: 'Fort Lauderdale · 7:00 PM' },
  { date: 'JAN 21', title: 'Orange County Education Forum', loc: 'Orlando · 6:30 PM' },
  { date: 'JAN 28', title: 'Hillsborough Family Workshop', loc: 'Tampa · Online · 7:00 PM' },
  { date: 'FEB 04', title: 'Florida Parent Leadership Summit', loc: 'Tallahassee · 9:00 AM' },
]

export default function EventsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [rsvp, setRsvp] = useState<Record<number, boolean>>({})

  return (
    <div className="min-h-screen bg-gray-50">
      <header role="banner" className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo-sm.png" loading="lazy" alt="Party of Parents logo" className="h-8" />
            <span className="font-bold text-blue-900 hidden sm:inline">Party of Parents</span>
          </div>
          <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm">
            <a href="/feed" className="text-gray-600 hover:text-blue-900">Home</a>
            <a href="/network" className="text-gray-600 hover:text-blue-900">Network</a>
            <a href="/groups" className="text-gray-600 hover:text-blue-900">Groups</a>
            <a href="/events" className="text-red-600 font-medium border-b-2 border-red-600 pb-1">Events</a>
            <a href="/profile" className="text-gray-600 hover:text-blue-900">My Page</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu" aria-expanded={menuOpen}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-gray-700">Home</a>
            <a href="/network" className="block py-2 text-gray-700">Network</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/events" className="block py-2 text-red-600 font-medium">Events</a>
            <a href="/profile" className="block py-2 text-gray-700">My Page</a>
          </nav>
        )}
      </header>

      <main id="main-content" role="main" className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Florida Events</h1>
        <p className="text-sm text-gray-600 mb-6">School board meetings, workshops, and parent gatherings across the state.</p>
        <div className="space-y-3">
          {events.map((e, i) => (
            <div key={i} className="bg-white rounded-xl border p-4 flex items-center gap-4">
              <div className="w-16 text-center text-sm font-semibold text-red-600 bg-red-50 rounded py-2">{e.date}</div>
              <div className="flex-1">
                <p className="font-medium">{e.title}</p>
                <p className="text-sm text-gray-500">{e.loc}</p>
              </div>
              <button
                onClick={() => setRsvp((p) => ({ ...p, [i]: !p[i] }))}
                className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  rsvp[i]
                    ? 'bg-green-100 text-green-700'
                    : 'border border-red-300 text-red-600 hover:bg-red-50'
                }`}
              >
                {rsvp[i] ? 'Going' : 'RSVP'}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
