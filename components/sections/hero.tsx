"use client"

import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Sparkles, Zap, Palette } from 'lucide-react'
import { contactData } from '@/data/contact'
import { AnimatedBackground } from '@/components/ui/animated-background'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 }
  }
}

const features = [
  { icon: Sparkles, label: "Uso Exterior 24/7" },
  { icon: Zap, label: "LED Bajo Consumo" },
  { icon: Palette, label: "Diseño Personalizado" },
]

export function Hero() {
  const whatsappUrl = `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(contactData.whatsappMessage)}`

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(255,255,255,0.03), transparent)'
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 70% 80%, rgba(255,255,255,0.02), transparent 50%)'
          }}
        />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-white/70">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Reynosa, Tamaulipas &middot; Desde 2014
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1 
            variants={fadeInUp}
            className="tracking-tight leading-[0.9]"
          >
            <span className="block font-[family-name:var(--font-syne)] text-6xl sm:text-7xl md:text-8xl font-extrabold text-white tracking-[-0.03em] leading-[0.9]">
              ARAN
            </span>
            <span className="block font-[family-name:var(--font-space)] text-sm sm:text-base md:text-lg font-light text-white/50 tracking-[0.25em] uppercase mt-3">
              Anuncios Reynosa
            </span>
            <span className="block font-[family-name:var(--font-syne)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white mt-8">
              Letras 3D y Anuncios Luminosos
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 text-base sm:text-lg font-[family-name:var(--font-space)] font-light text-white/50 max-w-2xl mx-auto leading-relaxed"
          >
            Diseñamos, fabricamos e instalamos anuncios para exteriores e interiores 
            que resisten sol, lluvia y trabajan 24/7 con iluminacion LED de alta eficiencia.
          </motion.p>

          {/* Features */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-4 mt-8"
          >
            {features.map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
              >
                <feature.icon className="w-4 h-4 text-white/60" />
                <span className="text-sm font-[family-name:var(--font-space)] text-white/70">{feature.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all hover:-translate-y-0.5 shadow-2xl shadow-white/10"
            >
              <MessageCircle className="w-5 h-5" />
              Cotizar por WhatsApp
            </a>
            <a
              href="#proyectos"
              className="group flex items-center gap-2 text-white/70 hover:text-white px-8 py-4 rounded-full border border-white/20 hover:border-white/40 transition-all"
            >
              Ver portafolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={fadeInUp}
            className="mt-12 flex items-center justify-center gap-2 text-sm text-white/40"
          >
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-white/60">&#9733;</span>
              ))}
            </div>
            <span>+500 proyectos instalados en Reynosa</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
