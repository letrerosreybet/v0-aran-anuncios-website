"use client"

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { contactData } from '@/data/contact'

export function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(contactData.whatsappMessage)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.3 }}
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="Contactar por WhatsApp"
    >
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse opacity-40" />
      
      {/* Button */}
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform">
        <MessageCircle className="w-6 h-6 text-white" />
      </div>

      {/* Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="px-3 py-2 rounded-lg bg-white text-black text-sm font-medium whitespace-nowrap shadow-lg">
          Escribenos!
        </div>
      </div>
    </motion.a>
  )
}
