"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight, Banknote, Building2, Cpu, Handshake, Truck, Users,
  Lock, Radar, UserCheck, Mail, Quote, Star,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NetworkBackground from "./NetworkBackground";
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
  },
};

const lookIcons = [Banknote, Building2, Cpu, Handshake, Truck, Users];
const whyIcons = [Lock, Radar, UserCheck];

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
      <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-slate-200 lg:block" />
      <motion.div style={{ scaleX }} className="absolute left-0 right-0 top-6 hidden h-0.5 origin-left bg-boticPurple lg:block" />
      {/* línea vertical (móvil) */}
      <div className="absolute bottom-0 left-6 top-0 w-0.5 bg-slate-200 lg:hidden" />
      <motion.div style={{ scaleY }} className="absolute bottom-0 left-6 top-0 w-0.5 origin-top bg-boticPurple lg:hidden" />

      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
        {steps.map(([title, desc], i) => (
          <motion.li key={title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className="flex gap-5 lg:flex-col lg:gap-0">
            <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-boticPurple ring-2 ring-boticPurple">
              {String(i + 1).padStart(2, "0")}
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
          <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-boticPurple/30 blur-3xl" />
          <div className="relative container mx-auto px-4 py-28 md:py-40">
            <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-[#EDDB90]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EDDB90]" /> {c.tag}
            </motion.span>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              {[c.h1a, c.h1b].map((line, i) => (
                <motion.span key={line} className="block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}>
                  {i === 1 ? <span className="text-[#9AA4FF]">{line}</span> : line}{i === 0 ? " " : null}
                </motion.span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
              {c.sub}
            </motion.p>
            <motion.a href="#contacto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }}
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-boticPurple px-7 py-3.5 font-semibold text-white shadow-lg shadow-boticPurple/30 transition hover:bg-[#5562ff]">
              {c.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </motion.a>
          </div>
        </section>

        {/* QUÉ BUSCAMOS */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={`text-center ${TITLE}`}>{c.lookTitle}</motion.h2>
            <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3">
              {c.look.map((item, i) => {
                const Icon = lookIcons[i];
                return (
                  <motion.div key={item} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="group flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:-translate-y-1 hover:border-boticPurple/40 hover:bg-white hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-boticPurple/10 text-boticPurple transition group-hover:bg-boticPurple group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-lg font-semibold text-gray-900">{item}</span>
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
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={`text-center ${TITLE}`}>{c.whyTitle}</motion.h2>
            <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-3">
              {c.why.map(([title, desc], i) => {
                const Icon = whyIcons[i];
                return (
                  <motion.div key={title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A1A2E] text-[#EDDB90]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-gray-900">{title}</h3>
                    <p className="mt-2 leading-relaxed text-gray-600">{desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CASO DE ÉXITO */}
        <section className="bg-slate-50 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.figure {...fadeUp} transition={{ duration: 0.6 }}
              className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-[#1A1A2E] p-8 text-white md:p-14">
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-boticPurple/40 blur-3xl" />
              <Quote className="h-10 w-10 text-[#EDDB90]" aria-hidden />
              <p className="mt-2 text-sm font-medium uppercase tracking-widest text-[#EDDB90]">{c.caseTag}</p>
              <blockquote className="relative mt-6 text-xl font-medium leading-relaxed md:text-2xl">“{c.quote}”</blockquote>
              <figcaption className="relative mt-8 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/testimonios/manu-nair.jpg" alt="Manu Nair" width={64} height={64}
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-[#EDDB90]/60" />
                <div>
                  <div className="font-semibold">Manu Nair</div>
                  <div className="text-sm text-gray-300">{c.role}</div>
                  <div className="mt-1 flex gap-0.5 text-[#EDDB90]" aria-label="5/5">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          </div>
        </section>

        {/* MERCADOS */}
        <section className="bg-white py-20 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={TITLE}>{c.marketsTitle}</motion.h2>
            <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
              {c.markets.map((m, i) => (
                <motion.span key={m} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="rounded-full border border-slate-200 px-5 py-2.5 font-medium text-gray-800">
                  {m}
                </motion.span>
              ))}
            </div>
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
