"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useMemo, useState } from "react"
import { EU_DOTS, EU_VIEW } from "@/app/scouting/europe-dots"
import { useLanguage } from "@/lib/i18n/LanguageContext"

type Place = { code: string; es: string; en: string; city: string; lon: number; lat: number }

const PLACES: Place[] = [
  { code: "es", es: "España", en: "Spain", city: "Madrid", lon: -3.7, lat: 40.4 },
  { code: "pt", es: "Portugal", en: "Portugal", city: "Lisboa", lon: -9.14, lat: 38.72 },
  { code: "fr", es: "Francia", en: "France", city: "París", lon: 2.35, lat: 48.86 },
  { code: "gb", es: "Reino Unido", en: "United Kingdom", city: "Londres", lon: -0.13, lat: 51.5 },
  { code: "ch", es: "Suiza", en: "Switzerland", city: "Zúrich", lon: 8.54, lat: 47.37 },
  { code: "de", es: "Alemania", en: "Germany", city: "Berlín", lon: 13.4, lat: 52.52 },
  { code: "ae", es: "Emiratos Árabes Unidos", en: "United Arab Emirates", city: "Dubái", lon: 55.27, lat: 25.2 },
  { code: "us", es: "Estados Unidos", en: "United States", city: "San Francisco", lon: -122.42, lat: 37.77 },
]

function proj(lon: number, lat: number) {
  const x = (((lon - EU_VIEW.lon0) * EU_VIEW.k) / EU_VIEW.span) * 1000
  const y = ((EU_VIEW.lat1 - lat) / EU_VIEW.span) * 1000
  return [x, y] as const
}

/** Mapa interactivo de presencia: al pasar el ratón (o tocar) un punto se ve el país. Si nadie interactúa, recorre los países solo. */
export default function PresenceMap() {
  const { language } = useLanguage()
  const en = language === "en"
  const dots = useMemo(() => EU_DOTS.split(" ").map((p) => p.split(",").map(Number)), [])
  const [active, setActive] = useState(0)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (hovering) return
    const id = setInterval(() => setActive((a) => (a + 1) % PLACES.length), 2600)
    return () => clearInterval(id)
  }, [hovering])

  const hub = proj(PLACES[0].lon, PLACES[0].lat)
  const cur = PLACES[active]
  const [cx, cy] = proj(cur.lon, cur.lat)

  return (
    <div className="w-full" onMouseLeave={() => setHovering(false)}>
      <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/30 backdrop-blur-md md:p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#EDDB90]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#EDDB90]" />
          {en ? "Where we work" : "Dónde trabajamos"}
        </div>

        <div className="relative">
          <svg viewBox={`0 0 ${EU_VIEW.w} ${EU_VIEW.h}`} className="w-full" role="img"
            aria-label={en ? "Map of the countries where we work" : "Mapa de los países donde trabajamos"}>
            <defs>
              <radialGradient id="pm-glow">
                <stop offset="0%" stopColor="#EDDB90" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#EDDB90" stopOpacity="0" />
              </radialGradient>
            </defs>
            {dots.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={2.1} fill="rgba(154,164,255,0.45)" />
            ))}
            {PLACES.slice(1).map((p) => {
              const [x, y] = proj(p.lon, p.lat)
              const far = Math.abs(x - hub[0]) > 150
              const d = `M${hub[0]},${hub[1]} Q${(hub[0] + x) / 2},${Math.min(hub[1], y) - (far ? 120 : 35)} ${x},${y}`
              const on = p.code === cur.code
              return (
                <path key={p.code} d={d} fill="none" stroke={on ? "#EDDB90" : "rgba(154,164,255,0.35)"}
                  strokeWidth={on ? 2.2 : 1.2} strokeDasharray={on ? "0" : "4 6"} style={{ transition: "all .4s" }} />
              )
            })}
            {PLACES.map((p, i) => {
              const [x, y] = proj(p.lon, p.lat)
              const on = i === active
              return (
                <g key={p.code} className="cursor-pointer"
                  onMouseEnter={() => { setHovering(true); setActive(i) }}
                  onClick={() => { setHovering(true); setActive(i) }}>
                  <circle cx={x} cy={y} r={22} fill="transparent" />
                  <circle cx={x} cy={y} r={on ? 26 : 14} fill="url(#pm-glow)" style={{ transition: "r .3s" }} />
                  <circle cx={x} cy={y} r={on ? 6 : 4} fill="#EDDB90" style={{ transition: "r .3s" }} />
                  {on && (
                    <circle cx={x} cy={y} r={8} fill="none" stroke="#EDDB90" strokeWidth={2}>
                      <animate attributeName="r" values="7;22" dur="1.6s" repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" values="0.8;0" dur="1.6s" repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              )
            })}
          </svg>

          {/* tarjeta del país activo */}
          <AnimatePresence mode="wait">
            <motion.div key={cur.code}
              initial={{ opacity: 0, y: 6, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-full items-center gap-2 whitespace-nowrap rounded-xl bg-white px-3 py-2 text-sm font-semibold text-[#1A1A2E] shadow-xl"
              style={{ left: `${(cx / EU_VIEW.w) * 100}%`, top: `calc(${(cy / EU_VIEW.h) * 100}% - 14px)` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://flagcdn.com/${cur.code}.svg`} alt="" width={20} height={15} className="h-[15px] w-5 rounded-[2px] object-cover" />
              {en ? cur.en : cur.es}
              <span className="font-normal text-gray-500">· {cur.city}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* lista de países: también interactiva */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {PLACES.map((p, i) => (
            <li key={p.code}>
              <button type="button"
                onMouseEnter={() => { setHovering(true); setActive(i) }} onFocus={() => { setHovering(true); setActive(i) }}
                onClick={() => { setHovering(true); setActive(i) }}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition ${
                  i === active ? "border-[#EDDB90] bg-[#EDDB90] text-[#1A1A2E]" : "border-white/15 bg-white/5 text-gray-200 hover:bg-white/10"
                }`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://flagcdn.com/${p.code}.svg`} alt="" width={16} height={12} className="h-3 w-4 rounded-[2px] object-cover" />
                {en ? p.en : p.es}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
