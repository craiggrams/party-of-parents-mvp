import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const metric = await request.json()
    // Log or store metrics (replace with your analytics service)
    console.log('[Vitals]', metric.name, metric.value, metric.rating)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
}
