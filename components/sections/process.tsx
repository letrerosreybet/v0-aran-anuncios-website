"use client"

import { motion, type Variants } from "framer-motion"
import { CheckCircle, Cpu, Lightbulb, Ruler, Wrench } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Diseño",
    subtitle: "Asesoría",
    description: "Analizamos tu espacio y creamos un diseño personalizado que refleje tu marca.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Ingeniería",
    subtitle: "CNC",
    description: "Precisión milimétrica con tecnología de corte y diseño asistido por computadora.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Fabricación",
    subtitle: "Artesanal",
    description: "Combinamos tecnología moderna con acabados artesanales de alta calidad.",
  },
  {
    number: "04",
    icon: Cpu,
    title: "LED",
    subtitle: "Eficiente",
    description: "Instalamos sistemas LED de bajo consumo con máxima luminosidad.",
  },
  {
    number: "05",
    icon: CheckCircle,
    title: "Instalación",
    subtitle: "Profesional",
    description: "Montaje seguro y profesional con garantía de satisfacción total.",
  },
]

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Process() {
  const { data } = useSiteData()
  const section = data.sections.process

  return (
    <section id="proceso" className="relative overflow-hidden border-y border-white/8 bg-[#080808] py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#080808_78%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.3em] text-[var(--accent-2)]/80">
            {section.eyebrow}
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {section.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-sans)] text-sm leading-relaxed text-white/48 sm:text-base">
            {section.description}
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute inset-x-[8%] top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeInUp}
                transition={{ delay: index * 0.08 }}
                className="group relative rounded-2xl border border-white/7 bg-[#0b0b0b]/80 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
              >
                <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-white/12 bg-[#111] transition-colors group-hover:border-[var(--accent-2)]/30" />
                  <span className="absolute inset-2 rounded-full border border-white/5" />
                  <span className="relative font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <step.icon className="mx-auto mb-4 h-5 w-5 text-[var(--accent-2)]/70 transition-colors group-hover:text-[var(--accent-2)]" />
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                  {step.title}
                </h3>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.2em] text-white/28">
                  {step.subtitle}
                </span>
                <p className="mt-3 font-[family-name:var(--font-sans)] text-xs leading-relaxed text-white/42">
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
