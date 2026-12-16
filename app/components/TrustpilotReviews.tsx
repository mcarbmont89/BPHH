"use client"

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import { useLanguage } from "@/lib/i18n/LanguageContext"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"
import { useRef } from "react"

const TRUSTPILOT_URL = "https://es.trustpilot.com/review/boticpartners.com"
const RATING = 4.5
const TOTAL_REVIEWS = 13

type Review = {
  name: string
  /** Cargo y empresa, p. ej. "CEO, Nanusens". Vacío si no se conoce. */
  company: string
  avatar: string
  rating: number
  /** Fecha de la reseña en Trustpilot. Vacío en testimonios de clientes. */
  date: string
  /** Idioma original de la reseña */
  lang: "es" | "en"
  title?: string
  text: string
  /** Traducción al otro idioma (se marca como traducida) */
  titleT?: string
  textT: string
  /** "cliente" = testimonio de empresa cliente; "trustpilot" = reseña pública de candidato. */
  source: "cliente" | "trustpilot"
}

// Testimonios de clientes (deck de Botic Partners) y una selección de reseñas de Trustpilot.
const reviews: Review[] = [
  {
    name: "Josep Montanyà",
    company: "CEO, Nanusens",
    avatar: "/avatars/josep-montanya.jpg",
    rating: 5,
    date: "",
    text: "We work with Borja exclusively and the results have been exceptional. He analyzes every opportunity in depth, both technically and on a human level, and only brings us what truly fits.",
    lang: "en",
    textT: "Trabajamos con Borja en exclusiva y los resultados han sido excepcionales. Analiza cada oportunidad a fondo, tanto a nivel técnico como humano, y solo nos trae lo que de verdad encaja.",
    source: "cliente",
  },
  {
    name: "Leonardo Soler Rangel",
    company: "Operations, CSP Spain",
    avatar: "/avatars/leonardo-soler.jpg",
    rating: 5,
    date: "",
    text: "The experience was very positive from start to finish. Communication was smooth and follow-up constant. What I value most is the support after the interview, genuine care for the candidate.",
    lang: "en",
    textT: "La experiencia fue muy positiva de principio a fin. La comunicación fue fluida y el seguimiento, constante. Lo que más valoro es el acompañamiento después de la entrevista: un interés real por el candidato.",
    source: "cliente",
  },
  {
    name: "Manu Nair",
    company: "CEO & Founder, Synthara AG",
    avatar: "/avatars/manu-nair.jpg",
    rating: 5,
    date: "",
    text: "Botic Partners has been a trusted partner for Synthara, supporting us in both business development and talent acquisition. Approachable, professional, and always quick to respond.",
    lang: "en",
    textT: "Botic Partners ha sido un socio de confianza para Synthara, apoyándonos tanto en desarrollo de negocio como en captación de talento. Cercanos, profesionales y siempre rápidos en responder.",
    source: "cliente",
  },
  {
    name: "Adrián Menéndez",
    company: "Regional Director, Kronos Group",
    avatar: "/avatars/adrian-menendez.jpg",
    rating: 5,
    date: "",
    text: "Having worked with other headhunting firms, Botic Partners level of service is among the best: detailed candidate reports, fast responses and strong adaptability.",
    lang: "en",
    textT: "Habiendo trabajado con otras firmas de headhunting, el nivel de servicio de Botic Partners está entre los mejores: informes detallados de los candidatos, respuestas rápidas y mucha capacidad de adaptación.",
    source: "cliente",
  },
  {
    name: "Núria Martí",
    company: "Nanusens",
    avatar: "/avatars/nuria.jpeg",
    rating: 5,
    date: "2026-02-04",
    title: "Experiencia de selección excelente",
    text: "Borja es una persona excepcional, un ejemplo de cómo debería gestionarse un proceso de selección. Desde el primer momento supo entender mi perfil y encontrar un encaje perfecto con la empresa.",
    lang: "es",
    titleT: "Excellent recruitment experience",
    textT: "Borja is an exceptional person and an example of how a recruitment process should be managed. From the very first moment he understood my profile and found a perfect match with the company.",
    source: "trustpilot",
  },
  {
    name: "Vicent Rodrigo",
    company: "",
    avatar: "",
    rating: 5,
    date: "2026-06-22",
    title: "Servicio excelente",
    text: "Quiero agradecer a Borja por su profesionalidad y cercanía durante todo el proceso. Desde el primer contacto me explicó la oportunidad de forma clara y estuvo disponible para resolver cualquier duda.",
    lang: "es",
    titleT: "Excellent service",
    textT: "I want to thank Borja for his professionalism and approachability throughout the process. From the first contact he explained the opportunity clearly and was always available to answer any questions.",
    source: "trustpilot",
  },
  {
    name: "Victor Lobo",
    company: "",
    avatar: "",
    rating: 5,
    date: "2026-09-03",
    title: "Headhunting confiable",
    text: "Son serios, profesionales y aseguran la calidad de los perfiles con muchas garantías en el proceso de selección.",
    lang: "es",
    titleT: "Reliable headhunting",
    textT: "They are serious and professional, and they guarantee the quality of the profiles with strong safeguards throughout the recruitment process.",
    source: "trustpilot",
  },
  {
    name: "Ana",
    company: "",
    avatar: "",
    rating: 5,
    date: "2026-09-23",
    title: "Muy contenta con la atención",
    text: "Muy contenta con la atención de Borja, gracias a él conseguí una entrevista en una buena empresa. Además te facilita mucha información y consejos de cara a la entrevista y hace seguimiento de cómo va el proceso de contratación.",
    lang: "es",
    titleT: "Very happy with the support",
    textT: "Very happy with Borja's support. Thanks to him I got an interview at a great company. He also gives you plenty of information and advice for the interview and keeps you updated on how the hiring process is going.",
    source: "trustpilot",
  },
  {
    name: "Rebeca Ayuso Álvarez",
    company: "KPMG España",
    avatar: "/avatars/ayuso.jpeg",
    rating: 5,
    date: "2026-03-10",
    title: "Todo ha ido muy bien",
    text: "Todo ha ido muy bien. Borja me ha aportado la cercanía y seguimiento que se requiere en un momento de cambio.",
    lang: "es",
    titleT: "Everything went very well",
    textT: "Everything went very well. Borja gave me the closeness and follow-up you need at a time of change.",
    source: "trustpilot",
  },
  {
    name: "Franco Ferrari",
    company: "",
    avatar: "",
    rating: 5,
    date: "2026-07-27",
    title: "Todo perfecto",
    text: "Borja es muy profesional, ayudó mucho a que el proceso de selección sea simple, fácil y rápido. En todo momento hizo seguimiento y respondió mis preguntas.",
    lang: "es",
    titleT: "All perfect",
    textT: "Borja is very professional and helped make the recruitment process simple, easy and fast. He followed up at every stage and answered all my questions.",
    source: "trustpilot",
  },
  {
    name: "Vanessa Moya",
    company: "",
    avatar: "",
    rating: 5,
    date: "2026-04-13",
    title: "Muy complacida",
    text: "Desde que me contactaron, ha sido un proceso sencillo. Lograron involucrarme en la selección de una empresa que tiene mis valores y me siento muy complacida desde el primer contacto.",
    lang: "es",
    titleT: "Very pleased",
    textT: "From the moment they contacted me, it has been a simple process. They got me involved in the selection process of a company that shares my values, and I have been very pleased since the first contact.",
    source: "trustpilot",
  },
]

