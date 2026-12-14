"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n/LanguageContext"

const imageUrls = [
  "/images/recruitment/client-brief.png",
  "/images/recruitment/search-shortlist.png",
  "/images/recruitment/interview-decision.png",
  "/images/recruitment/offer-onboarding.png",
]

export default function RecruitmentTimeline() {
  const { t } = useLanguage()
  const steps = t("recruitment.steps") as unknown as { title: string; description: string }[]
  if (!steps || !Array.isArray(steps)) return null
  return (
    <section className="bg-[#111126] text-white py-20 md:py-28 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-boticPurple/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="relative container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{t("recruitment.title")}</h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <motion.article key={step.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: (index % 2) * 0.12 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-boticPurple/50 hover:bg-white/[0.07]">
              <div className="h-44 bg-cover bg-center opacity-80 transition duration-500 group-hover:scale-[1.03]" style={{ backgroundImage: `url(${imageUrls[index]})` }} aria-hidden="true" />
              <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-t from-[#111126] via-[#111126]/35 to-transparent" />
              <div className="relative p-7 md:p-8 -mt-10">
                <span className="text-5xl font-bold text-white/25 select-none">{(index + 1).toString().padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
