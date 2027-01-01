'use client'

import { useState } from 'react'

export default function NetworkPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <picture>
              <source srcSet="/logo-shield.webp" type="image/webp" />
              <img src="/logo-shield.png" alt="" className="h-8" />
            </picture>
            <span className="font-bold text-blue-900 hidden sm:inline">Party of Parents</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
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
          <nav className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-gray-700">Home</a>
            <a href="/network" className="block py-2 text-red-600 font-medium">Network</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/profile" className="block py-2 text-gray-700">My Page</a>
          </nav>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Network</h1>
        <p className="text-gray-600 mb-6">Find and connect with other parents and educators.</p>
        <p className="text-sm text-gray-400">Coming soon</p>
      </main>
    </div>
  )
}
