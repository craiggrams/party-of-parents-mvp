export const revalidate = 30

'use client'

import { useState, useEffect, useRef, useCallback, memo } from 'react'

const allPosts = [
  { id: 1, name: 'Sarah Mitchell', role: 'Parent · Portland, OR', time: '2h', content: 'Just spoke at our local school board meeting about updating classroom technology and supporting mental health resources. Our kids deserve schools that are equipped to help them thrive.', tags: ['#ParentAdvocacy', '#SchoolBoard'], likes: 124, comments: 23 },
  { id: 2, name: 'Michael Torres', role: 'Educator · Austin, TX', time: '5h', content: 'Great turnout at last night’s PTA meeting! So inspiring to see parents and educators collaborating on reading support and after-school programs.', tags: ['#PTA', '#Literacy'], likes: 89, comments: 17 },
  { id: 3, name: 'Lisa Chen', role: 'Parent · San Diego, CA', time: '8h', content: 'Sharing a great resource for parents navigating IEP meetings. Preparation makes all the difference. Happy to share my checklist.', tags: ['#IEP', '#SpecialEducation'], likes: 56, comments: 12 },
  { id: 4, name: 'James Wilson', role: 'School Board Member · Denver, CO', time: '12h', content: 'Reminder: our next public comment session is Thursday. Your voices shape the decisions we make for our students.', tags: ['#SchoolBoard', '#CivicEngagement'], likes: 201, comments: 34 },
  { id: 5, name: 'Amanda Rodriguez', role: 'Parent · Miami, FL', time: '1d', content: 'Organized a neighborhood book drive for our local elementary school. We collected over 300 books! Thank you to everyone who donated.', tags: ['#Community', '#Literacy'], likes: 167, comments: 28 },
  { id: 6, name: 'David Park', role: 'Educator · Seattle, WA', time: '1d', content: 'Looking for parent volunteers for our upcoming science fair. It’s a great way to see what our students are passionate about.', tags: ['#STEM', '#Volunteers'], likes: 43, comments: 9 },
]

const PAGE_SIZE = 2

const connections = [
  { name: 'Jessica Lee', detail: 'Parent · Seattle, WA' },
  { name: 'David Anderson', detail: 'Parent · Denver, CO' },
  { name: 'Priya Patel', detail: 'Educator · Chicago, IL' },
]

const events = [
  { date: 'MAY 20', title: 'School Board Meeting', loc: 'City Hall · 6:00 PM' },
  { date: 'MAY 22', title: 'Parent Advocacy Workshop', loc: 'Online · 7:00 PM' },
  { date: 'JUN 02', title: 'Family & Educator Picnic', loc: 'Riverside Park · 11:00 AM' },
]

type Post = typeof allPosts[number]

const PostCard = memo(function PostCard({ post }: { post: Post }) {
  return (
    <article className="bg-white rounded-xl border p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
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
            <input type="search" placeholder="Search for people, groups, posts..." className="w-full bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" />
          </div>
          <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm">
            <a href="/feed" className="text-red-600 font-medium border-b-2 border-red-600 pb-1">Home</a>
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
            <p className="font-semibold text-blue-900 mb-1">Stronger together. Better for our kids.</p>
            <p className="text-gray-600 text-xs">Connecting parents and educators to advocate, engage, and build brighter futures.</p>
          </div>
        </aside>

        <main id="main-content" role="main" className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-xl border p-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex-shrink-0" />
              <input placeholder="What's on your mind?" className="flex-1 bg-gray-50 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" />
            </div>
            <div className="flex gap-4 mt-3 pt-3 border-t text-sm">
              <button className="flex-1 py-1.5 text-red-600 font-medium hover:bg-red-50 rounded">Share an update</button>
              <button className="flex-1 py-1.5 text-blue-600 font-medium hover:bg-blue-50 rounded">Ask the community</button>
              <button className="flex-1 py-1.5 text-red-600 font-medium hover:bg-red-50 rounded">Event / RSVP</button>
            </div>
          </div>

          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          <div ref={sentinelRef} className="py-4 text-center text-sm text-gray-400 h-12">
            {loading && <span>Loading more...</span>}
            {!hasMore && !loading && <span>You’ve reached the end</span>}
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
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{c.name}</p>
                    <p className="text-xs text-gray-500 truncate">{c.detail}</p>
                  </div>
                  <button className="text-xs border border-red-300 text-red-600 px-2 py-1 rounded hover:bg-red-50">Connect</button>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm">Upcoming local events</h3>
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
                  <button className="text-xs border border-red-300 text-red-600 px-2 py-1 rounded hover:bg-red-50">RSVP</button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
