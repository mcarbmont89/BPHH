"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/i18n/LanguageContext"
import { openContact } from "./LeadForm"

/** Botón fijo «Hablemos» en móvil: aparece al bajar y se oculta al llegar al contacto. */
export default function FloatingContact() {
  const { language } = useLanguage()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact")
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.9 : false
      setShow(window.scrollY > 500 && !atContact)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => openContact()}
      aria-label={language === "es" ? "Hablemos" : "Let's talk"}
      className="md:hidden fixed z-50 inline-flex items-center gap-2 rounded-full font-semibold shadow-xl transition-all duration-300"
      style={{
        right: 16,
        bottom: 16,
        padding: "14px 20px",
        background: "#0b0f1c",
        color: "#fff",
        border: "1px solid rgba(201,169,97,.6)",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(20px)",
        pointerEvents: show ? "auto" : "none",
      }}
    >
      <MessageCircle className="h-5 w-5" style={{ color: "#C9A961" }} />
      {language === "es" ? "Hablemos" : "Let's talk"}
    </button>
  )
}
