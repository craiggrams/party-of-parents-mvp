import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function ProfilePage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    redirect('/login')
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <picture>
              <source srcSet="/logo-shield.webp" type="image/webp" />
              <img src="/logo-shield.png" alt="Party of Parents" className="h-9 sm:h-10" />
            </picture>
            <span className="font-bold text-blue-900 text-sm sm:text-base">My Profile</span>
          </div>
          <form action="/auth/signout" method="post">
            <button className="text-sm text-red-600 py-2 px-3">Sign out</button>
          </form>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
        <div className="bg-white rounded-xl border p-5 sm:p-8">
          <h1 className="text-xl sm:text-2xl font-bold mb-2">{profile?.full_name || 'Your Name'}</h1>
          <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">{profile?.headline || 'Add a headline'}</p>
          <p className="text-sm text-gray-500">{profile?.location || 'Location not set'}</p>
          <div className="mt-5 sm:mt-6">
            <p className="text-sm"><strong>Email:</strong> {user.email}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
