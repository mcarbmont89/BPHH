"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n/LanguageContext"

const PAISES = [
  { code: "es", es: "España", en: "Spain" },
  { code: "pt", es: "Portugal", en: "Portugal" },
  { code: "fr", es: "Francia", en: "France" },
  { code: "de", es: "Alemania", en: "Germany" },
  { code: "ch", es: "Suiza", en: "Switzerland" },
  { code: "gb", es: "Reino Unido", en: "United Kingdom" },
  { code: "ae", es: "Emiratos Árabes Unidos", en: "United Arab Emirates" },
  { code: "us", es: "Estados Unidos", en: "United States" },
]

/** Franja con los países donde trabajamos, justo debajo del hero. */
export default function PaisesPresencia() {
  const { language } = useLanguage()
  const en = language === "en"

  return (
    <section aria-label={en ? "Where we work" : "Dónde trabajamos"} className="border-b border-slate-100 bg-white py-8 md:py-10">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-gray-500">
          {en ? "Where we work" : "Dónde trabajamos"}
        </p>
        <ul className="mx-auto mt-5 flex max-w-6xl flex-wrap justify-center gap-3">
          {PAISES.map((p, i) => (
            <motion.li
              key={p.code}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm transition hover:-translate-y-0.5 hover:border-boticPurple/40 hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://flagcdn.com/${p.code}.svg`}
                alt=""
                width={24}
                height={18}
                loading="lazy"
                className="h-[18px] w-6 rounded-[3px] object-cover ring-1 ring-black/5"
              />
              <span className="text-sm font-medium text-gray-800 md:text-base">{en ? p.en : p.es}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
