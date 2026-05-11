import { Navbar } from "@/components/sections/Navbar"
import { Hero } from "@/components/sections/Hero"
import { StatsBar } from "@/components/sections/StatsBar"
import { Services } from "@/components/sections/Services"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Portfolio } from "@/components/sections/Portfolio"
import { Testimonials } from "@/components/sections/Testimonials"
import { Pricing } from "@/components/sections/Pricing"
import { FAQ } from "@/components/sections/FAQ"
import { CTASection } from "@/components/sections/CTASection"
import { Footer } from "@/components/sections/Footer"
import { WhatsAppButton } from "@/components/ui/WhatsAppButton"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <HowItWorks />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