// Reseña destacada en grande (índice dentro de `reviews`)
const FEATURED = 0

const STAR = "M10 1l2.39 5.26 5.61.49-4.2 3.76 1.3 5.49L10 13.27l-5.1 2.73 1.3-5.49L2 6.75l5.61-.49z"

function view(r: Review, en: boolean) {
  const translated = r.lang !== (en ? "en" : "es")
  return {
    title: translated ? r.titleT : r.title,
    text: translated ? r.textT : r.text,
    translated,
    date: r.date
      ? new Date(`${r.date}T12:00:00`).toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" })
      : "",
  }
}

function TranslatedNote({ en }: { en: boolean }) {
  return <p className="mt-2 text-[11px] italic text-gray-400">{en ? "Translated from Spanish" : "Traducido del inglés"}</p>
}

function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <defs>
              <clipPath id={`tp-${size}-${i}-${Math.round(fill * 100)}`}>
                <rect x="0" y="0" width={20 * fill} height="20" />
              </clipPath>
            </defs>
            <path d={STAR} fill="#dcdce6" />
            <path d={STAR} fill="#00b67a" clipPath={`url(#tp-${size}-${i}-${Math.round(fill * 100)})`} />
          </svg>
        )
      })}
    </div>
  )
}

function SourceTag({ source, en }: { source: Review["source"]; en: boolean }) {
  if (source === "trustpilot") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#00b67a]/10 px-2.5 py-1 text-[11px] font-semibold text-[#00805a]">
        <svg width="11" height="11" viewBox="0 0 20 20" aria-hidden="true"><path d={STAR} fill="#00b67a" /></svg>
        Trustpilot
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-boticPurple/10 px-2.5 py-1 text-[11px] font-semibold text-boticPurple">
      {en ? "Client" : "Cliente"}
    </span>
  )
}

