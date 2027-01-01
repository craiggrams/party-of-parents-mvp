import { NextRequest, NextResponse } from 'next/server'

const CONGRESS_KEY = process.env.CONGRESS_API_KEY

export async function GET(req: NextRequest) {
  if (!CONGRESS_KEY) {
    return NextResponse.json(
      { error: 'CONGRESS_API_KEY not configured', members: [] },
      { status: 200 }
    )
  }

  const { searchParams } = new URL(req.url)
  const congress = searchParams.get('congress') || '119'

  try {
    const res = await fetch(
      `https://api.congress.gov/v3/member/congress/${congress}?api_key=${CONGRESS_KEY}&limit=50`,
      { next: { revalidate: 3600 } }
    )
    if (!res.ok) {
      return NextResponse.json({ error: 'Congress API error', status: res.status }, { status: 502 })
    }
    const data = await res.json()
    const members = (data.members || []).map((m: Record<string, unknown>) => ({
      id: m.bioguideId,
      name: m.name,
      party: m.partyName,
      state: m.state,
      district: m.district,
      chamber: m.chamber,
      source: 'Congress.gov',
      sourceUrl: `https://www.congress.gov/member/${m.bioguideId}`,
    }))
    return NextResponse.json({ members })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 })
  }
}
