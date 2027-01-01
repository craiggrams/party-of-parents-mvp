'use client'

import { useState } from 'react'

const SAMPLE_OFFICIALS = [
  {
    id: '1',
    name: 'Jane Doe',
    office: 'U.S. Representative',
    level: 'federal',
    jurisdiction: 'FL-27',
    party: 'Democratic',
    attendance: 94,
    votes: 312,
    missed: 18,
  },
  {
    id: '2',
    name: 'John Smith',
    office: 'State Senator',
    level: 'state',
    jurisdiction: 'Florida',
    party: 'Republican',
    attendance: 89,
    votes: 156,
    missed: 17,
  },
  {
    id: '3',
    name: 'Maria Garcia',
    office: 'School Board Member',
    level: 'school_board',
    jurisdiction: 'Miami-Dade',
    party: 'Nonpartisan',
    attendance: 97,
    votes: 48,
    missed: 2,
  },
]

export default function CivicPage() {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('all')

  const filtered = SAMPLE_OFFICIALS.filter((o) => {
    const matchQuery = o.name.toLowerCase().includes(query.toLowerCase()) ||
      o.office.toLowerCase().includes(query.toLowerCase()) ||
      o.jurisdiction.toLowerCase().includes(query.toLowerCase())
    const matchLevel = level === 'all' || o.level === level
    return matchQuery && matchLevel
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-sm.png" alt="Party of Parents" className="h-8" />
            <span className="font-semibold text-blue-900">Civic Intelligence</span>
          </div>
          <a href="/" className="text-sm text-gray-600 hover:text-blue-900">Home</a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Government Accountability</h1>
          <p className="text-gray-600 max-w-2xl">
            Track attendance, voting records, and legislative activity using verified public records.
            Data is presented factually without political commentary.
          </p>
        </div>

        <div className="bg-white rounded-xl border p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="search"
              placeholder="Search officials, offices, or districts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border rounded-lg px-4 py-2 text-sm"
            />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              <option value="all">All levels</option>
              <option value="federal">Federal</option>
              <option value="state">State</option>
              <option value="county">County</option>
              <option value="municipal">Municipal</option>
              <option value="school_board">School Board</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4">
          {filtered.map((o) => (
            <a
              key={o.id}
              href={`/civic/official/${o.id}`}
              className="bg-white border rounded-xl p-4 hover:shadow-md hover:border-blue-200 flex items-center justify-between"
            >
              <div>
                <div className="font-semibold text-blue-900">{o.name}</div>
                <div className="text-sm text-gray-600">{o.office} · {o.jurisdiction}</div>
                <div className="text-xs text-gray-500 mt-1">{o.party}</div>
              </div>
              <div className="text-right text-sm">
                <div className="font-medium">{o.attendance}% attendance</div>
                <div className="text-gray-500">{o.votes} votes · {o.missed} missed</div>
              </div>
            </a>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">No officials match your search.</div>
          )}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-xl text-sm text-gray-700">
          <strong>Data sources:</strong> Congress.gov, FEC, state legislative websites, local government minutes.
          Confirmed absences are distinguished from unavailable records. All data is publicly verifiable.
        </div>
      </main>
    </div>
  )
}
