"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Brain, Users, CheckCircle, Zap } from "lucide-react"
import LeadForm from "./LeadForm"
import { useLanguage } from "@/lib/i18n/LanguageContext"

// Particle animation points
const particlePoints = Array.from({ length: 20 }, () => ({
  x: Math.random() * 100 + 50,
  y: Math.random() * 300 + 50,
  size: Math.random() * 6 + 3,
  opacity: Math.random() * 0.7 + 0.3,
}))

export default function ContactForm() {
  const { t } = useLanguage()
  const [animateParticles, setAnimateParticles] = useState(true)

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl border border-primary/15 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left side - Form */}
            <div className="p-6 sm:p-8 md:p-10 grid place-items-center order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-full max-w-md mx-auto lg:max-w-full"
              >
                <h2 className="mb-4 text-center lg:text-left text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                  {t("contact.title")}
                </h2>
                <p className="text-gray-600 mb-6 text-sm sm:text-base text-center lg:text-left">
                  {t("contact.subtitle")}
                </p>

                <LeadForm source="home" />
              </motion.div>
            </div>

            {/* Right side - Animated visual */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/30 p-6 sm:p-8 md:p-10 relative overflow-hidden order-1 lg:order-2">
              {/* Animated benefits */}
              <div className="relative z-10 h-full flex flex-col justify-center">
                <motion.h3
                  className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center lg:text-left"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {t("contact.whyPartnerWithUs")}
                </motion.h3>

                <div className="space-y-4 sm:space-y-6 max-w-md mx-auto lg:mx-0">
                  {[
                    { icon: Zap, text: t("contact.aiTalentMatching") },
                    { icon: Brain, text: t("contact.reduceTimeToHire") },
                    { icon: CheckCircle, text: t("contact.accessToTalent") },
                    { icon: Users, text: t("contact.retentionRate") },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start"
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    >
                      <motion.div
                        className="p-1.5 sm:p-2 rounded-full bg-white/80 mr-3 flex-shrink-0"
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{ duration: 3, delay: index * 0.5, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                      </motion.div>
                      <p className="text-sm sm:text-base text-gray-800">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}