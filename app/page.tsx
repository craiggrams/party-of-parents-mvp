'use client'

import { useState } from 'react'

export default function HomePage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <picture>
              <source srcSet="/logo-shield.webp" type="image/webp" />
              <img src="/logo-shield.png" alt="Party of Parents" className="h-11" />
            </picture>
            <span className="font-bold text-xl text-blue-900 hidden sm:inline">Party of Parents</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-5 text-sm font-medium items-center">
            <a href="/" className="text-blue-900">Home</a>
            <a href="/groups" className="text-gray-700 hover:text-blue-900">Groups</a>
            <a href="/civic" className="text-gray-700 hover:text-blue-900">Civic Intelligence</a>
            <a href="/events" className="text-gray-700 hover:text-blue-900">Events</a>
            <a href="/login" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Sign In</a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="md:hidden border-t bg-white px-4 py-3 space-y-2">
            <a href="/" className="block py-2 text-blue-900 font-medium">Home</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/civic" className="block py-2 text-gray-700">Civic Intelligence</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/login" className="block mt-2 text-center bg-red-600 text-white py-2 rounded-lg">Sign In</a>
          </nav>
        )}
      </header>

      <section className="bg-gradient-to-b from-blue-50 to-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <picture>
              <source srcSet="/logo-banner.webp" type="image/webp" />
              <img src="/logo-banner.png" alt="Party of Parents" className="h-16 mb-6" />
            </picture>
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Empowered Parents.<br />Stronger Communities.
            </h1>
            <p className="text-lg text-gray-600 mb-6 max-w-xl">
              Connect, learn, and advocate for the next generation.
            </p>
            <a href="/login" className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700">
              Join Party of Parents
            </a>
          </div>
          <div className="flex-shrink-0">
            <picture>
              <source srcSet="/logo-shield.webp" type="image/webp" />
              <img src="/logo-shield.png" alt="" className="h-40 md:h-48" />
            </picture>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <a href="/groups" className="p-6 border rounded-xl hover:shadow-md hover:border-blue-200">
            <h2 className="text-xl font-semibold text-blue-900 mb-2">Groups</h2>
            <p className="text-gray-600">Join local and topic-based parent communities.</p>
          </a>
          <a href="/civic" className="p-6 border rounded-xl hover:shadow-md hover:border-blue-200">
            <h2 className="text-xl font-semibold text-blue-900 mb-2">Civic Intelligence</h2>
            <p className="text-gray-600">Understand candidates and campaign finance.</p>
          </a>
          <a href="/events" className="p-6 border rounded-xl hover:shadow-md hover:border-blue-200">
            <h2 className="text-xl font-semibold text-blue-900 mb-2">Events</h2>
            <p className="text-gray-600">School board meetings, workshops, and more.</p>
          </a>
        </div>
      </main>

      <footer className="border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <picture>
              <source srcSet="/logo-shield.webp" type="image/webp" />
              <img src="/logo-shield.png" alt="" className="h-6" />
            </picture>
            <span>Party of Parents</span>
          </div>
          <span>v0.1.1</span>
        </div>
      </footer>
    </div>
  )
}
