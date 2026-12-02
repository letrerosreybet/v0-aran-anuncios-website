import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { SiteShell } from "@/components/layout/site-shell"
import { Hero } from "@/components/sections/hero"
import { Stats } from "@/components/sections/stats"
import { Services } from "@/components/sections/services"
import { Process } from "@/components/sections/process"
import { WhyUs } from "@/components/sections/why-us"
import { Portfolio } from "@/components/sections/portfolio"
import { Testimonials } from "@/components/sections/testimonials"
import { Pricing } from "@/components/sections/pricing"
import { Contact } from "@/components/sections/contact"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { Chatbot } from "@/components/chatbot/chatbot"

export default function Home() {
  return (
    <SiteShell>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Process />
      <WhyUs />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <Chatbot />
    </SiteShell>
  )
}
