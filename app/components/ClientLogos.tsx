"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { CLIENTES, type Cliente } from "@/lib/clientes-videos";

/**
 * Marquesina de logos de clientes, con el mismo formato que cadencia.es:
 * franja blanca a todo el ancho, dos filas que se mueven en sentidos
 * opuestos, logos en monocromo azul marino que pasan a color al pasar el ratón.
 * Los clientes se editan en lib/clientes-videos.ts.
 */

const ESPACIO = 72; // separación entre logos en px (como en cadencia.es)
const VELOCIDAD = 59; // px por segundo, la de cadencia.es
const COPIAS = 4; // número par: la animación desplaza la mitad de la pista

function anchoFila(fila: Cliente[]) {
  return fila.reduce((total, c) => total + (c.ancho ?? 90) + ESPACIO, 0);
}

function Logo({ cliente, oculto }: { cliente: Cliente; oculto: boolean }) {
  const alto = cliente.alto ?? 26;
  const ancho = cliente.ancho;
  return (
    <span className="botic-proof-item" aria-hidden={oculto || undefined} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto", marginRight: 72, position: "relative" }}>
      {cliente.logo ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="botic-proof-mono"
            src={cliente.logo}
            alt={oculto ? "" : cliente.nombre}
            width={ancho}
            height={alto}
            style={{ height: alto, width: ancho ?? "auto" }}
            loading="lazy"
            decoding="async"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="botic-proof-color"
            src={cliente.logo}
            alt=""
            aria-hidden="true"
            width={ancho}
            height={alto}
            style={{ height: alto, width: ancho ?? "auto" }}
            loading="lazy"
            decoding="async"
          />
        </>
      ) : (
        <span className="text-base font-bold uppercase tracking-wide text-[#101B3D]/55">{cliente.nombre}</span>
      )}
    </span>
  );
}

function Fila({ fila, inversa, duracion }: { fila: Cliente[]; inversa?: boolean; duracion: number }) {
  return (
    <div className="botic-proof-row" style={{ overflow: "hidden", width: "100%" }}>
      <div
        className={`botic-proof-track${inversa ? " botic-proof-rev" : ""}`}
        style={{ animationDuration: `${duracion}s`, display: "flex", alignItems: "center", width: "max-content", animationName: "botic-scroll-logos", animationTimingFunction: "linear", animationIterationCount: "infinite", animationDirection: inversa ? "reverse" : "normal" }}
      >
        {Array.from({ length: COPIAS }).flatMap((_, copia) =>
          fila.map((cliente, i) => (
            <Logo key={`${copia}-${i}-${cliente.nombre}`} cliente={cliente} oculto={copia > 0} />
          )),
        )}
      </div>
    </div>
  );
}

export default function ClientLogos() {
  const { t } = useLanguage();
  const clientes = CLIENTES.filter((c) => !c.esEjemplo);
  if (clientes.length === 0) return null;

  // Reparte los clientes en dos filas, alternando, como en cadencia.es.
  const filas = [clientes.filter((_, i) => i % 2 === 0), clientes.filter((_, i) => i % 2 === 1)].filter(
    (f) => f.length > 0,
  );
  // Misma velocidad que cadencia.es; la segunda fila va algo más rápida (62 s / 54 s).
  const duraciones = filas.map((f, i) =>
    Math.round(((anchoFila(f) * COPIAS) / 2 / VELOCIDAD) * (i === 1 ? 54 / 62 : 1)),
  );

  return (
    <section id="clientes" className="botic-proof scroll-mt-20 bg-gray-50"><style>{`@keyframes botic-scroll-logos{from{transform:translateX(0)}to{transform:translateX(-50%)}} .botic-proof-color{position:absolute;opacity:0} .botic-proof-item:hover .botic-proof-color{opacity:1} .botic-proof-mono{filter:grayscale(1);opacity:.55} @media (prefers-reduced-motion: reduce){.botic-proof-track{animation:none!important}}`}</style>
      <div className="botic-proof-inner w-full">
        <div className="container mx-auto px-4">
          <h2 style={{ maxWidth: "none" }} className="botic-proof-title mx-auto w-full text-center text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
            {t("clientesVideos.title")}
          </h2>
        </div>
        <div className="botic-proof-box" style={{ overflow: "hidden", height: 180, display: "flex", alignItems: "center", background: "#fff", width: "100%", borderRadius: 0, borderLeft: "none", borderRight: "none" }}>
          <div
            className="botic-proof-rows" style={{ display: "flex", flexDirection: "column", gap: 26, width: "100%" }}
            role="img"
            aria-label={`${t("clientesVideos.title")}: ${clientes.map((c) => c.nombre).join(", ")}`}
          >
            {filas.map((fila, i) => (
              <Fila key={i} fila={fila} inversa={i === 1} duracion={duraciones[i]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
