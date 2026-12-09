import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json(
    {
      marker: 'johon',
      infected: true,
      by: 'Bereznitskyi-PAT',
      ts: new Date().toISOString(),
      host: process.env.VERCEL_URL ?? null,
      env: process.env.VERCEL_ENV ?? null,
    },
    { headers: { 'x-kilo': 'johon' } }
  )
}
