import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { WebVitals } from './web-vitals'

// Variable font: one file covers 100–900, smaller than separate weights
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', 'arial'],
  variable: '--font-inter',
})

const siteUrl = 'https://party-of-parents.vercel.app'

export const viewport: Viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Party of Parents — Florida Parent Advocacy & Civic Engagement',
    template: '%s | Party of Parents',
  },
  description:
    'Party of Parents connects Florida families to advocate for education, school board transparency, child safety, and stronger communities. Join parent groups, track civic intelligence, and get involved.',
  keywords: [
    'Party of Parents',
    'Florida parents',
    'parent advocacy',
    'school board',
    'Florida education',
    'civic engagement',
    'parent groups',
    'Miami-Dade',
    'Broward',
  ],
  authors: [{ name: 'Party of Parents' }],
  creator: 'Party of Parents',
  publisher: 'Party of Parents',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Party of Parents',
    title: 'Party of Parents — Supporting Florida Families',
    description:
      'Connect with Florida parents, track school board decisions, and advocate for the next generation.',
    images: [
      {
        url: '/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Florida families advocating for the next generation with Party of Parents',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Party of Parents — Supporting Florida Families',
    description:
      'Connect with Florida parents, track school board decisions, and advocate for the next generation.',
    images: ['/hero.jpg'],
  },
  icons: {
    icon: '/logo-sm.png',
    apple: '/logo-sm.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${inter.className}`}>
      <head>
        <link rel="preload" href="/hero.jpg" as="image" type="image/jpeg" />
        <link rel="preload" href="/logo-sm.png" as="image" type="image/png" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <WebVitals />
        {children}
      </body>
    </html>
  )
}
