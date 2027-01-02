'use client'

import { useState, useEffect, useRef, useCallback, memo } from 'react'

const allPosts = [
  { id: 1, name: 'Amanda Rodriguez', role: 'Parent · Miami, FL', time: '2h', content: 'Spoke at the Miami-Dade School Board meeting about classroom technology and mental health resources. Our kids deserve schools equipped to help them thrive.', tags: ['#ParentAdvocacy', '#SchoolBoard'], likes: 184, comments: 32 },
  { id: 2, name: 'Carlos Mendez', role: 'Educator · Orlando, FL', time: '5h', content: 'Great turnout at the Orange County PTA meeting! Parents and educators collaborating on reading support and after-school programs.', tags: ['#PTA', '#Literacy'], likes: 112, comments: 21 },
  { id: 3, name: 'Lisa Chen', role: 'Parent · Fort Lauderdale, FL', time: '8h', content: 'Sharing a resource for parents navigating IEP meetings in Broward County. Preparation makes all the difference.', tags: ['#IEP', '#SpecialEducation'], likes: 76, comments: 15 },
  { id: 4, name: 'James Wilson', role: 'School Board Member · Tampa, FL', time: '12h', content: 'Reminder: Hillsborough public comment session is Thursday. Your voices shape the decisions we make for our students.', tags: ['#SchoolBoard', '#CivicEngagement'], likes: 221, comments: 41 },
  { id: 5, name: 'Priya Patel', role: 'Parent · Jacksonville, FL', time: '1d', content: 'Organized a neighborhood book drive for our local elementary school. Collected over 300 books! Thank you to everyone who donated.', tags: ['#Community', '#Literacy'], likes: 167, comments: 28 },
  { id: 6, name: 'David Park', role: 'Educator · Tallahassee, FL', time: '1d', content: 'Looking for parent volunteers for our science fair. A great way to see what Florida students are passionate about.', tags: ['#STEM', '#Volunteers'], likes: 58, comments: 11 },
]

const PAGE_SIZE = 2

const connections = [
  { name: 'Jessica Lee', detail: 'Parent · Miami, FL' },
  { name: 'David Anderson', detail: 'Parent · Orlando, FL' },
  { name: 'Maria Santos', detail: 'Educator · Tampa, FL' },
]

const events = [
  { date: 'JAN 14', title: 'Miami-Dade School Board', loc: 'Miami · 6:00 PM' },
  { date: 'JAN 16', title: 'Broward Parent Night', loc: 'Fort Lauderdale · 7:00 PM' },
  { date: 'JAN 21', title: 'Orange County Forum', loc: 'Orlando · 6:30 PM' },
]

type Post = typeof allPosts[number]

