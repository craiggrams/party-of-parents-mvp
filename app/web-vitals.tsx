'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    const { name, value, rating, id } = metric

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Web Vitals] ${name}: ${value.toFixed(1)} (${rating})`)
    }

    // Send to analytics endpoint (optional)
    if (typeof window !== 'undefined' && navigator.sendBeacon) {
      const body = JSON.stringify({
        name,
        value,
        rating,
        id,
        path: window.location.pathname,
      })
      navigator.sendBeacon('/api/vitals', body)
    }
  })

  return null
}
