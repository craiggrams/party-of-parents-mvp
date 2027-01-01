'use client'

import { useState } from 'react'

const resources = [
  { title: 'School Board Meeting Guide', desc: 'How to prepare, speak, and follow up at local meetings.', tag: 'Advocacy' },
  { title: 'IEP Preparation Checklist', desc: 'Steps to get ready for Individualized Education Program meetings.', tag: 'Education' },
  { title: 'Understanding Campaign Finance', desc: 'A parent-friendly overview of FEC data and local contributions.', tag: 'Civic' },
  { title: 'PTA Volunteer Roles', desc: 'Common positions and how to get involved at your school.', tag: 'Community' },
  { title: 'Reading Support at Home', desc: 'Simple activities to help elementary students build literacy.', tag: 'Education' },
  { title: 'Local Election Calendar', desc: 'Key dates for school board and municipal elections.', tag: 'Civic' },
]

export default function ResourcesPage() {
  const [menuOpen, setMenuOpen] = useState(false)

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
            <a href="/network" className="block py-2 text-gray-700">Network</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/profile" className="block py-2 text-gray-700">My Page</a>
          </nav>
        )}
      </header>

      <main id="main-content" role="main" className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Resources</h1>
        <p className="text-gray-600 mb-6">Guides, toolkits, and information for parents and educators.</p>

        <div className="grid sm:grid-cols-2 gap-4">
          {resources.map((r) => (
            <div key={r.title} className="bg-white rounded-xl border p-4">
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{r.tag}</span>
              <h2 className="font-semibold mt-2">{r.title}</h2>
              <p className="text-sm text-gray-600 mt-1">{r.desc}</p>
              <button className="mt-3 text-sm text-blue-600 hover:underline">View resource</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
