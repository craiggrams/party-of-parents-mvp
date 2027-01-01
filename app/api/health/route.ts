import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    env: process.env.VERCEL_ENV || 'development',
    timestamp: new Date().toISOString(),
  })
}
