export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <picture>
              <source srcSet="/logo-shield.webp" type="image/webp" />
              <img src="/logo-shield.png" alt="Party of Parents" className="h-12" />
            </picture>
            <span className="font-bold text-xl text-blue-900">Party of Parents</span>
          </div>
          <nav className="flex gap-6 text-sm font-medium items-center">
            <a href="/">Home</a>
            <a href="/groups">Groups</a>
            <a href="/civic">Civic Intelligence</a>
            <a href="/events">Events</a>
            <a href="/login" className="bg-red-600 text-white px-4 py-2 rounded-lg">Sign In</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Empowered Parents. Stronger Communities.
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Connect, learn, and advocate for the next generation.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <a href="/groups" className="p-6 border rounded-xl hover:shadow-md">
            <h2 className="text-xl font-semibold mb-2">Groups</h2>
            <p>Join local and topic-based parent communities.</p>
          </a>
          <a href="/civic" className="p-6 border rounded-xl hover:shadow-md">
            <h2 className="text-xl font-semibold mb-2">Civic Intelligence</h2>
            <p>Understand candidates and campaign finance.</p>
          </a>
          <a href="/events" className="p-6 border rounded-xl hover:shadow-md">
            <h2 className="text-xl font-semibold mb-2">Events</h2>
            <p>School board meetings, workshops, and more.</p>
          </a>
        </div>
      </main>
    </div>
  )
}
