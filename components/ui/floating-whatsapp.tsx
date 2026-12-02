"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

export function FloatingWhatsApp() {
  const { data } = useSiteData()
  const whatsappUrl = `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(
    data.brand.whatsappMessage,
  )}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.35 }}
      className="group fixed bottom-5 right-5 z-50 sm:right-6"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
      <span className="absolute inset-0 animate-pulse rounded-full bg-[#25D366] opacity-30" />
      <div className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_35px_rgba(37,211,102,0.35)] transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="h-5.5 w-5.5 text-white" />
      </div>
      <div className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100">
        <div className="whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-medium text-black shadow-lg">
          Escríbenos
        </div>
      </div>
    </motion.a>
  )
}
