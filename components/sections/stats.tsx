"use client"

import { motion } from 'framer-motion'
import { useCountUp } from '@/hooks/use-count-up'
import { stats } from '@/data/stats'

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, elementRef } = useCountUp(value, 2000)

  return (
    <div ref={elementRef} className="text-center px-4 py-6">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
        {count}
        <span className="text-white/70">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-white/50">{label}</div>
    </div>
  )
}

export function Stats() {
  return (
    <section className="relative bg-[#0A0A0A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative ${
                index < stats.length - 1 ? 'lg:border-r lg:border-white/10' : ''
              }`}
            >
              <StatItem value={stat.value} suffix={stat.suffix} label={stat.label} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
