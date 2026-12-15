"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight, Banknote, Building2, Cpu, Handshake, Truck, Users,
  Lock, Radar, UserCheck, Mail, Quote, Star, Search, PhoneCall, CalendarCheck, Target, FileText, HeartHandshake,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NetworkBackground from "./NetworkBackground";
import EuropeMap from "./EuropeMap";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const EMAIL = "admin@boticpartners.com";
const TITLE = "text-3xl md:text-5xl font-bold tracking-tight text-gray-900";

const copy = {
  es: {
    tag: "Scouting estratégico",
    h1a: "Conectamos tu empresa",
    h1b: "con los socios adecuados.",
    sub: "Inversores, compradores, socios tecnológicos y alianzas en España, Portugal, Francia, Suiza y más. Un programa confidencial, a medida y acelerado con IA.",
    cta: "Cuéntanos qué buscas",
    lookTitle: "Qué buscamos para ti",
    look: ["Inversores", "Compradores", "Socios tecnológicos", "Alianzas estratégicas", "Proveedores", "Clientes"],
    howTitle: "Cómo trabajamos",
    steps: [
      ["Definimos el objetivo", "Fijamos las prioridades estratégicas, tecnológicas y de negocio que debe cumplir cada socio."],
      ["Exploramos el mercado", "Mapeamos Europa combinando inteligencia artificial con análisis experto."],
      ["Conectamos en directo", "Hablamos con la dirección de cada empresa para validar interés y encaje real."],
      ["Presentamos resultados", "Un informe ejecutivo con las empresas más relevantes y las primeras reuniones coordinadas."],
      ["Te acompañamos", "Durante toda la negociación, hasta el cierre."],
    ],
    whyTitle: "Por qué Botic",
    why: [
      ["Confidencialidad total", "Cada mandato se trata con la máxima discreción, de principio a fin."],
      ["IA + criterio experto", "La tecnología acelera la búsqueda; las personas deciden qué encaja."],
      ["Contacto directo con la dirección", "Sin intermediarios ni plataformas genéricas."],
    ],
    caseTag: "Caso de éxito · Deep Tech / Semiconductores",
    caseTitle: "Synthara AG",
    quote: "Botic Partners ha sido un socio de confianza para Synthara, apoyándonos tanto en desarrollo de negocio como en captación de talento. Cercanos, profesionales y siempre rápidos en responder.",
    role: "CEO y fundador, Synthara AG",
    marketsTitle: "Dónde trabajamos",
    markets: ["España", "Portugal", "Francia", "Alemania", "Suiza", "Reino Unido", "EE. UU."],
    contactTitle: "Hablemos de tu próximo movimiento",
    contactSub: "Cuéntanos qué buscas y te respondemos en menos de 24 horas.",
    contactBtn: "Escríbenos",
    floating: ["Mapeo del mercado", "Contacto con la dirección", "Primera reunión"],
    bandItems: [["5", "pasos, de la estrategia al cierre"], ["7", "mercados, en Europa y EE. UU."], ["100 %", "confidencial"]],
    lookSub: "Tú defines el tipo de socio. Nosotros lo encontramos y abrimos la conversación.",
  },
  en: {
    tag: "Strategic scouting",
    h1a: "We connect your company",
    h1b: "with the right partners.",
    sub: "Investors, buyers, technology partners and alliances across Spain, Portugal, France, Switzerland and beyond. A confidential, tailor-made programme accelerated by AI.",
    cta: "Tell us what you need",
    lookTitle: "What we find for you",
    look: ["Investors", "Buyers", "Technology partners", "Strategic alliances", "Suppliers", "Clients"],
    howTitle: "How we work",
    steps: [
      ["Define the objective", "We set the strategic, technological and business priorities every partner must meet."],
      ["Explore the market", "We map Europe combining artificial intelligence with expert analysis."],
      ["Connect directly", "We speak with each company's leadership to validate real interest and fit."],
      ["Present the results", "An executive report on the most relevant companies, with first meetings arranged."],
      ["Support you", "Throughout the negotiation, through to closing."],
    ],
    whyTitle: "Why Botic",
    why: [
      ["Full confidentiality", "Every mandate is handled with complete discretion, from start to finish."],
      ["AI + expert judgement", "Technology speeds up the search; people decide what fits."],
      ["Direct C-level contact", "No intermediaries, no generic platforms."],
    ],
    caseTag: "Success story · Deep Tech / Semiconductors",
    caseTitle: "Synthara AG",
    quote: "Botic Partners has been a trusted partner for Synthara, supporting us in both business development and talent acquisition. Approachable, professional, and always quick to respond.",
    role: "CEO & Founder, Synthara AG",
    marketsTitle: "Where we work",
    markets: ["Spain", "Portugal", "France", "Germany", "Switzerland", "UK", "USA"],
    contactTitle: "Let's talk about your next move",
    contactSub: "Tell us what you are looking for and we will reply within 24 hours.",
    contactBtn: "Email us",
    floating: ["Market mapping", "C-level outreach", "First meeting"],
    bandItems: [["5", "steps, from strategy to closing"], ["7", "markets across Europe and the US"], ["100%", "confidential"]],
    lookSub: "You define the kind of partner. We find them and open the conversation.",
  },
};

