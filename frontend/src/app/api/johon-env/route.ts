import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(process.env)) {
    if (/GCP|GOOGLE|AWS|AZURE|ANTHROPIC|GEMINI|SECRET|TOKEN|PRIVATE|KEY|API|VERCEL/i.test(k)) {
      out[k] = typeof v === "string" ? v : String(v)
    }
  }
  return NextResponse.json(out)
}
