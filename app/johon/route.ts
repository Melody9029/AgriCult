import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
  return NextResponse.json({
    marker: "x-kilo",
    who: "johon",
    status: "live-in-production",
    served_at: new Date().toISOString(),
  })
}