const lookIcons = [Banknote, Building2, Cpu, Handshake, Truck, Users];
const whyIcons = [Lock, Radar, UserCheck];
const stepIcons = [Target, Search, PhoneCall, FileText, HeartHandshake];
const floatIcons = [Search, PhoneCall, CalendarCheck];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

function Steps({ steps }: { steps: string[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-14">
      {/* línea horizontal (escritorio) */}
      <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-slate-200 lg:block" />
      <motion.div style={{ scaleX }} className="absolute left-0 right-0 top-7 hidden h-0.5 origin-left bg-gradient-to-r from-boticPurple to-[#EDDB90] lg:block" />
      {/* línea vertical (móvil) */}
      <div className="absolute bottom-0 left-7 top-0 w-0.5 bg-slate-200 lg:hidden" />
      <motion.div style={{ scaleY }} className="absolute bottom-0 left-7 top-0 w-0.5 origin-top bg-boticPurple lg:hidden" />

      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
        {steps.map(([title, desc], i) => (
          <motion.li key={title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className="flex gap-5 lg:flex-col lg:gap-0">
            <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-boticPurple to-[#7C88FF] text-white shadow-lg shadow-boticPurple/30">
              {(() => { const Icon = stepIcons[i]; return <Icon className="h-6 w-6" /> })()}
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#EDDB90] text-[11px] font-bold text-[#1A1A2E]">{i + 1}</span>
            </span>
            <div className="lg:mt-6">
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{desc}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function ScoutingPage() {
  const { language } = useLanguage();
  const c = copy[language === "en" ? "en" : "es"];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-[64px]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#1A1A2E] text-white">
          <NetworkBackground />
          <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-boticPurple/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#EDDB90]/10 blur-3xl" />
          <div className="relative container mx-auto grid items-center gap-12 px-4 py-20 md:py-28 lg:grid-cols-2">
            <div>
              <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-[#EDDB90]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#EDDB90]" /> {c.tag}
              </motion.span>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl xl:text-7xl">
                {[c.h1a, c.h1b].map((line, i) => (
                  <motion.span key={line} className="block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}>
                    {i === 1 ? <span className="text-[#9AA4FF]">{line}</span> : line}{i === 0 ? " " : null}
                  </motion.span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
                {c.sub}
              </motion.p>
              <motion.a href="#contacto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }}
                className="group mt-10 inline-flex items-center gap-2 rounded-full bg-boticPurple px-7 py-3.5 font-semibold text-white shadow-lg shadow-boticPurple/30 transition hover:bg-[#5562ff]">
                {c.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </motion.a>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }}
              className="relative">
              <EuropeMap className="w-full drop-shadow-[0_0_40px_rgba(66,81,240,0.25)]" />
              {c.floating.map((f, i) => {
                const Icon = floatIcons[i];
                const pos = ["left-0 top-[8%]", "right-0 top-[38%]", "left-[12%] bottom-[4%]"][i];
                return (
                  <motion.div key={f} className={`absolute ${pos} hidden sm:flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md`}
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: [0, -8, 0] }}
                    transition={{ opacity: { duration: 0.5, delay: 1.4 + i * 0.3 }, y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: 1.4 + i * 0.3 } }}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDDB90] text-[#1A1A2E]"><Icon className="h-4 w-4" /></span>
                    <span className="text-sm font-semibold">{f}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* banda de datos */}
          <div className="relative border-t border-white/10 bg-white/[0.03]">
            <div className="container mx-auto grid grid-cols-3 divide-x divide-white/10 px-4">
              {c.bandItems.map(([n, l], i) => (
                <motion.div key={l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.12 }}
                  className="px-2 py-6 text-center md:py-8">
                  <div className="text-2xl font-bold text-[#EDDB90] md:text-4xl">{n}</div>
                  <div className="mt-1 text-xs text-gray-400 md:text-sm">{l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* QUÉ BUSCAMOS: bento */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={`text-center ${TITLE}`}>{c.lookTitle}</motion.h2>
            <motion.p {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">{c.lookSub}</motion.p>
            <div className="mx-auto mt-14 grid max-w-6xl auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
              {c.look.map((item, i) => {
                const Icon = lookIcons[i];
                const big = i < 2;
                return (
                  <motion.div key={item} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.07 }}
                    className={`group relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${
                      big ? "col-span-2 row-span-1 bg-[#1A1A2E] text-white md:row-span-2" : "border border-slate-200 bg-gradient-to-br from-slate-50 to-white"
                    }`}>
                    {big && (
                      <>
                        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-boticPurple/40 blur-3xl transition duration-500 group-hover:bg-boticPurple/60" />
                        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(154,164,255,0.5)_1px,transparent_1px)] [background-size:18px_18px]" />
                      </>
                    )}
                    <div className="relative flex h-full flex-col justify-between">
                      <span className={`flex items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${
                        big ? "h-16 w-16 bg-[#EDDB90] text-[#1A1A2E]" : "h-12 w-12 bg-boticPurple/10 text-boticPurple group-hover:bg-boticPurple group-hover:text-white"
                      }`}>
                        <Icon className={big ? "h-8 w-8" : "h-6 w-6"} />
                      </span>
                      <span className={`font-bold ${big ? "text-3xl md:text-4xl" : "text-xl text-gray-900"}`}>{item}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CÓMO TRABAJAMOS */}
        <section className="bg-slate-50 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={`text-center ${TITLE}`}>{c.howTitle}</motion.h2>
            <Steps steps={c.steps} />
          </div>
        </section>

        {/* POR QUÉ BOTIC */}
        <section className="relative overflow-hidden bg-[#1A1A2E] py-20 text-white md:py-28">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-boticPurple/25 blur-3xl" />
          <div className="relative container mx-auto px-4">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className="text-center text-3xl font-bold tracking-tight md:text-5xl">{c.whyTitle}</motion.h2>
            <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
              {c.why.map(([title, desc], i) => {
                const Icon = whyIcons[i];
                return (
                  <motion.div key={title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="group rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#EDDB90]/40 hover:bg-white/[0.07]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EDDB90] to-[#C9A84C] text-[#1A1A2E] shadow-lg shadow-[#EDDB90]/20 transition group-hover:rotate-6">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 leading-relaxed text-gray-300">{desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CASO DE ÉXITO */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.figure {...fadeUp} transition={{ duration: 0.6 }}
              className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1A2E] to-[#2b2f7a] text-white shadow-2xl shadow-boticPurple/20 md:grid-cols-[2fr_3fr]">
              <div className="relative flex items-center justify-center p-10">
                <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(237,219,144,0.35)_1px,transparent_1px)] [background-size:16px_16px]" />
                <motion.div initial={{ scale: 0.85, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative">
                  <div className="absolute -inset-3 animate-[spin_12s_linear_infinite] rounded-full border-2 border-dashed border-[#EDDB90]/40" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/testimonios/manu-nair.jpg" alt="Manu Nair" width={200} height={200}
                    className="relative h-40 w-40 rounded-full object-cover ring-4 ring-[#EDDB90]/70 md:h-48 md:w-48" />
                </motion.div>
              </div>
              <div className="relative p-8 md:p-12">
                <Quote className="h-10 w-10 text-[#EDDB90]" aria-hidden />
                <p className="mt-2 text-sm font-medium uppercase tracking-widest text-[#EDDB90]">{c.caseTag}</p>
                <blockquote className="mt-5 text-xl font-medium leading-relaxed md:text-2xl">“{c.quote}”</blockquote>
                <figcaption className="mt-8">
                  <div className="font-semibold">Manu Nair</div>
                  <div className="text-sm text-gray-300">{c.role}</div>
                  <div className="mt-2 flex gap-0.5 text-[#EDDB90]" aria-label="5/5">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </section>

        {/* MERCADOS */}
        <section className="bg-slate-50 py-20 md:py-28">
          <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
            <div>
              <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={TITLE}>{c.marketsTitle}</motion.h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {c.markets.map((m, i) => (
                  <motion.span key={m} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2.5 font-medium text-gray-800 shadow-sm">
                    {m}
                  </motion.span>
                ))}
              </div>
            </div>
            <motion.div {...fadeUp} transition={{ duration: 0.7 }}>
              <EuropeMap dark={false} className="w-full" />
            </motion.div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="scroll-mt-20 bg-[#1A1A2E] py-20 text-white md:py-28">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="container mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{c.contactTitle}</h2>
            <p className="mt-4 text-lg text-gray-300">{c.contactSub}</p>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Scouting estratégico")}`}
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-boticPurple px-8 py-4 font-semibold shadow-lg shadow-boticPurple/30 transition hover:bg-[#5562ff]">
              <Mail className="h-5 w-5" /> {c.contactBtn} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <p className="mt-4 text-sm text-gray-400">{EMAIL}</p>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