const PostCard = memo(function PostCard({ post }: { post: Post }) {
  return (
    <article className="bg-white rounded-xl border p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-700 font-semibold text-sm">
          {post.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">{post.name}</p>
          <p className="text-xs text-gray-500">{post.role} · {post.time}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-800 leading-relaxed">{post.content}</p>
      <p className="mt-2 text-sm text-blue-600">{post.tags.join(' ')}</p>
      <div className="mt-3 pt-3 border-t flex items-center gap-4 text-xs text-gray-500">
        <span>{post.likes} likes</span>
        <span>{post.comments} comments</span>
      </div>
    </article>
  )
})

export default function FeedPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const loadingRef = useRef(false)

  const totalPages = Math.ceil(allPosts.length / PAGE_SIZE)
  const visiblePosts = allPosts.slice(0, page * PAGE_SIZE)
  const hasMore = page < totalPages

  const loadMore = useCallback(() => {
    if (loadingRef.current || page >= totalPages) return
    loadingRef.current = true
    setLoading(true)
    requestAnimationFrame(() => {
      setTimeout(() => {
        setPage((p) => Math.min(p + 1, totalPages))
        setLoading(false)
        loadingRef.current = false
      }, 300)
    })
  }, [page, totalPages])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore()
      },
      { rootMargin: '300px', threshold: 0 }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadMore])

  return (
    <div className="min-h-screen bg-gray-50">
      <header role="banner" className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo-sm.png" loading="lazy" alt="Party of Parents logo" className="h-8" />
            <span className="font-bold text-blue-900 hidden sm:inline">Party of Parents</span>
          </div>
          <div className="hidden md:block flex-1 max-w-md">
            <input type="search" placeholder="Search Florida parents, groups, posts..." className="w-full bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" aria-label="Search" />
          </div>
          <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm">
            <a href="/feed" className="text-red-600 font-medium border-b-2 border-red-600 pb-1">Home</a>
            <a href="/network" className="text-gray-600 hover:text-blue-900">Network</a>
            <a href="/groups" className="text-gray-600 hover:text-blue-900">Groups</a>
            <a href="/events" className="text-gray-600 hover:text-blue-900">Events</a>
            <a href="/profile" className="text-gray-600 hover:text-blue-900">My Page</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu" aria-expanded={menuOpen}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-red-600 font-medium">Home</a>
            <a href="/network" className="block py-2 text-gray-700">Network</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/profile" className="block py-2 text-gray-700">My Page</a>
          </nav>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="hidden lg:block lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border p-4">
            <nav className="space-y-1 text-sm">
              <a href="/network" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50">My Network</a>
              <a href="/groups" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50">Groups</a>
              <a href="/events" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50">Events</a>
              <a href="/resources" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50">Resources</a>
            </nav>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-sm">
            <p className="font-semibold text-blue-900 mb-1">Stronger together. Better for Florida kids.</p>
            <p className="text-gray-600 text-xs">Connecting Florida parents and educators to advocate, engage, and build brighter futures.</p>
          </div>
        </aside>

        <main id="main-content" role="main" className="lg:col-span-6 space-y-4">
          {showWelcome && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-blue-900">Welcome to Party of Parents</p>
                <p className="text-sm text-gray-700 mt-1">Connect with Florida families, join local groups, and stay informed on school board decisions.</p>
              </div>
              <button onClick={() => setShowWelcome(false)} className="text-gray-400 hover:text-gray-600" aria-label="Dismiss welcome">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          )}

          <div className="bg-white rounded-xl border p-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex-shrink-0" />
              <input placeholder="What's on your mind?" className="flex-1 bg-gray-50 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" aria-label="Share an update" />
            </div>
            <div className="flex gap-4 mt-3 pt-3 border-t text-sm">
              <button className="flex-1 py-1.5 text-red-600 font-medium hover:bg-red-50 rounded transition-colors">Share an update</button>
              <button className="flex-1 py-1.5 text-blue-600 font-medium hover:bg-blue-50 rounded transition-colors">Ask the community</button>
              <button className="flex-1 py-1.5 text-red-600 font-medium hover:bg-red-50 rounded transition-colors">Event / RSVP</button>
            </div>
          </div>

          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          <div ref={sentinelRef} className="py-4 text-center text-sm text-gray-400 h-12">
            {loading && <span>Loading more...</span>}
            {!hasMore && !loading && <span>You've reached the end</span>}
          </div>
        </main>

        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm">Suggested connections</h3>
              <a href="/network" className="text-xs text-red-600">View all</a>
            </div>
            <div className="space-y-3">
              {connections.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-sm font-medium text-gray-600">{c.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{c.name}</p>
                    <p className="text-xs text-gray-500 truncate">{c.detail}</p>
                  </div>
                  <button className="text-xs border border-red-300 text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors">Connect</button>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm">Upcoming Florida events</h3>
              <a href="/events" className="text-xs text-red-600">View all</a>
            </div>
            <div className="space-y-3">
              {events.map((e, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-12 text-center text-xs font-semibold text-red-600 bg-red-50 rounded py-1">{e.date}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{e.title}</p>
                    <p className="text-xs text-gray-500 truncate">{e.loc}</p>
                  </div>
                  <button className="text-xs border border-red-300 text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors">RSVP</button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
