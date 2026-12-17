"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { openContact } from "./LeadForm";

const img = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * 1.5)}&q=75`;

const industries = [
  { titleKey: "industries.software.title", descriptionKey: "industries.software.description", photo: "photo-1677442135703-1787eea5ce01", slug: "Software" },
  { titleKey: "industries.hardware.title", descriptionKey: "industries.hardware.description", photo: "photo-1460925895917-afdab827c52f", slug: "Hardware" },
  { titleKey: "industries.construction.title", descriptionKey: "industries.construction.description", photo: "photo-1541888946425-d81bb19240f5", slug: "Construction" },
  { titleKey: "industries.logistics.title", descriptionKey: "industries.logistics.description", photo: "photo-1584169417032-d34e8d805e8b", slug: "Energy" },
];

// Abanico tipo libro: cada tarjeta ligeramente girada y montada sobre la anterior
const fan = [
  { rotate: -7, y: 18 },
  { rotate: -2.5, y: 4 },
  { rotate: 2.5, y: 4 },
  { rotate: 7, y: 18 },
];

export default function Industries() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="industries" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">{t("industries.title")}</h2>
        </div>

        {/* Escritorio: tarjetas superpuestas en abanico */}
        <div className="hidden md:flex justify-center items-start pb-10 pt-4" onMouseLeave={() => setActive(null)}>
          {industries.map((ind, i) => {
            const isActive = active === i;
            const spread = active === null ? 0 : i < active ? -28 : i > active ? 28 : 0;
            return (
              <a
                key={ind.slug}
                href={`/careers?industry=${ind.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative block shrink-0 overflow-hidden rounded-[28px] shadow-2xl ring-1 ring-black/10 transition-all duration-500 ease-out"
                style={{
                  width: 320,
                  height: 480,
                  marginLeft: i === 0 ? 0 : -48,
                  zIndex: isActive ? 50 : 10 + i,
                  transform: isActive
                    ? "translateY(-18px) rotate(0deg) scale(1.05)"
                    : `translateX(${spread}px) translateY(${fan[i].y}px) rotate(${fan[i].rotate}deg)`,
                  transformOrigin: "bottom center",
                }}
              >
                <Card ind={ind} t={t} padRight={i < industries.length - 1} />
              </a>
            );
          })}
        </div>

        {/* Móvil: tarjetas verticales deslizables */}
        <div className="md:hidden -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
          {industries.map((ind) => (
            <a
              key={ind.slug}
              href={`/careers?industry=${ind.slug}`}
              className="relative block shrink-0 snap-center overflow-hidden rounded-[28px] shadow-xl"
              style={{ width: "78vw", height: 440 }}
            >
              <Card ind={ind} t={t} />
            </a>
          ))}
        </div>

        <ExecutiveSearch />
      </div>
    </section>
  );
}

function Card({ ind, t, padRight = false }: { ind: (typeof industries)[number]; t: (k: string) => string; padRight?: boolean }) {
  return (
    <>
      <img
        src={img(ind.photo, 600)}
        srcSet={`${img(ind.photo, 400)} 400w, ${img(ind.photo, 700)} 700w`}
        sizes="300px"
        alt={t(ind.titleKey)}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,14,30,0.15) 0%, rgba(10,14,30,0.35) 40%, rgba(10,14,30,0.92) 100%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 p-7 text-white" style={padRight ? { paddingRight: 64 } : undefined}>
        <h3 className="text-2xl font-bold leading-tight mb-3">{t(ind.titleKey)}</h3>
        <p className="text-sm leading-relaxed text-white/80 mb-6">{t(ind.descriptionKey)}</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold border-b border-white/60 pb-1">
          {t("industries.exploreOpportunities")} <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </>
  );
}

const ROLES_ES = ["CEO", "CFO", "CTO", "COO", "CMO", "Director General", "Consejero"];
const ROLES_EN = ["CEO", "CFO", "CTO", "COO", "CMO", "Managing Director", "Board Member"];

function ExecutiveSearch() {
  const { language } = useLanguage();
  const es = language === "es";
  const roles = es ? ROLES_ES : ROLES_EN;
  const n = roles.length;
  const all = [...roles, roles[0]];
  let frames = "";
  for (let i = 0; i < n; i++) {
    frames += `${((i / n) * 100).toFixed(2)}%,${(((i + 0.8) / n) * 100).toFixed(2)}%{transform:translateY(-${(i * 1.4).toFixed(1)}em)}`;
  }
  frames += `100%{transform:translateY(-${(n * 1.4).toFixed(1)}em)}`;

  return (
    <div
      className="mt-6 md:mt-2 mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      style={{
        maxWidth: 980,
        padding: "26px 32px",
        borderRadius: 24,
        background: "linear-gradient(120deg,#0b0f1c,#1a1f2e)",
        boxShadow: "0 20px 40px -15px rgba(0,0,0,.4)",
      }}
    >
      <style>{`@keyframes exShine{0%{background-position:200% 0}100%{background-position:-200% 0}}
@keyframes exRoll{${frames}}
@keyframes exPulse{0%,100%{box-shadow:0 0 0 0 rgba(201,169,97,.5)}50%{box-shadow:0 0 0 10px rgba(201,169,97,0)}}`}</style>
      <div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 800,
            lineHeight: 1.1,
            background: "linear-gradient(90deg,#C9A961 0%,#F3E2B3 25%,#C9A961 50%,#F3E2B3 75%,#C9A961 100%)",
            backgroundSize: "200% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            animation: "exShine 4s linear infinite",
          }}
        >
          Executive Search
        </div>
        <div style={{ marginTop: 8, fontSize: 16, color: "rgba(255,255,255,.75)" }}>
          {es
            ? "En cualquier sector y con total confidencialidad, encontramos a tu próximo"
            : "Across every sector, in full confidence, we find your next"}
        </div>
        <span style={{ display: "block", height: "1.4em", overflow: "hidden", fontSize: 26, marginTop: 4 }} aria-label={roles.join(", ")}>
          <span style={{ display: "flex", flexDirection: "column", animation: `exRoll ${n * 2}s cubic-bezier(.7,0,.3,1) infinite` }}>
            {all.map((r, i) => (
              <span key={i} style={{ height: "1.4em", lineHeight: "1.4em", fontWeight: 800, color: "#fff", whiteSpace: "nowrap" }}>
                {r}
              </span>
            ))}
          </span>
        </span>
      </div>
      <a
        href="#contact"
        onClick={(e) => { e.preventDefault(); openContact("executive"); }}
        className="self-start md:self-auto"
        style={{
          flexShrink: 0,
          background: "#C9A961",
          color: "#0b0f1c",
          fontWeight: 700,
          fontSize: 15,
          padding: "13px 22px",
          borderRadius: 999,
          animation: "exPulse 2.4s ease-in-out infinite",
        }}
      >
        {es ? "Hablemos →" : "Let's talk →"}
      </a>
    </div>
  );
}
