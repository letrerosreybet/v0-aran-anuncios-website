"use client"

import { motion } from 'framer-motion'
import { Lightbulb, Ruler, Wrench, Cpu, CheckCircle } from 'lucide-react'

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Diseño",
    subtitle: "Asesoria",
    description: "Analizamos tu espacio y creamos un diseño personalizado que refleje tu marca."
  },
  {
    number: "02",
    icon: Ruler,
    title: "Ingenieria",
    subtitle: "CNC",
    description: "Precision milimetrica con tecnologia de corte y diseño asistido por computadora."
  },
  {
    number: "03",
    icon: Wrench,
    title: "Fabricacion",
    subtitle: "Artesanal",
    description: "Combinamos tecnologia moderna con acabados artesanales de alta calidad."
  },
  {
    number: "04",
    icon: Cpu,
    title: "LED",
    subtitle: "Eficiente",
    description: "Instalamos sistemas LED de bajo consumo con maxima luminosidad."
  },
  {
    number: "05",
    icon: CheckCircle,
    title: "Instalacion",
    subtitle: "Profesional",
    description: "Montaje seguro y profesional con garantia de satisfaccion total."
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

export function Process() {
  return (
    <section id="proceso" className="relative py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-space)] text-xs uppercase tracking-widest text-white/50">Nuestro Proceso</span>
          <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Como trabajamos
          </h2>
          <p className="mt-4 font-[family-name:var(--font-space)] text-white/50 max-w-2xl mx-auto">
            De la idea a la instalacion, paso a paso con total transparencia.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="relative text-center lg:text-center"
              >
                {/* Number circle */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6 mx-auto">
                  <div className="absolute inset-0 rounded-full bg-[#111111] border border-white/10" />
                  <span className="relative text-xl font-bold text-white">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <step.icon className="w-6 h-6 text-white/60" />
                </div>

                {/* Content */}
                <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-white">{step.title}</h3>
                <span className="font-[family-name:var(--font-space)] text-xs text-white/40 uppercase tracking-wider">{step.subtitle}</span>
                <p className="mt-3 font-[family-name:var(--font-space)] text-sm text-white/50 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
