"use client"

import { motion } from 'framer-motion'
import { Check, Quote, Star } from 'lucide-react'

const advantages = [
  {
    title: "Alta durabilidad",
    description: "Materiales profesionales para exteriores extremos: sol, lluvia y polvo."
  },
  {
    title: "Bajo consumo electrico",
    description: "Tecnologia LED certificada que reduce costos de operacion."
  },
  {
    title: "Instalacion profesional",
    description: "Equipo especializado con medidas de seguridad garantizadas."
  },
  {
    title: "Diseño personalizado",
    description: "Cada proyecto se adapta 100% a tu identidad de marca."
  },
  {
    title: "Visibilidad 24/7",
    description: "Tus clientes te encuentran de dia y de noche, aumentando ventas."
  },
  {
    title: "Soporte incluido",
    description: "Bajo mantenimiento y atencion posterior sin costo adicional."
  }
]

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
    transition: { staggerChildren: 0.08 }
  }
}

export function WhyUs() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span 
              variants={fadeInUp}
              className="font-[family-name:var(--font-space)] text-xs uppercase tracking-widest text-white/50"
            >
              Por que elegirnos
            </motion.span>
            <motion.h2 
              variants={fadeInUp}
              className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            >
              Por que elegir ARAN ANUNCIOS?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="mt-4 font-[family-name:var(--font-space)] text-white/50 max-w-lg"
            >
              Mas de 10 años de experiencia nos respaldan. Nos enfocamos en durabilidad, 
              visibilidad y personalizacion total para tu negocio.
            </motion.p>

            {/* Advantages list */}
            <motion.div
              variants={staggerContainer}
              className="mt-10 space-y-4"
            >
              {advantages.map((advantage) => (
                <motion.div
                  key={advantage.title}
                  variants={fadeInUp}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-syne)] font-medium text-white">{advantage.title}</h4>
                    <p className="font-[family-name:var(--font-space)] text-sm text-white/50">{advantage.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative p-8 lg:p-10 rounded-3xl bg-[#111111] border border-white/10 overflow-hidden">
              {/* Background gradient */}
              <div 
                className="absolute inset-0 opacity-50"
                style={{
                  background: 'radial-gradient(circle at 100% 100%, rgba(255,255,255,0.03), transparent 50%)'
                }}
              />

              <div className="relative">
                {/* Quote icon */}
                <Quote className="w-12 h-12 text-white/10 mb-6" />

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-white text-white" />
                  ))}
                </div>

                {/* Quote text */}
                <blockquote className="font-[family-name:var(--font-space)] text-xl lg:text-2xl font-medium text-white leading-relaxed mb-8">
                  &ldquo;Desde que instalamos el nuevo letrero con ARAN, nuestra fachada se volvio 
                  un punto de referencia en Reynosa. Las visitas aumentaron notablemente.&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="text-lg font-bold text-white">CE</span>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-syne)] font-semibold text-white">Cafeteria La Esquina</p>
                    <p className="font-[family-name:var(--font-space)] text-sm text-white/50">Reynosa, Tamaulipas</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