function Avatar({ name, avatar, size = 40 }: { name: string; avatar: string; size?: number }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  if (avatar) {
    return (
      <div className="relative rounded-full overflow-hidden flex-shrink-0" style={{ width: size, height: size }}>
        <Image src={avatar} alt={name} fill sizes={`${size}px`} className="object-cover" />
      </div>
    )
  }
  return (
    <div
      className="rounded-full bg-boticPurple/10 flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <span className="text-sm font-semibold text-boticPurple">{initials}</span>
    </div>
  )
}

function Author({ review, size = 40, en }: { review: Review; size?: number; en: boolean }) {
  const date = view(review, en).date
  return (
    <div className="flex items-center gap-3">
      <Avatar name={review.name} avatar={review.avatar} size={size} />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">{review.name}</p>
        <p className="text-xs text-gray-500 truncate">
          {review.company && <span className="text-boticPurple font-medium">{review.company}</span>}
          {review.company && date && " · "}
          {date}
        </p>
      </div>
    </div>
  )
}

export default function TrustpilotReviews() {
  const { language } = useLanguage()
  const en = language === "en"

  const plugin = useRef(Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true }))
  const featured = reviews[FEATURED]
  const rest = reviews.filter((_, i) => i !== FEATURED)
  const ratingLabel = RATING.toLocaleString(en ? "en-GB" : "es-ES", { minimumFractionDigits: 1 })

  return (
    <section id="resenas" className="py-16 md:py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mb-8 md:mb-10">
          <h2 className="text-center text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
            {en ? "What clients and candidates say" : "Lo que dicen clientes y candidatos"}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Nota de Trustpilot */}
          <a
            href={TRUSTPILOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-3xl bg-[#1A1A2E] p-7 text-white transition hover:-translate-y-0.5 sm:col-span-2 lg:col-span-4 lg:p-9"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d={STAR} fill="#00b67a" /></svg>
              Trustpilot
            </div>
            <div className="mt-8">
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-bold leading-none md:text-7xl">{ratingLabel}</span>
                <span className="text-lg text-white/60">/ 5</span>
              </div>
              <div className="mt-4"><Stars rating={RATING} size={26} /></div>
              <p className="mt-3 text-sm text-white/70">
                {en ? `${TOTAL_REVIEWS} verified reviews` : `${TOTAL_REVIEWS} reseñas verificadas`}
              </p>
            </div>
            <span className="mt-8 text-sm font-semibold text-[#00b67a] group-hover:underline">
              {en ? "See all reviews →" : "Ver todas las reseñas →"}
            </span>
          </a>

          {/* Reseña destacada */}
          <figure className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-gray-50 p-7 sm:col-span-2 lg:col-span-8 lg:p-10">
            <div>
              <div className="flex items-center justify-between gap-3">
                <Stars rating={featured.rating} size={22} />
                <SourceTag source={featured.source} en={en} />
              </div>
              <blockquote className="mt-5 text-xl font-medium leading-relaxed text-gray-900 md:text-2xl lg:text-[1.7rem] lg:leading-snug">
                “{view(featured, en).text}”
              </blockquote>
              {view(featured, en).translated && <TranslatedNote en={en} />}
            </div>
            <figcaption className="mt-8">
              <Author review={featured} size={48} en={en} />
            </figcaption>
          </figure>

        </div>

        {/* Resto de reseñas en carrusel */}
        <Carousel opts={{ align: "start", loop: true }} plugins={[plugin.current]} className="mt-5">
          <CarouselContent className="-ml-4 lg:-ml-5">
            {rest.map((review, i) => (
              <CarouselItem key={i} className="pl-4 sm:basis-1/2 lg:basis-1/3 lg:pl-5 ">
                <figure className="flex h-full flex-col gap-4 rounded-3xl border border-gray-200 bg-white p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Stars rating={review.rating} />
                    <SourceTag source={review.source} en={en} />
                  </div>
                  {view(review, en).title && <p className="font-semibold text-gray-900">{view(review, en).title}</p>}
                  <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-gray-700">
                    “{view(review, en).text}”
                    {view(review, en).translated && <TranslatedNote en={en} />}
                  </blockquote>
                  <figcaption className="border-t border-gray-100 pt-4">
                    <Author review={review} en={en} />
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}
