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
    sub: "Inversores, compradores, socios tecnológicos y alianzas en Europa, Dubái y San Francisco. Un programa confidencial, a medida y acelerado con IA.",
    cta: "Cuéntanos qué buscas",
    lookTitle: "Qué buscamos para ti",
    look: ["Inversores", "Compradores", "Socios tecnológicos", "Alianzas estratégicas", "Proveedores", "Clientes"],
    lookDesc: [
      "Capital y socios financieros para tu siguiente fase.",
      "Empresas interesadas en adquirir o integrar tu negocio.",
      "Tecnología y equipos que aceleran tu producto.",
      "Acuerdos que abren nuevos mercados y canales.",
      "Una cadena de suministro fiable para crecer.",
      "Las empresas que necesitan lo que haces.",
    ],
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
    markets: ["España", "Portugal", "Francia", "Alemania", "Suiza", "Reino Unido", "Dubái (EAU)", "San Francisco (EE. UU.)"],
    contactTitle: "Hablemos de tu próximo movimiento",
    contactSub: "Cuéntanos qué buscas y te respondemos en menos de 24 horas.",
    contactBtn: "Escríbenos",
    floating: ["Mapeo del mercado", "Contacto con la dirección", "Primera reunión"],
    bandItems: [["5", "pasos, de la estrategia al cierre"], ["8", "mercados, de San Francisco a Dubái"], ["100 %", "confidencial"]],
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
    lookDesc: [
      "Capital and financial partners for your next stage.",
      "Companies interested in acquiring or integrating your business.",
      "Technology and teams that accelerate your product.",
      "Agreements that open new markets and channels.",
      "A reliable supply chain to grow.",
      "The companies that need what you do.",
    ],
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
    markets: ["Spain", "Portugal", "France", "Germany", "Switzerland", "UK", "Dubai (UAE)", "San Francisco (USA)"],
    contactTitle: "Let's talk about your next move",
    contactSub: "Tell us what you are looking for and we will reply within 24 hours.",
    contactBtn: "Email us",
    floating: ["Market mapping", "C-level outreach", "First meeting"],
    bandItems: [["5", "steps, from strategy to closing"], ["8", "markets, from San Francisco to Dubai"], ["100%", "confidential"]],
    lookSub: "You define the kind of partner. We find them and open the conversation.",
  },
};

const lookIcons = [Banknote, Building2, Cpu, Handshake, Truck, Users];
// Fotos de Unsplash (licencia libre para uso comercial)
const lookPhotos = [
  "photo-1542744173-8e7e53415bb0",
  "photo-1758519288905-38b7b00c1023",
  "photo-1581091226033-d5c48150dbaa",
  "photo-1521791136064-7986c2920216",
  "photo-1586528116022-aeda1613c63d",
  "photo-1600880292203-757bb62b4baf",
];
const unsplash = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * 1.2)}&q=75`;
const whyIcons = [Lock, Radar, UserCheck];
const stepIcons = [Target, Search, PhoneCall, FileText, HeartHandshake];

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
          <div className="relative container mx-auto px-4 pb-10 pt-20 md:pt-28">
            <div>
              <h1 className="mx-auto max-w-4xl text-center text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl xl:text-7xl">
                {[c.h1a, c.h1b].map((line, i) => (
                  <motion.span key={line} className="block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}>
                    {i === 1 ? <span className="text-[#9AA4FF]">{line}</span> : line}{i === 0 ? " " : null}
                  </motion.span>
                ))}
              </h1>
              <div className="text-center"><motion.a href="#contacto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }}
                className="group mt-10 inline-flex items-center gap-2 rounded-full bg-boticPurple px-7 py-3.5 font-semibold text-white shadow-lg shadow-boticPurple/30 transition hover:bg-[#5562ff]">
                {c.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </motion.a></div>
            </div>

            <div className="mx-auto mt-12 grid max-w-7xl items-center gap-10 lg:grid-cols-[220px_1fr]">
              <div className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-white/10">
                {c.bandItems.map(([n, l], i) => (
                  <motion.div key={l} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="border-l-2 border-[#EDDB90] pl-4 text-left lg:border-l-0 lg:py-6 lg:pl-0">
                    <div className="text-3xl font-bold text-[#EDDB90] md:text-5xl">{n}</div>
                    <div className="mt-1 text-sm leading-snug text-gray-300 md:text-base">{l}</div>
                  </motion.div>
                ))}
              </div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }}
              className="relative">
              <EuropeMap className="w-full drop-shadow-[0_0_40px_rgba(66,81,240,0.25)]" />
            </motion.div>
            </div>
          </div>

        </section>

        {/* QUÉ BUSCAMOS: bento */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-4">
            <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={`text-center ${TITLE}`}>{c.lookTitle}</motion.h2>
            <motion.p {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">{c.lookSub}</motion.p>
            <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.look.map((item, i) => {
                const Icon = lookIcons[i];
                return (
                  <motion.article key={item}
                    initial={{ opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    style={{ aspectRatio: "4 / 5" }}
                    className="group relative overflow-hidden rounded-3xl bg-[#1A1A2E] shadow-lg shadow-slate-900/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplash(lookPhotos[i], 640)} srcSet={`${unsplash(lookPhotos[i], 480)} 480w, ${unsplash(lookPhotos[i], 800)} 800w`}
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" alt="" loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f24] via-[#1A1A2E]/40 to-transparent transition duration-500 group-hover:via-[#1A1A2E]/60" />
                    <div className="absolute inset-0 bg-boticPurple/0 mix-blend-multiply transition duration-500 group-hover:bg-boticPurple/20" />
                    <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition duration-300 group-hover:bg-[#EDDB90] group-hover:text-[#1A1A2E]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <h3 className="text-2xl font-bold">{item}</h3>
                      <p className="mt-2 max-h-24 text-sm leading-relaxed text-gray-200 transition-all duration-500 lg:max-h-0 lg:translate-y-2 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                        {c.lookDesc[i]}
                      </p>
                      <span className="mt-4 block h-0.5 w-10 bg-[#EDDB90] transition-all duration-500 group-hover:w-24" />
                    </div>
                  </motion.article>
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
                <blockquote className="mt-4 text-xl font-medium leading-relaxed md:text-2xl">“{c.quote}”</blockquote>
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
          <div className="container mx-auto px-4 text-center">
            <div>
              <motion.h2 {...fadeUp} transition={{ duration: 0.5 }} className={TITLE}>{c.marketsTitle}</motion.h2>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {c.markets.map((m, i) => (
                  <motion.span key={m} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2.5 font-medium text-gray-800 shadow-sm">
                    {m}
                  </motion.span>
                ))}
              </div>
            </div>
            <motion.div {...fadeUp} transition={{ duration: 0.7 }} className="mx-auto mt-12 max-w-6xl">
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
