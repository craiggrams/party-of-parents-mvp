'use client'

import { useState } from 'react'

const groups = [
  { name: 'Miami-Dade Parent Advocates', tag: 'Miami-Dade', desc: 'Empowering parents to engage at the school board and county level.', members: '1,248', activity: '2h ago' },
  { name: 'Broward Family Coalition', tag: 'Broward', desc: 'Parents and educators working for stronger schools in Broward County.', members: '986', activity: '4h ago' },
  { name: 'Orange County Education Watch', tag: 'Orange', desc: 'Tracking school board decisions and student outcomes in Central Florida.', members: '1,542', activity: '1h ago' },
  { name: 'Hillsborough Parent Voices', tag: 'Hillsborough', desc: 'Connecting Tampa-area families to advocate for classroom resources.', members: '1,103', activity: '6h ago' },
  { name: 'Florida School Board Watch', tag: 'Statewide', desc: 'Monitoring school board actions, policies, and transparency across Florida.', members: '3,214', activity: '30m ago' },
  { name: 'Rising Citizens Florida', tag: 'Civic Education', desc: 'Preparing the next generation of informed, engaged Florida citizens.', members: '1,876', activity: '1d ago' },
]

export default function GroupsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [joined, setJoined] = useState<Record<string, boolean>>({})

  const toggleJoin = (name: string) => {
    setJoined((prev) => ({ ...prev, [name]: !prev[name] }))
  }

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
            <a href="/groups" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">Groups</a>
            <a href="/events" className="text-gray-600 hover:text-blue-900">Events</a>
            <a href="/profile" className="text-gray-600 hover:text-blue-900">My Page</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu" aria-expanded={menuOpen}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-gray-700">Home</a>
            <a href="/groups" className="block py-2 text-blue-600 font-medium">Groups</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/profile" className="block py-2 text-gray-700">My Page</a>
          </nav>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-xl border p-4">
            <nav className="space-y-1 text-sm">
              <a href="/feed" className="block px-3 py-2 rounded-lg hover:bg-gray-50">Dashboard</a>
              <a href="/groups" className="block px-3 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium">Groups</a>
              <a href="/groups?mine=1" className="block px-3 py-2 rounded-lg hover:bg-gray-50">My Groups</a>
              <a href="/events" className="block px-3 py-2 rounded-lg hover:bg-gray-50">Events</a>
              <a href="/resources" className="block px-3 py-2 rounded-lg hover:bg-gray-50">Resources</a>
              <a href="/profile" className="block px-3 py-2 rounded-lg hover:bg-gray-50">Settings</a>
            </nav>
          </div>
        </aside>

        <main id="main-content" role="main" className="lg:col-span-9">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Florida Groups</h1>
              <p className="text-sm text-gray-600 mt-1">Connect with parents and allies across Florida. Share ideas, stay informed, and take action together.</p>
            </div>
            <div className="flex gap-2">
              <a href="/groups/new" className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700">+ Create Group</a>
              <a href="/groups?mine=1" className="border px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">Manage My Groups</a>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <select className="border rounded-lg px-3 py-2 text-sm bg-white">
              <option>Location: All Florida</option>
              <option>Miami-Dade</option>
              <option>Broward</option>
              <option>Orange</option>
              <option>Hillsborough</option>
            </select>
            <select className="border rounded-lg px-3 py-2 text-sm bg-white">
              <option>Topic: All</option>
              <option>Education</option>
              <option>Civic Education</option>
              <option>Family Policy</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {groups.map((g) => (
              <div key={g.name} className="bg-white rounded-xl border p-4">
                <div className="flex gap-3">
                  <div className="w-14 h-14 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 text-lg font-bold">{g.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-semibold text-gray-900 truncate">{g.name}</h2>
                    <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{g.tag}</span>
                    <p className="text-sm text-gray-600 mt-2">{g.desc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t text-xs text-gray-500">
                  <span>{g.members} members</span>
                  <span>{g.activity}</span>
                  <button
                    onClick={() => toggleJoin(g.name)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      joined[g.name]
                        ? 'bg-gray-100 text-gray-700'
                        : 'border border-blue-300 text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    {joined[g.name] ? 'Joined' : 'Join'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">Showing {groups.length} of {groups.length} groups</p>
        </main>
      </div>
    </div>
  )
}
