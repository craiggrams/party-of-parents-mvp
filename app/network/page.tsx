'use client'

import { useState, useMemo } from 'react'

const currentUser = {
  role: 'Parent',
  loc: 'Miami, FL',
  connections: ['Amanda Rodriguez', 'David Anderson'],
}

const people = [
  { name: 'Jessica Lee', role: 'Parent', loc: 'Seattle, WA', mutuals: ['Amanda R.'] },
  { name: 'David Anderson', role: 'Parent', loc: 'Denver, CO', mutuals: ['Chris P.', 'Amanda Rodriguez'] },
  { name: 'Priya Patel', role: 'Educator', loc: 'Chicago, IL', mutuals: ['Lauren T.'] },
  { name: 'Sarah Mitchell', role: 'Parent', loc: 'Portland, OR', mutuals: ['Mike T.'] },
  { name: 'James Wilson', role: 'School Board Member', loc: 'Denver, CO', mutuals: ['Lisa C.', 'David Anderson'] },
  { name: 'Amanda Rodriguez', role: 'Parent', loc: 'Miami, FL', mutuals: ['David P.'] },
]

function hybridScore(person: typeof people[number]) {
  let content = 0
  let collab = 0

  if (person.role === currentUser.role) content += 3
  if (person.loc === currentUser.loc) content += 5

  const sharedMutuals = person.mutuals.filter((m) =>
    currentUser.connections.some((c) => m.includes(c.split(' ')[0]) || c.includes(m.split(' ')[0]))
  )
  collab += sharedMutuals.length * 4

  return { total: content + collab, content, collab }
}

export default function NetworkPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [connected, setConnected] = useState<Record<string, boolean>>({})

  const ranked = useMemo(
    () =>
      people
        .map((p) => ({ ...p, score: hybridScore(p) }))
        .sort((a, b) => b.score.total - a.score.total),
    []
  )

  const toggle = (name: string) => setConnected((p) => ({ ...p, [name]: !p[name] }))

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
            <a href="/network" className="text-red-600 font-medium border-b-2 border-red-600 pb-1">Network</a>
            <a href="/groups" className="text-gray-600 hover:text-blue-900">Groups</a>
            <a href="/events" className="text-gray-600 hover:text-blue-900">Events</a>
            <a href="/profile" className="text-gray-600 hover:text-blue-900">My Page</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-gray-700">Home</a>
            <a href="/network" className="block py-2 text-red-600 font-medium">Network</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/profile" className="block py-2 text-gray-700">My Page</a>
          </nav>
        )}
      </header>

      <main id="main-content" role="main" className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Network</h1>
        <p className="text-gray-600 mb-6">Ranked by hybrid score (content + mutual connections).</p>

        <div className="grid sm:grid-cols-2 gap-4">
          {ranked.map((p) => (
            <div key={p.name} className="bg-white rounded-xl border p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-blue-700 font-semibold">{p.name[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{p.name}</p>
                <p className="text-sm text-gray-500 truncate">{p.role} · {p.loc}</p>
                <p className="text-xs text-gray-400">
                  Score {p.score.total} · content {p.score.content} · collab {p.score.collab}
                </p>
              </div>
              <button
                onClick={() => toggle(p.name)}
                className={`text-sm px-3 py-1.5 rounded-lg font-medium ${
                  connected[p.name]
                    ? 'bg-gray-100 text-gray-700'
                    : 'border border-red-300 text-red-600 hover:bg-red-50'
                }`}
              >
                {connected[p.name] ? 'Connected' : 'Connect'}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
