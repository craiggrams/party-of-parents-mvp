'use client'

import { useState, useEffect } from 'react'

type Candidate = {
  id: string
  name: string
  office: string
  party: string
  state: string
  district?: string
  status?: string
  source: string
  sourceUrl: string
}

type Member = {
  id: string
  name: string
  party: string
  state: string
  district?: string
  chamber: string
  source: string
  sourceUrl: string
}

export default function CivicPage() {
  const [tab, setTab] = useState<'candidates' | 'members'>('candidates')
  const [query, setQuery] = useState('')
  const [state, setState] = useState('FL')
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const searchCandidates = async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams()
      if (query) params.set('q', query)
      if (state) params.set('state', state)
      const res = await fetch(`/api/civic/candidates?${params}`)
      const data = await res.json()
      if (data.error) setError('Unable to load candidates. Please try again.')
      else setCandidates(data.candidates || [])
    } catch {
      setError('Search failed. Check your connection and try again.')
    }
    setLoading(false)
  }

  const loadMembers = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/civic/members')
      const data = await res.json()
      if (data.error && data.error !== 'CONGRESS_API_KEY not configured') {
        setError('Unable to load Congress members. Please try again.')
      }
      const flMembers = (data.members || []).filter((m: Member) => m.state === 'FL')
      setMembers(flMembers.length ? flMembers : data.members || [])
    } catch {
      setError('Failed to load members. Please try again.')
    }
    setLoading(false)
  }

  useEffect(() => {
    if (tab === 'members') loadMembers()
    else searchCandidates()
  }, [tab])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-sm.png" alt="Party of Parents" className="h-8" />
            <span className="font-semibold text-blue-900">Civic Intelligence</span>
          </div>
          <a href="/feed" className="text-sm text-gray-600 hover:text-blue-900">Home</a>
        </div>
      </header>

      <main id="main-content" role="main" className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Florida Government Accountability</h1>
          <p className="text-gray-600 max-w-2xl">
            Live data from the Federal Election Commission and Congress.gov.
            All records are publicly verifiable and non-partisan.
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab('candidates')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === 'candidates' ? 'bg-blue-900 text-white' : 'bg-white border hover:bg-gray-50'
            }`}
          >
            Florida Candidates (FEC)
          </button>
          <button
            onClick={() => setTab('members')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === 'members' ? 'bg-blue-900 text-white' : 'bg-white border hover:bg-gray-50'
            }`}
          >
            Florida Congress
          </button>
        </div>

        {tab === 'candidates' && (
          <div className="bg-white rounded-xl border p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="search"
                placeholder="Search Florida candidates..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && searchCandidates()}
                className="flex-1 border rounded-lg px-4 py-2 text-sm"
                aria-label="Search candidates"
              />
              <input
                type="text"
                placeholder="State"
                value={state}
                onChange={(e) => setState(e.target.value.toUpperCase())}
                className="w-24 border rounded-lg px-3 py-2 text-sm"
                aria-label="State code"
              />
              <button
                onClick={searchCandidates}
                disabled={loading}
                className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50 transition-colors"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4 text-sm text-amber-800" role="alert">
            {error}
          </div>
        )}

        {loading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border rounded-xl p-4 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        <div className="grid gap-3">
          {!loading && tab === 'candidates' && candidates.map((c) => (
            <a
              key={c.id}
              href={c.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border rounded-xl p-4 hover:shadow-md hover:border-blue-200 transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-blue-900">{c.name}</div>
                  <div className="text-sm text-gray-600">{c.office}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {c.party} · {c.state}{c.district ? `-${c.district}` : ''}
                  </div>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">Source: {c.source}</span>
              </div>
            </a>
          ))}

          {!loading && tab === 'members' && members.map((m) => (
            <a
              key={m.id}
              href={m.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border rounded-xl p-4 hover:shadow-md hover:border-blue-200 transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-blue-900">{m.name}</div>
                  <div className="text-sm text-gray-600">{m.chamber}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {m.party} · {m.state}{m.district ? `-${m.district}` : ''}
                  </div>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">Source: {m.source}</span>
              </div>
            </a>
          ))}

          {!loading && tab === 'candidates' && candidates.length === 0 && !error && (
            <div className="text-center py-12 text-gray-500">No Florida candidates found. Try a different search.</div>
          )}
          {!loading && tab === 'members' && members.length === 0 && !error && (
            <div className="text-center py-12 text-gray-500">No Florida members loaded.</div>
          )}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-xl text-sm text-gray-700">
          <strong>Live sources:</strong> FEC candidate data (api.open.fec.gov), Congress.gov member directory.
          Data is fetched directly from official government APIs and cached for 1 hour.
          All records cite verifiable public sources.
        </div>
      </main>
    </div>
  )
}
