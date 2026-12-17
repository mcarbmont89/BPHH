import { NextResponse } from "next/server"
import { z } from "zod"

const Schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(200).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  interest: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(1).max(4000),
  source: z.string().trim().max(60).optional().default("web"),
  lang: z.string().trim().max(5).optional().default("es"),
  website: z.string().optional().default(""), // honeypot
})

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  const parsed = Schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 })

  const { website, ...data } = parsed.data
  // Bot: fingimos éxito y no enviamos nada
  if (website) return NextResponse.json({ ok: true })

  const flowUrl = process.env.CONTACT_FLOW_URL
  if (!flowUrl) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 })

  try {
    const res = await fetch(flowUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) return NextResponse.json({ ok: false, error: "flow" }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false, error: "flow" }, { status: 502 })
  }
}
