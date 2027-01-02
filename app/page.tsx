'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { JsonLd } from './page-jsonld'

export default function HomePage() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState<boolean | null>(null)

  useEffect(() => {
    const check = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      setUser(!!user)
    }
    check()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <JsonLd />
      <header role="banner" className="border-b bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-sm.png"
              alt="Party of Parents logo"
              width={44}
              height={44}
              priority
              className="h-10 sm:h-11 w-auto"
            />
          </div>

          {user ? (
            <>
              <nav aria-label="Main" className="hidden md:flex gap-5 text-sm font-medium items-center">
                <a href="/feed" className="text-blue-900">Home</a>
                <a href="/groups" className="text-gray-700 hover:text-blue-900">Groups</a>
                <a href="/civic" className="text-gray-700 hover:text-blue-900">Civic Intelligence</a>
                <a href="/events" className="text-gray-700 hover:text-blue-900">Events</a>
                <a href="/profile" className="text-gray-700 hover:text-blue-900">My Page</a>
              </nav>

              <button
                onClick={() => setOpen(!open)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Menu"
                aria-expanded={open}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {open ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </>
          ) : (
            <a href="/login" className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
              Join / Sign In
            </a>
          )}
        </div>

        {user && (
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <nav aria-label="Mobile" className="border-t bg-white px-4 py-3 space-y-1">
              <a href="/feed" className="block py-2.5 text-blue-900 font-medium">Home</a>
              <a href="/groups" className="block py-2.5 text-gray-700">Groups</a>
              <a href="/civic" className="block py-2.5 text-gray-700">Civic Intelligence</a>
              <a href="/events" className="block py-2.5 text-gray-700">Events</a>
              <a href="/profile" className="block py-2.5 text-gray-700">My Page</a>
            </nav>
          </div>
        )}
      </header>

      <section className="bg-gradient-to-b from-blue-50 to-white border-b" aria-labelledby="hero-heading">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
          <div className="flex-1 text-center md:text-left">
            <Image
              src="/logo.png"
              alt="Party of Parents shield logo with stars"
              width={200}
              height={96}
              priority
              className="h-20 sm:h-24 w-auto mb-4 sm:mb-6 mx-auto md:mx-0"
            />
            <h1 id="hero-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-900 mb-3 sm:mb-4">
              Supporting Florida Families.<br />Stronger Communities.
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-5 sm:mb-6 max-w-xl mx-auto md:mx-0">
              Connect with Florida parents, track school board decisions, and advocate for the next generation.
            </p>
            <a href="/login" className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
              Join Party of Parents
            </a>
          </div>
          {/* CLS: reserved aspect ratio so layout doesn't shift while image loads */}
          <div className="flex-shrink-0 w-full max-w-md aspect-[3/2] relative">
            <Image
              src="/hero.jpg"
              alt="Florida families standing together at the U.S. Capitol advocating for parental rights and education"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 448px"
              quality={75}
              className="object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      <main id="main-content" role="main" className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <article className="p-5 sm:p-6 border rounded-xl">
            <h2 className="text-lg sm:text-xl font-semibold text-blue-900 mb-2">Florida Groups</h2>
            <p className="text-gray-600 text-sm sm:text-base">Join Miami-Dade, Broward, Orange, and Hillsborough parent communities.</p>
            {!user && <p className="text-xs text-red-600 mt-2">Join to access</p>}
          </article>
          <article className="p-5 sm:p-6 border rounded-xl">
            <h2 className="text-lg sm:text-xl font-semibold text-blue-900 mb-2">Civic Intelligence</h2>
            <p className="text-gray-600 text-sm sm:text-base">Track Florida candidates, Congress members, and campaign finance.</p>
            {!user && <p className="text-xs text-red-600 mt-2">Join to access</p>}
          </article>
          <article className="p-5 sm:p-6 border rounded-xl sm:col-span-2 lg:col-span-1">
            <h2 className="text-lg sm:text-xl font-semibold text-blue-900 mb-2">Florida Events</h2>
            <p className="text-gray-600 text-sm sm:text-base">School board meetings, workshops, and parent gatherings statewide.</p>
            {!user && <p className="text-xs text-red-600 mt-2">Join to access</p>}
          </article>
        </div>
      </main>

      <footer role="contentinfo" className="border-t mt-8 sm:mt-12">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:py-6 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Image
              src="/logo-sm.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-auto"
              aria-hidden="true"
            />
            <span>Party of Parents · Florida</span>
          </div>
          <span>v0.2.0</span>
        </div>
      </footer>
    </div>
  )
}
