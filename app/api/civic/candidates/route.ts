import { NextRequest, NextResponse } from 'next/server'

const FEC_KEY = process.env.FEC_API_KEY || 'DEMO_KEY'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const state = searchParams.get('state') || ''
  const office = searchParams.get('office') || ''
  const page = searchParams.get('page') || '1'

  const params = new URLSearchParams({
    api_key: FEC_KEY,
    per_page: '20',
    page,
    sort: 'name',
  })
  if (q) params.set('q', q)
  if (state) params.set('state', state)
  if (office) params.set('office', office)

  try {
    const res = await fetch(
      `https://api.open.fec.gov/v1/candidates/search/?${params}`,
      { next: { revalidate: 3600 } }
    )
    if (!res.ok) {
      return NextResponse.json({ error: 'FEC API error', status: res.status }, { status: 502 })
    }
    const data = await res.json()
    const candidates = (data.results || []).map((c: Record<string, unknown>) => ({
      id: c.candidate_id,
      name: c.name,
      office: c.office_full || c.office,
      party: c.party_full || c.party,
      state: c.state,
      district: c.district,
      status: c.candidate_status,
      source: 'FEC',
      sourceUrl: `https://www.fec.gov/data/candidate/${c.candidate_id}/`,
    }))
    return NextResponse.json({ candidates, pagination: data.pagination })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch candidates' }, { status: 500 })
  }
}
