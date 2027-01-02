import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://party-of-parents.vercel.app'
  const now = new Date()

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/login`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/feed`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${base}/groups`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/civic`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/events`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ]
}
