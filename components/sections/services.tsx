"use client"

import { motion, type Variants } from "framer-motion"
import {
  Activity,
  ArrowRight,
  Circle,
  Monitor,
  Square,
  Type,
  Zap,
} from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

const iconMap = {
  Zap,
  Type,
  Circle,
  Monitor,
  Activity,
  Square,
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

export function Services() {
  const { data } = useSiteData()
  const section = data.sections.services

  return (
    <section id="servicios" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_45%,var(--accent-1),transparent_42%)] opacity-[0.035]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-16"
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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {data.services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Zap
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className="group relative overflow-hidden rounded-2xl border border-white/7 bg-[#0c0c0c] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/14 hover:bg-[#101010]"
              >
                <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[var(--accent-2)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-[0.06]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="mb-7 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] transition-all duration-300 group-hover:border-[var(--accent-2)]/25 group-hover:bg-[var(--accent-2)]/[0.07]">
                    <Icon className="h-5.5 w-5.5 text-white/80 transition-colors group-hover:text-[var(--accent-2)]" />
                  </div>
                  <span className="font-[family-name:var(--font-display)] text-[10px] tracking-[0.2em] text-white/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <div className="my-4 h-px w-8 bg-gradient-to-r from-[var(--accent-2)]/60 to-transparent transition-all duration-300 group-hover:w-16" />
                <p className="font-[family-name:var(--font-sans)] text-[13.5px] leading-relaxed text-white/45">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.materials.map((material) => (
                    <span
                      key={material}
                      className="rounded-full border border-white/8 bg-white/[0.035] px-2.5 py-1 text-[10px] text-white/50"
                    >
                      {material}
                    </span>
                  ))}
                </div>

                <a
                  href="#contacto"
                  className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-white/40 transition-colors hover:text-white"
                >
                  Cotizar este servicio
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-2)]"
          >
            Ver todos los proyectos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contacto"
            className="rounded-full border border-white/14 px-7 py-3 text-sm font-medium text-white/70 transition-all hover:border-white/30 hover:bg-white/[0.035] hover:text-white"
          >
            Agendar una visita
          </a>
        </motion.div>
      </div>
    </section>
  )
}
