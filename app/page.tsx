"use client"

import { Header } from "@/app/components/Header"
import Hero from "./components/Hero"
import PaisesPresencia from "./components/PaisesPresencia"
import Footer from "./components/Footer"
// import Chatbot from "./components/Chatbot"
import Industries from "./components/Industries"
import PartnershipsSection from "./components/PartnershipsSection"
import PartnershipsVideo from "./components/PartnershipsVideo"
import ContactForm from "./components/ContactForm"
import CoreServicesSection from "./components/CoreServicesSection"
import RecruitmentTimeline from "./components/RecruitmentTimeline"
import AboutUs from "./components/AboutUs"
import TalentDemoBanner from "./components/banerTalent"
import TrustpilotReviews from "./components/TrustpilotReviews"
import ClientesVideos from "./components/ClientesVideos"
import ClientLogos from "./components/ClientLogos"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="pt-[64px] bg-[#1A1A2E]">
        <Hero />
        <PaisesPresencia />
        <ClientesVideos />
        <TrustpilotReviews />
        <ClientLogos />
        <section id="services" className="scroll-mt-20">
          <CoreServicesSection />
          <TalentDemoBanner />
        </section>
        <section id="process" className="scroll-mt-20">
          <RecruitmentTimeline />
        </section>
          <section id="industries" className="scroll-mt-20">
          <Industries />
        </section>
<PartnershipsSection />
        <PartnershipsVideo />
        <AboutUs/>
        <ContactForm />
      </main>                                                                                                        
      <Footer />
      {/* <Chatbot /> */}
    </div>
  )
}
