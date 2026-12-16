"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n/LanguageContext"
import { EmailOptionsModal } from "./EmailOptionsModal"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import Threads from "./backgrounds/Threads/Threads"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { ArrowRight, ArrowDown } from "lucide-react"
import PresenceMap from "./PresenceMap"

interface JobPosition {
  title: string
  description: string
  scores: {
    general: number
    technical: number
    teamFit: number
  }
}

export default function Hero() {
  const { t } = useLanguage()
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)
  const [emailSubject, setEmailSubject] = useState("")
  const [currentJobIndex, setCurrentJobIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [threadsMounted, setThreadsMounted] = useState(false)

  // Sample job positions - you can replace these with your actual job data
  const jobPositions: JobPosition[] = [
    {
      title: "Senior Frontend Developer",
      description: t("home.hero.jobDescription"),
      scores: {
        general: 88.0,
        technical: 83.0,
        teamFit: 87.0
      }
    },
    {
      title: "Full Stack Engineer",
      description: "Looking for a versatile developer with experience in modern web technologies.",
      scores: {
        general: 92.0,
        technical: 94.0,
        teamFit: 89.0
      }
    },
    {
      title: "DevOps Specialist",
      description: "Join our team to optimize deployment pipelines and cloud infrastructure.",
      scores: {
        general: 85.0,
        technical: 90.0,
        teamFit: 88.0
      }
    }
  ]

  // Rotate through job positions
  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      
      // Wait for fade out before changing job
      setTimeout(() => {
        setCurrentJobIndex((prevIndex) => 
          prevIndex === jobPositions.length - 1 ? 0 : prevIndex + 1
        )
        setIsVisible(true)
      }, 500) // Match this with the transition duration
      
    }, 5000) // Change job every 5 seconds

    return () => clearInterval(interval)
  }, [jobPositions.length])

  useEffect(() => {
    const id = requestAnimationFrame(() => setThreadsMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const currentJob = jobPositions[currentJobIndex]

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden text-white bg-[#1A1A2E]">
      {" "}
      {/* Added a fallback background color matching the screenshot */}
      {/* <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover -z-10">
        <source src="/hero-background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video> */}
      <div className={`absolute inset-0 z-0 transition-opacity duration-700 ${threadsMounted ? "opacity-100" : "opacity-0"}`}>
        <Threads amplitude={0.2} className="w-full h-full object-cover -mt-4 md:mt-0" />
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#1A1A2E]/95 via-black/75 to-[#4251f0]/35" />
      <div className="relative z-10 container mx-auto px-4 grid md:grid-cols-2 gap-10 lg:gap-16 items-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-10 text-center md:text-left"
        >
          <h1 className="font-bold tracking-tight" style={{ fontSize: "clamp(2.8rem, 5vw, 4.8rem)", lineHeight: 1, letterSpacing: "-0.03em", margin: 0 }}>
            {(() => {
              const words = t("home.hero.title").split(" ")
              const cut = Math.max(1, words.length - 2)
              return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")].map((line, i) => (
                <motion.span key={i} className="block whitespace-nowrap"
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
              ))
            })()}
          </h1>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-boticPurple px-7 py-3.5 font-semibold text-white shadow-lg shadow-boticPurple/40 transition hover:-translate-y-0.5 hover:bg-boticPurple/90 focus:outline-none focus:ring-2 focus:ring-white/70"
            >
              {t("home.hero.ctaPrimary")} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#core-services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/70"
            >
              {t("home.hero.ctaSecondary")} <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
        <motion.div className="mb-8 md:mb-0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
          <PresenceMap />
        </motion.div>
      </div>
      <EmailOptionsModal isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} subject={emailSubject} />
    </section>
  )
}
