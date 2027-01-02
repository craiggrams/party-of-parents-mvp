import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { WebVitals } from './web-vitals'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Party of Parents — Florida',
  description: 'Supporting Florida families. Connect, learn, and advocate for the next generation.',
  icons: { icon: '/logo-sm.png' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <WebVitals />
        {children}
      </body>
    </html>
  )
}
