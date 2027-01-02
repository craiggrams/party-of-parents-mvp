'use client'

import { useReportWebVitals } from 'next/web-vitals'

const THRESHOLDS: Record<string, { good: number; poor: number }> = {
  LCP: { good: 2500, poor: 4000 },
  INP: { good: 200, poor: 500 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
}

export function WebVitals() {
  useReportWebVitals((metric) => {
    const { name, value, rating, id, navigationType } = metric

    if (process.env.NODE_ENV === 'development') {
      const t = THRESHOLDS[name]
      const status = t
        ? value <= t.good
          ? 'GOOD'
          : value <= t.poor
            ? 'NEEDS IMPROVEMENT'
            : 'POOR'
        : rating
      console.log(`[CWV] ${name}: ${value.toFixed(1)} — ${status} (${navigationType || 'nav'})`)
    }

    if (typeof window !== 'undefined' && navigator.sendBeacon) {
      const body = JSON.stringify({
        name,
        value,
        rating,
        id,
        navigationType,
        path: window.location.pathname,
      })
      navigator.sendBeacon('/api/vitals', body)
    }
  })

  return null
}
