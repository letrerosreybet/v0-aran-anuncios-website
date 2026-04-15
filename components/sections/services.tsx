"use client"

import { motion } from 'framer-motion'
import { Zap, Type, Circle, Monitor, Activity, Square, ArrowRight } from 'lucide-react'
import { services } from '@/data/services'

const iconMap: { [key: string]: React.ElementType } = {
  Zap, Type, Circle, Monitor, Activity, Square
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

export function Services() {
  return (
    <section id="servicios" className="relative py-24 lg:py-32 bg-black">
      {/* Background accent */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.02), transparent 50%)'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-space)] text-xs uppercase tracking-widest text-white/50">Nuestros Servicios</span>
          <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Tipos de anuncios que fabricamos
          </h2>
          <p className="mt-4 font-[family-name:var(--font-space)] text-white/50 max-w-2xl mx-auto">
            Cada proyecto es unico. Ofrecemos soluciones personalizadas para que tu negocio destaque de dia y de noche.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className="group relative p-8 rounded-2xl bg-[#111111] border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                  {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>

                {/* Divider */}
                <div className="w-8 h-px bg-white/20 mb-4" />

                {/* Description */}
                <p className="font-[family-name:var(--font-space)] text-sm text-white/50 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Materials */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.materials.map((material) => (
                    <span
                      key={material}
                      className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/60"
                    >
                      {material}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group/link"
                >
                  Saber mas
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16"
        >
          <a
            href="#proyectos"
            className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all hover:-translate-y-0.5"
          >
            Ver todos los proyectos
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 rounded-full border border-white/20 text-white hover:border-white/40 transition-all"
          >
            Agendar visita
          </a>
        </motion.div>
      </div>
    </section>
  )
}
