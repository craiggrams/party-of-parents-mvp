'use client'

import { useState } from 'react'

const defaultProfile = {
  name: 'Jennifer Martinez',
  headline: 'Parent Advocate | School Board Volunteer | Civic Educator',
  location: 'Austin, Texas Area',
  connections: '500+',
  about: 'Parent advocate and civic educator passionate about ensuring every child has access to excellent, equitable public education and safe, supportive communities. I work alongside parents, educators, and local leaders to amplify family voices in policy and decision-making.',
  skills: ['Parent Advocacy', 'Civic Engagement', 'Community Leadership'],
  interests: ['Family & Education', 'Public Policy', 'Community Building', 'Youth Development'],
  experience: [
    { title: 'Parent Advocate', org: 'Party of Parents', years: '2021 – Present · 3 yrs 4 mos', desc: 'Advocate for family-centered policies and parent engagement in education and community planning.' },
    { title: 'School Board Volunteer', org: 'Oakwood Independent School District', years: '2019 – Present · 5 yrs 4 mos', desc: 'Serve on district committees focused on family involvement, student success, and transparent communication.' },
  ],
  education: [
    { school: 'The University of Texas at Austin', degree: 'B.A. in Political Science', years: '2006 – 2010' },
  ],
}

export default function ProfilePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState(defaultProfile)
  const [form, setForm] = useState(defaultProfile)

  const save = () => {
    setProfile(form)
    setEditing(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header role="banner" className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo-sm.png" loading="lazy" alt="Party of Parents logo" className="h-8" />
          </div>
          <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm">
            <a href="/feed" className="text-gray-600 hover:text-blue-900">Home</a>
            <a href="/network" className="text-gray-600 hover:text-blue-900">My Network</a>
            <a href="/groups" className="text-gray-600 hover:text-blue-900">Groups</a>
            <a href="/resources" className="text-gray-600 hover:text-blue-900">Resources</a>
            <a href="/events" className="text-gray-600 hover:text-blue-900">Events</a>
            <a href="/profile" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">My Page</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-gray-700">Home</a>
            <a href="/network" className="block py-2 text-gray-700">My Network</a>
            <a href="/groups" className="block py-2 text-gray-700">Groups</a>
            <a href="/resources" className="block py-2 text-gray-700">Resources</a>
            <a href="/events" className="block py-2 text-gray-700">Events</a>
            <a href="/profile" className="block py-2 text-blue-600 font-medium">My Page</a>
          </nav>
        )}
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {editing ? (
          <div className="bg-white rounded-xl border p-6 space-y-4">
            <h2 className="text-xl font-bold">Edit Profile</h2>
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Headline</label>
              <input value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">About</label>
              <textarea value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} rows={4} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div className="flex gap-2">
              <button onClick={save} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Save</button>
              <button onClick={() => setEditing(false)} className="border px-4 py-2 rounded-lg text-sm">Cancel</button>
            </div>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl border overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50" />
              <div className="px-6 pb-6">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
                  <div className="w-24 h-24 rounded-full bg-blue-200 border-4 border-white flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-700">{profile.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold">{profile.name}</h1>
                    <p className="text-gray-600 text-sm">{profile.headline}</p>
                    <p className="text-sm text-gray-500 mt-1">{profile.location} · {profile.connections} connections</p>
                    <p className="text-xs text-red-600 mt-1">Proud member of Party of Parents</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(true)} className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">Edit Profile</button>
                    <button className="border border-blue-300 text-blue-600 px-4 py-2 rounded-full text-sm">Message</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white rounded-xl border p-4">
                <h2 className="font-semibold mb-2">About</h2>
                <p className="text-sm text-gray-700">{profile.about}</p>
              </div>
              <div className="bg-white rounded-xl border p-4">
                <h2 className="font-semibold mb-2">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((s) => (
                    <span key={s} className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white rounded-xl border p-4">
                <h2 className="font-semibold mb-3">Experience</h2>
                {profile.experience.map((e, i) => (
                  <div key={i} className="mb-3 last:mb-0">
                    <p className="font-medium text-sm">{e.title}</p>
                    <p className="text-xs text-gray-500">{e.org}</p>
                    <p className="text-xs text-gray-400">{e.years}</p>
                    <p className="text-sm text-gray-700 mt-1">{e.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border p-4">
                <h2 className="font-semibold mb-2">Interests</h2>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((i) => (
                    <span key={i} className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{i}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-4 mt-4">
              <h2 className="font-semibold mb-3">Education</h2>
              {profile.education.map((e, i) => (
                <div key={i}>
                  <p className="font-medium text-sm">{e.school}</p>
                  <p className="text-sm text-gray-600">{e.degree}</p>
                  <p className="text-xs text-gray-400">{e.years}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
