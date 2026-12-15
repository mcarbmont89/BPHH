"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { EU_DOTS, EU_VIEW } from "./europe-dots";

type City = { name: string; lon: number; lat: number };

export const CITIES: City[] = [
  { name: "Madrid", lon: -3.7, lat: 40.4 },
  { name: "Lisboa", lon: -9.14, lat: 38.72 },
  { name: "París", lon: 2.35, lat: 48.86 },
  { name: "Londres", lon: -0.13, lat: 51.5 },
  { name: "Zúrich", lon: 8.54, lat: 47.37 },
  { name: "Berlín", lon: 13.4, lat: 52.52 },
  { name: "Dubái", lon: 55.27, lat: 25.2 },
  { name: "San Francisco", lon: -122.42, lat: 37.77 },
];

const FAR = ["Dubái", "San Francisco", "Londres", "Berlín"];

function proj(lon: number, lat: number) {
  const x = ((lon - EU_VIEW.lon0) * EU_VIEW.k) / EU_VIEW.span * 1000;
  const y = ((EU_VIEW.lat1 - lat) / EU_VIEW.span) * 1000;
  return [x, y] as const;
}

/** Mapa de Europa en puntos, con Madrid como centro y arcos animados hacia cada mercado. */
export default function EuropeMap({ dark = true, labels = true, className = "" }: { dark?: boolean; labels?: boolean; className?: string }) {
  const dots = useMemo(() => EU_DOTS.split(" ").map((p) => p.split(",").map(Number)), []);
  const hub = proj(CITIES[0].lon, CITIES[0].lat);
  const dotColor = dark ? "rgba(154,164,255,0.6)" : "rgba(66,81,240,0.35)";
  const labelColor = dark ? "#E5E7EB" : "#111827";

  return (
    <svg viewBox={`0 0 ${EU_VIEW.w} ${EU_VIEW.h}`} className={className} role="img" aria-label="Mapa con nuestros mercados en Europa, Dubái y San Francisco">
      <defs>
        <radialGradient id="pinGlow">
          <stop offset="0%" stopColor="#EDDB90" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#EDDB90" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arc" x1="0" x2="1">
          <stop offset="0%" stopColor="#EDDB90" />
          <stop offset="100%" stopColor="#7C88FF" />
        </linearGradient>
      </defs>

      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.1} fill={dotColor} />
      ))}

      {CITIES.slice(1).map((c, i) => {
        const [x, y] = proj(c.lon, c.lat);
        const mx = (hub[0] + x) / 2;
        const my = Math.min(hub[1], y) - (Math.abs(x - hub[0]) > 150 ? 120 : 35);
        const d = `M${hub[0]},${hub[1]} Q${mx},${my} ${x},${y}`;
        return (
          <g key={c.name}>
            <motion.path d={d} fill="none" stroke="url(#arc)" strokeWidth={1.6} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4 + i * 0.25, ease: "easeInOut" }} />
            <circle r={3} fill="#EDDB90" opacity={0}>
              <animateMotion dur="2.4s" begin={`${1.6 + i * 0.4}s`} repeatCount="indefinite" path={d} />
              <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" begin={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {CITIES.map((c, i) => {
        const [x, y] = proj(c.lon, c.lat);
        const isHub = i === 0;
        return (
          <motion.g key={c.name} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: isHub ? 0.2 : 1.2 + i * 0.25 }} style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r={isHub ? 24 : 15} fill="url(#pinGlow)" />
            <circle cx={x} cy={y} r={isHub ? 5 : 3.5} fill="#EDDB90" />
            <circle cx={x} cy={y} r={isHub ? 9 : 6} fill="none" stroke="#EDDB90" strokeOpacity={0.6} strokeWidth={2}>
              <animate attributeName="r" values={`${isHub ? 7 : 5};${isHub ? 18 : 13}`} dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.7;0" dur="2.2s" repeatCount="indefinite" />
            </circle>
            {labels && (isHub || FAR.includes(c.name)) && (
              <text x={x + (c.name === "San Francisco" ? 8 : isHub ? -10 : 8)} y={y + (isHub ? 22 : -8)} textAnchor={isHub ? "end" : "start"}
                fill={labelColor} fontSize={isHub ? 17 : 15} fontWeight={700}>
                {c.name}
              </text>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}
