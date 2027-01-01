'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { AvatarCropper } from '@/app/components/AvatarCropper'
import { compressImage } from '@/lib/compress'

type Profile = {
  name: string
  headline: string
  location: string
  about: string
  skills: string[]
  interests: string[]
  avatarUrl: string | null
}

const empty: Profile = {
  name: '',
  headline: '',
  location: '',
  about: '',
  skills: [],
  interests: [],
  avatarUrl: null,
}

export default function ProfilePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [profile, setProfile] = useState<Profile>(empty)
  const [form, setForm] = useState<Profile>(empty)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const [cropImage, setCropImage] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          window.location.href = '/login'
          return
        }
        setUserId(user.id)

        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        if (data) {
          const p: Profile = {
            name: data.full_name || '',
            headline: data.headline || '',
            location: data.location || '',
            about: data.about || '',
            skills: data.skills || [],
            interests: data.interests || [],
            avatarUrl: data.avatar_url || null,
          }
          setProfile(p)
          setForm(p)
        }
      } catch {
        setError('Could not load profile')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const save = async () => {
    if (!userId) return
    setSaving(true)
    setError(null)
    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from('profiles')
        .upsert({
          id: userId,
          full_name: form.name,
          headline: form.headline,
          location: form.location,
          about: form.about,
          skills: form.skills,
          interests: form.interests,
          avatar_url: form.avatarUrl,
          updated_at: new Date().toISOString(),
        })

      if (err) throw err
      setProfile(form)
      setEditing(false)
    } catch {
      setError('Could not save profile')
    } finally {
      setSaving(false)
    }
  }

  const uploadAvatar = async (file: File) => {
    if (!userId) return
    setUploading(true)
    setError(null)
    try {
      const supabase = createClient()
      const ext = file.name.split('.').pop()
      const path = `${userId}/avatar.${ext}`

      const { error: uploadErr } = await supabase.storage
        .from('avatars')
        .upload(path, file, { upsert: true })

      if (uploadErr) throw uploadErr

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(path)

      const url = `${publicUrl}?t=${Date.now()}`
      setForm({ ...form, avatarUrl: url })

      await supabase
        .from('profiles')
        .upsert({ id: userId, avatar_url: url })

      setProfile({ ...profile, avatarUrl: url })
    } catch {
      setError('Could not upload avatar')
    } finally {
      setUploading(false)
    }
  }

  const updateList = (field: 'skills' | 'interests', value: string) => {
    const items = value.split(',').map((s) => s.trim()).filter(Boolean)
    setForm({ ...form, [field]: items })
  }

  
  const handleCrop = async (blob: Blob) => {
    setCropImage(null)
    const { blob: compressed, type, ext } = await compressImage(blob, 400, 0.8)
    const file = new File([compressed], `avatar.${ext}`, { type })
    await uploadAvatar(file)
  }

if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    )
  }

  const avatar = profile.avatarUrl || form.avatarUrl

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
            <a href="/profile" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">My Page</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="md:hidden border-t bg-white px-4 py-2 space-y-1">
            <a href="/feed" className="block py-2 text-gray-700">Home</a>
            <a href="/profile" className="block py-2 text-blue-600 font-medium">My Page</a>
          </nav>
        )}
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
        {cropImage && (
          <AvatarCropper
            image={cropImage}
            onCrop={handleCrop}
            onCancel={() => setCropImage(null)}
          />
        )}

        {editing ? (
          <div className="bg-white rounded-xl border p-6 space-y-4">
            <h2 className="text-xl font-bold">Edit Profile</h2>
            <div className="flex items-center gap-4">
              {form.avatarUrl ? (
                <Image src={form.avatarUrl} alt="Avatar" width={64} height={64} className="w-16 h-16 rounded-full object-cover" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-blue-200 flex items-center justify-center">
                  <span className="text-xl font-bold text-blue-700">{form.name?.[0] || '?'}</span>
                </div>
              )}
              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onload = () => setCropImage(reader.result as string)
                      reader.readAsDataURL(file)
                    }
                  }}
                />
                <button
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="text-sm text-blue-600 hover:underline disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Upload photo'}
                </button>
              </div>
            </div>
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
            <div>
              <label className="block text-sm font-medium mb-1">Skills (comma-separated)</label>
              <input value={form.skills.join(', ')} onChange={(e) => updateList('skills', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Interests (comma-separated)</label>
              <input value={form.interests.join(', ')} onChange={(e) => updateList('interests', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div className="flex gap-2">
              <button onClick={save} disabled={saving} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50">
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button onClick={() => setEditing(false)} className="border px-4 py-2 rounded-lg text-sm">Cancel</button>
            </div>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl border overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50" />
              <div className="px-6 pb-6">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
                  {avatar ? (
                    <Image src={avatar} alt={`${profile.name} avatar`} width={96} height={96} className="w-24 h-24 rounded-full object-cover border-4 border-white" />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-blue-200 border-4 border-white flex items-center justify-center">
                      <span className="text-2xl font-bold text-blue-700">{profile.name?.[0] || '?'}</span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold">{profile.name || 'Add your name'}</h1>
                    <p className="text-gray-600 text-sm">{profile.headline || 'Add a headline'}</p>
                    <p className="text-sm text-gray-500 mt-1">{profile.location || 'Location not set'}</p>
                    <p className="text-xs text-red-600 mt-1">Proud member of Party of Parents</p>
                  </div>
                  <button onClick={() => setEditing(true)} className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    {profile.name ? 'Edit Profile' : 'Create Profile'}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white rounded-xl border p-4">
                <h2 className="font-semibold mb-2">About</h2>
                <p className="text-sm text-gray-700">{profile.about || 'No about yet.'}</p>
              </div>
              <div className="bg-white rounded-xl border p-4">
                <h2 className="font-semibold mb-2">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.length ? profile.skills.map((s) => (
                    <span key={s} className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">{s}</span>
                  )) : <p className="text-sm text-gray-400">No skills added</p>}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-4 mt-4">
              <h2 className="font-semibold mb-2">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {profile.interests.length ? profile.interests.map((i) => (
                  <span key={i} className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{i}</span>
                )) : <p className="text-sm text-gray-400">No interests added</p>}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
