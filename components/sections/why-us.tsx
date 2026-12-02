"use client"

import Image from "next/image"
import { motion, type Variants } from "framer-motion"
import { Check, Quote, Star } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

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
  visible: { transition: { staggerChildren: 0.07 } },
}

export function WhyUs() {
  const { data } = useSiteData()
  const section = data.sections.whyUs
  const image = data.portfolio[7] ?? data.portfolio[0]

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_60%,var(--accent-1),transparent_42%)] opacity-[0.03]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeInUp}
              className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.3em] text-[var(--accent-2)]/80"
            >
              {section.eyebrow}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {section.title}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mt-4 max-w-lg font-[family-name:var(--font-sans)] text-sm leading-relaxed text-white/48 sm:text-base"
            >
              {section.intro}
            </motion.p>

            <motion.div variants={staggerContainer} className="mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {section.advantages.map((advantage) => (
                <motion.div key={advantage.title} variants={fadeInUp} className="flex gap-3.5">
                  <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-[var(--accent-2)]/20 bg-[var(--accent-2)]/[0.07]">
                    <Check className="h-3 w-3 text-[var(--accent-2)]" />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                      {advantage.title}
                    </h4>
                    <p className="mt-1 font-[family-name:var(--font-sans)] text-xs leading-relaxed text-white/40">
                      {advantage.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(ellipse,var(--accent-2),transparent_65%)] opacity-[0.07] blur-3xl" />

            {image ? (
              <div className="relative mb-4 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] p-1.5 shadow-2xl shadow-black/50">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.4rem]">
                  {image.image.startsWith("data:") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image.image}
                      alt={image.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={image.image}
                      alt={image.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/12 bg-black/35 px-3 py-1.5 text-[10px] uppercase tracking-wider text-white/75 backdrop-blur-md">
                    Trabajo ADSAYA
                  </span>
                </div>
              </div>
            ) : null}

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] p-7 sm:p-9">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,var(--accent-1),transparent_55%)] opacity-[0.045]" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <Quote className="h-10 w-10 text-[var(--accent-2)]/25" />
                  <div className="flex gap-1">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-[var(--accent-2)] text-[var(--accent-2)]"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-5 font-[family-name:var(--font-sans)] text-lg font-medium leading-relaxed text-white/85 sm:text-xl">
                  &ldquo;{section.quote}&rdquo;
                </blockquote>

                <div className="mt-6 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/12 to-white/[0.03]">
                    <span className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                      {section.quoteAuthor.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                      {section.quoteAuthor}
                    </p>
                    <p className="text-xs text-white/40">{section.quoteRole}</p>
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
