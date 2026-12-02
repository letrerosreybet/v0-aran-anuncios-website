"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

export function Testimonials() {
  const { data } = useSiteData()
  const testimonials = data.testimonials
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length < 2) return
    const interval = setInterval(() => {
      setCurrent((previous) => (previous + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  useEffect(() => {
    if (current > testimonials.length - 1) setCurrent(0)
  }, [current, testimonials.length])

  const next = () => {
    if (testimonials.length < 2) return
    setIsAutoPlaying(false)
    setCurrent((previous) => (previous + 1) % testimonials.length)
  }

  const previous = () => {
    if (testimonials.length < 2) return
    setIsAutoPlaying(false)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  if (testimonials.length === 0) return null
  const active = testimonials[current] ?? testimonials[0]

  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-[#080808] py-24 lg:py-32">
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,var(--accent-1),transparent_65%)] opacity-[0.035] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.3em] text-[var(--accent-2)]/80">
            {data.sections.testimonials.eyebrow}
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {data.sections.testimonials.title}
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -32 }}
              transition={{ duration: 0.35 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] p-7 sm:p-10 lg:p-12"
            >
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[var(--accent-2)] opacity-[0.02] blur-3xl" />
              <Quote className="absolute right-6 top-6 h-14 w-14 text-white/[0.035] sm:right-9 sm:top-9 sm:h-20 sm:w-20" />

              <div className="relative">
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: Math.max(1, Math.min(5, active.rating)) }).map((_, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Star className="h-4.5 w-4.5 fill-[var(--accent-2)] text-[var(--accent-2)]" />
                    </motion.span>
                  ))}
                </div>

                <blockquote className="max-w-3xl font-[family-name:var(--font-sans)] text-lg leading-relaxed text-white/85 sm:text-xl lg:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/12 to-white/[0.03]">
                      <span className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                        {active.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                        {active.author}
                      </p>
                      <span className="text-xs text-white/42">{active.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={previous}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-white/55 transition-all hover:border-white/20 hover:text-white disabled:opacity-30"
                      aria-label="Anterior"
                      disabled={testimonials.length < 2}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={next}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-white/55 transition-all hover:border-white/20 hover:text-white disabled:opacity-30"
                      aria-label="Siguiente"
                      disabled={testimonials.length < 2}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {testimonials.length > 1 ? (
            <div className="mt-7 flex items-center justify-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  onClick={() => {
                    setIsAutoPlaying(false)
                    setCurrent(index)
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === current
                      ? "w-8 bg-[var(--accent-2)]"
                      : "w-1.5 bg-white/20 hover:bg-white/35"
                  }`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
