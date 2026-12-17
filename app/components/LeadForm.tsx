"use client"

import { useEffect, useState } from "react"
import { CalendarDays, Phone, CheckCircle2, Loader2, Send } from "lucide-react"
import { useLanguage } from "@/lib/i18n/LanguageContext"

export const BOOKING_URL =
  "https://outlook.office.com/bookwithme/user/5dc7b4ad41ef41dfa5e4f1053f4710b8@boticpartners.com/meetingtype/n6FtRriP-0afMrnBYzgN9w2?anonymous&ep=mlink"
export const PHONE = "+34651562772"
export const PHONE_LABEL = "+34 651 56 27 72"
export const WHATSAPP_URL = "https://wa.me/34651562772"

export const INTERESTS = ["headhunting", "executive", "ai", "revenue", "scouting", "other"] as const
export type Interest = (typeof INTERESTS)[number]

const TXT = {
  es: {
    name: "Nombre",
    email: "Email de empresa",
    company: "Empresa",
    phone: "Teléfono (opcional)",
    interest: "¿Qué necesitas?",
    message: "Cuéntanos brevemente qué buscas",
    send: "Enviar",
    sending: "Enviando…",
    ok: "¡Gracias! Te escribimos en menos de 24 horas.",
    okSub: "Si prefieres no esperar, agenda directamente una reunión.",
    err: "No se ha podido enviar. Escríbenos por WhatsApp o llámanos.",
    privacy: "Usaremos tus datos solo para responderte.",
    or: "o si lo prefieres",
    book: "Agendar reunión",
    call: "Llamar",
    whatsapp: "WhatsApp",
    opts: {
      headhunting: "Headhunting",
      executive: "Executive Search (C-level)",
      ai: "AI deployment",
      revenue: "Revenue growth",
      scouting: "Scouting estratégico",
      other: "Otro",
    } as Record<Interest, string>,
  },
  en: {
    name: "Name",
    email: "Work email",
    company: "Company",
    phone: "Phone (optional)",
    interest: "What do you need?",
    message: "Briefly tell us what you are looking for",
    send: "Send",
    sending: "Sending…",
    ok: "Thank you! We will reply within 24 hours.",
    okSub: "If you'd rather not wait, book a meeting directly.",
    err: "We couldn't send it. Message us on WhatsApp or give us a call.",
    privacy: "We will only use your details to reply to you.",
    or: "or if you prefer",
    book: "Book a meeting",
    call: "Call",
    whatsapp: "WhatsApp",
    opts: {
      headhunting: "Headhunting",
      executive: "Executive Search (C-level)",
      ai: "AI deployment",
      revenue: "Revenue growth",
      scouting: "Strategic scouting",
      other: "Other",
    } as Record<Interest, string>,
  },
}

/** Lleva al formulario de contacto de la home y preselecciona el interés. */
export function openContact(interest?: Interest) {
  if (typeof window === "undefined") return
  const el = document.getElementById("contact")
  if (!el) {
    window.location.href = `/${interest ? `?interes=${interest}` : ""}#contact`
    return
  }
  if (interest) window.dispatchEvent(new CustomEvent("botic:contact", { detail: interest }))
  el.scrollIntoView({ behavior: "smooth", block: "start" })
}

type Props = {
  source: string
  defaultInterest?: Interest
  dark?: boolean
  showAlternatives?: boolean
}

export default function LeadForm({ source, defaultInterest = "headhunting", dark = false, showAlternatives = true }: Props) {
  const { language } = useLanguage()
  const T = language === "es" ? TXT.es : TXT.en
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", interest: defaultInterest as string, message: "", website: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle")

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("interes")
    if (q && (INTERESTS as readonly string[]).includes(q)) setForm((f) => ({ ...f, interest: q }))
    const onPick = (e: Event) => {
      const v = (e as CustomEvent).detail
      if ((INTERESTS as readonly string[]).includes(v)) setForm((f) => ({ ...f, interest: v }))
    }
    window.addEventListener("botic:contact", onPick)
    return () => window.removeEventListener("botic:contact", onPick)
  }, [])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "sending") return
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, interest: T.opts[form.interest as Interest] ?? form.interest, source, lang: language }),
      })
      setStatus(res.ok ? "ok" : "error")
    } catch {
      setStatus("error")
    }
  }

  const field = dark
    ? "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-[#C9A961] focus:ring-2 focus:ring-[#C9A961]/30"
    : "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
  const label = dark ? "text-sm font-medium text-white/80" : "text-sm font-medium text-gray-700"
  const altBtn = dark
    ? "inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
    : "inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"

  const alternatives = showAlternatives && (
    <div className="mt-6">
      <p className={dark ? "text-sm text-white/60 mb-3" : "text-sm text-gray-500 mb-3"}>{T.or}</p>
      <div className="flex flex-wrap gap-2">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={altBtn}>
          <CalendarDays className="h-4 w-4" /> {T.book}
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={altBtn}>
          <WhatsAppIcon /> {T.whatsapp}
        </a>
        <a href={`tel:${PHONE}`} className={altBtn}>
          <Phone className="h-4 w-4" /> {T.call}
        </a>
      </div>
    </div>
  )

  if (status === "ok") {
    return (
      <div className="text-left">
        <div className={`flex items-start gap-3 rounded-2xl p-5 ${dark ? "bg-white/10 text-white" : "bg-emerald-50 text-emerald-900"}`}>
          <CheckCircle2 className="h-6 w-6 flex-shrink-0" />
          <div>
            <p className="font-semibold">{T.ok}</p>
            <p className={dark ? "text-white/70 text-sm mt-1" : "text-emerald-800/80 text-sm mt-1"}>{T.okSub}</p>
          </div>
        </div>
        {alternatives}
      </div>
    )
  }

  return (
    <div className="text-left">
      <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className={label}>{T.name}</span>
          <input required className={field} value={form.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={label}>{T.email}</span>
          <input required type="email" className={field} value={form.email} onChange={set("email")} autoComplete="email" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={label}>{T.company}</span>
          <input className={field} value={form.company} onChange={set("company")} autoComplete="organization" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={label}>{T.phone}</span>
          <input type="tel" className={field} value={form.phone} onChange={set("phone")} autoComplete="tel" />
        </label>
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className={label}>{T.interest}</span>
          <select className={field} value={form.interest} onChange={set("interest")}>
            {INTERESTS.map((k) => (
              <option key={k} value={k} className="text-gray-900">
                {T.opts[k]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className={label}>{T.message}</span>
          <textarea required rows={4} className={field} value={form.message} onChange={set("message")} />
        </label>
        {/* Campo trampa para bots: invisible para personas */}
        <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden="true" />
        <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold transition hover:opacity-90 disabled:opacity-60"
            style={dark ? { background: "#C9A961", color: "#0b0f1c" } : { background: "#0b0f1c", color: "#fff" }}
          >
            {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {status === "sending" ? T.sending : T.send}
          </button>
          <span className={dark ? "text-xs text-white/50" : "text-xs text-gray-500"}>{T.privacy}</span>
        </div>
        {status === "error" && <p className="sm:col-span-2 text-sm text-red-500">{T.err}</p>}
      </form>
      {alternatives}
    </div>
  )
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.77a9.36 9.36 0 0 1 2.76 6.66c0 5.2-4.23 9.42-9.43 9.42zm8.02-17.44A11.27 11.27 0 0 0 12.04.75C5.8.75.72 5.83.72 12.07c0 2 .52 3.94 1.51 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.77 1.47h.01c6.24 0 11.32-5.08 11.32-11.32 0-3.02-1.18-5.87-3.31-8z" />
    </svg>
  )
}
