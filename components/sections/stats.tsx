"use client"

import { motion } from "framer-motion"
import { useCountUp } from "@/hooks/use-count-up"
import { useSiteData } from "@/components/providers/site-data-provider"

function StatItem({
  value,
  suffix,
  label,
  index,
}: {
  value: number
  suffix: string
  label: string
  index: number
}) {
  const { count, elementRef } = useCountUp(value, 1800)

  return (
    <div ref={elementRef} className="group relative px-3 py-7 text-center sm:px-4">
      <div className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
        {count}
        <span className="text-[var(--accent-2)]">{suffix}</span>
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/38 sm:text-xs">
        {label}
      </div>
      <span
        className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--accent-2)] to-transparent transition-all duration-500 group-hover:w-2/3"
        style={{ transitionDelay: `${index * 40}ms` }}
      />
    </div>
  )
}

export function Stats() {
  const { data } = useSiteData()

  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-[#080808]">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#080808] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#080808] to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-1 py-5 lg:grid-cols-4 lg:gap-0"
        >
          {data.stats.map((stat, index) => (
            <div
              key={`${stat.label}-${index}`}
              className={index < data.stats.length - 1 ? "lg:border-r lg:border-white/8" : ""}
            >
              <StatItem value={stat.value} suffix={stat.suffix} label={stat.label} index={index} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
