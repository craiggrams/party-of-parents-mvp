import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Party of Parents',
  description: 'Empowered Parents. Stronger Communities. Better Future.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
