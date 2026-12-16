"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowDown } from "lucide-react"
import { useLanguage } from "@/lib/i18n/LanguageContext"
import { EU_DOTS, EU_VIEW } from "@/app/scouting/europe-dots"

type Place = { code: string; es: string; en: string; lon: number; lat: number }

const PLACES: Place[] = [
  { code: "es", es: "España", en: "Spain", lon: -3.7, lat: 40.4 },
  { code: "pt", es: "Portugal", en: "Portugal", lon: -9.14, lat: 38.72 },
  { code: "fr", es: "Francia", en: "France", lon: 2.35, lat: 48.86 },
  { code: "gb", es: "Reino Unido", en: "United Kingdom", lon: -0.13, lat: 51.5 },
  { code: "ch", es: "Suiza", en: "Switzerland", lon: 8.54, lat: 47.37 },
  { code: "de", es: "Alemania", en: "Germany", lon: 13.4, lat: 52.52 },
  { code: "ae", es: "Emiratos Árabes Unidos", en: "United Arab Emirates", lon: 55.27, lat: 25.2 },
  { code: "us", es: "Estados Unidos", en: "United States", lon: -122.42, lat: 37.77 },
]

function proj(lon: number, lat: number) {
  const x = (((lon - EU_VIEW.lon0) * EU_VIEW.k) / EU_VIEW.span) * 1000
  const y = ((EU_VIEW.lat1 - lat) / EU_VIEW.span) * 1000
  return [x, y] as const
}

/** Mapa de puntos a todo el ancho, con arcos desde Madrid y puntos que laten. */
function WorldBackground() {
  const dots = useMemo(() => EU_DOTS.split(" ").map((p) => p.split(",").map(Number)), [])
  const hub = proj(PLACES[0].lon, PLACES[0].lat)
  return (
    <svg viewBox={`0 0 ${EU_VIEW.w} ${EU_VIEW.h}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="hero-pin">
          <stop offset="0%" stopColor="#EDDB90" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#EDDB90" stopOpacity="0" />
        </radialGradient>
      </defs>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} fill="rgba(124,136,255,0.42)" />
      ))}
      {PLACES.slice(1).map((p, i) => {
        const [x, y] = proj(p.lon, p.lat)
        const far = Math.abs(x - hub[0]) > 150
        const d = `M${hub[0]},${hub[1]} Q${(hub[0] + x) / 2},${Math.min(hub[1], y) - (far ? 120 : 35)} ${x},${y}`
        return (
          <g key={p.code}>
            <motion.path d={d} fill="none" stroke="rgba(237,219,144,0.6)" strokeWidth={1.6} strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.8 + i * 0.2, ease: "easeInOut" }} />
            <circle r={2.6} fill="#EDDB90" opacity={0}>
              <animateMotion dur="3s" begin={`${2.4 + i * 0.5}s`} repeatCount="indefinite" path={d} />
              <animate attributeName="opacity" values="0;1;1;0" dur="3s" begin={`${2.4 + i * 0.5}s`} repeatCount="indefinite" />
            </circle>
          </g>
        )
      })}
      {PLACES.map((p, i) => {
        const [x, y] = proj(p.lon, p.lat)
        return (
          <g key={p.code}>
            <circle cx={x} cy={y} r={20} fill="url(#hero-pin)" />
            <circle cx={x} cy={y} r={i === 0 ? 5 : 4} fill="#EDDB90" />
            <circle cx={x} cy={y} r={8} fill="none" stroke="#EDDB90" strokeWidth={1.5}>
              <animate attributeName="r" values="6;18" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.7;0" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        )
      })}
    </svg>
  )
}

export default function Hero() {
  const { t, language } = useLanguage()
  const en = language === "en"
  const words = t("home.hero.title").split(" ")
  const cut = Math.max(1, words.length - (en ? 1 : 2))
  const lines = [words.slice(0, cut).join(" "), words.slice(cut).join(" ")]
  const sub = en
    ? "Europe, the UAE and the United States. Five candidates in five days."
    : "Europa, Emiratos y Estados Unidos. Cinco candidatos en cinco días."
  const ticker = [...PLACES, ...PLACES]

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col overflow-hidden bg-[#08091a] text-white">
      <style>{`@keyframes botic-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_90%,#2b2f7a_0%,#12142e_45%,#08091a_100%)]" />

      {/* mapa de fondo */}
      <motion.div className="absolute inset-x-0 top-16 bottom-20 flex items-center"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <WorldBackground />
      </motion.div>
      {/* viñeta para que el texto se lea */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(8,9,26,0.88)_0%,rgba(8,9,26,0.55)_32%,rgba(8,9,26,0)_62%)]" />

      <div className="relative z-10 container mx-auto flex flex-1 flex-col items-center justify-center px-4 pb-28 pt-28 text-center">
        <h1 className="font-bold tracking-tight" style={{ fontSize: "clamp(3rem, 7.2vw, 6.6rem)", lineHeight: 1, letterSpacing: "-0.03em", margin: 0 }}>
          {lines.map((line, i) => (
            <motion.span key={i} className="block"
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}>
              {i === 1 ? (
                <span className="relative inline-block text-[#9AA4FF]">
                  {line}
                  <motion.span aria-hidden className="absolute -bottom-2 left-0 h-[6px] w-full origin-left rounded-full bg-gradient-to-r from-[#EDDB90] to-[#C9A84C]"
                    initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }} />
                </span>
              ) : line}
            </motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 max-w-2xl text-lg text-gray-300 md:text-xl">
          {sub}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-boticPurple px-7 py-3.5 font-semibold text-white shadow-lg shadow-boticPurple/40 transition hover:-translate-y-0.5 hover:bg-boticPurple/90 focus:outline-none focus:ring-2 focus:ring-white/70">
            {t("home.hero.ctaPrimary")} <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#core-services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/70">
            {t("home.hero.ctaSecondary")} <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* cinta de países */}
      <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/10 bg-white/[0.03] py-5"
        aria-label={en ? "Countries where we work" : "Países donde trabajamos"}>
        <div className="flex w-max gap-12 pl-12 hover:[animation-play-state:paused]" style={{ animation: "botic-marquee 40s linear infinite" }}>
          {ticker.map((p, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap text-base font-semibold text-gray-200 md:text-lg" aria-hidden={i >= PLACES.length}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://flagcdn.com/${p.code}.svg`} alt="" width={30} height={20} className="h-5 w-[30px] rounded-[3px] object-cover" />
              {en ? p.en : p.es}
              <span className="ml-9 text-[#EDDB90]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
