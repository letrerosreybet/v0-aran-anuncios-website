"use client"

import { useRef } from "react"
import Image from "next/image"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion"
import {
  ArrowRight,
  MessageCircle,
  Palette,
  Sparkles,
  Star,
  Wand2,
  Zap,
} from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"
import { AnimatedBackground } from "@/components/ui/animated-background"

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const featureIcons = {
  sparkles: Sparkles,
  zap: Zap,
  palette: Palette,
}

export function Hero() {
  const { data } = useSiteData()
  const sectionRef = useRef<HTMLElement>(null)
  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(25)
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22 })
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${smoothX}% ${smoothY}%, color-mix(in srgb, var(--accent-2) 10%, transparent), transparent 65%)`

  const whatsappUrl = `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(
    data.brand.whatsappMessage,
  )}`

  const heroImages = data.portfolio.slice(0, 3)
  const primaryImage = heroImages[0] ?? data.portfolio[0]
  const secondaryImage = heroImages[1] ?? data.portfolio[1]
  const tertiaryImage = heroImages[2] ?? data.portfolio[2]

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    if (!data.effects.enabled || !data.effects.spotlight) return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100)
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100)
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050505] pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-32"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-15%,rgba(255,255,255,0.055),transparent)]" />
        <div className="absolute inset-0 bg-grid opacity-[0.45]" />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[var(--accent-1)] opacity-[0.07] blur-[130px]" />
        <div className="absolute -right-28 top-1/3 h-[420px] w-[420px] rounded-full bg-[var(--accent-2)] opacity-[0.06] blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[var(--accent-3)] opacity-[0.05] blur-[120px]" />
      </div>

      {data.effects.enabled ? <AnimatedBackground /> : null}
      {data.effects.enabled && data.effects.spotlight ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ background: spotlight }}
        />
      ) : null}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
          >
            <motion.div variants={fadeInUp} className="mb-6 flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-white/60 sm:text-[11px]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" />
                </span>
                {data.hero.badge}
              </span>
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-6 flex justify-center lg:justify-start">
              <Image
                src={data.brand.logo}
                alt={`${data.brand.name} — ${data.brand.tagline}`}
                width={1800}
                height={734}
                priority
                className="h-24 w-auto object-contain drop-shadow-[0_0_34px_rgba(255,255,255,0.18)] sm:h-28 lg:h-32"
              />
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-4 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent-2)]" />
              <span className="font-[family-name:var(--font-space)] text-xs uppercase tracking-[0.3em] text-white/45">
                {data.hero.kicker}
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--accent-2)] lg:hidden" />
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[family-name:var(--font-syne)] text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.35rem] xl:text-6xl"
            >
              {data.hero.title}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mx-auto mt-6 max-w-xl font-[family-name:var(--font-space)] text-[15px] font-light leading-relaxed text-white/52 sm:text-base lg:mx-0"
            >
              {data.hero.subtitle}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
            >
              {data.hero.features.map((feature) => {
                const Icon = featureIcons[feature.icon] ?? Sparkles
                return (
                  <span
                    key={feature.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.035] px-3.5 py-2 text-xs text-white/62 transition-colors hover:border-white/16 hover:text-white/82"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                    {feature.label}
                  </span>
                )
              })}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_16px_50px_rgba(255,255,255,0.12)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(255,239,0,0.18)] sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[var(--accent-2)]/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <MessageCircle className="relative h-4.5 w-4.5" />
                <span className="relative">{data.hero.primaryCta}</span>
              </a>
              <a
                href="#proyectos"
                className="group flex w-full items-center justify-center gap-2 rounded-full border border-white/14 px-7 py-3.5 text-sm font-medium text-white/70 transition-all hover:border-white/30 hover:bg-white/[0.035] hover:text-white sm:w-auto"
              >
                {data.hero.secondaryCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-col items-center gap-2 text-xs text-white/38 sm:flex-row sm:justify-center lg:justify-start"
            >
              <div className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-3.5 w-3.5 fill-[var(--accent-2)] text-[var(--accent-2)]"
                  />
                ))}
              </div>
              <span>{data.hero.socialProof}</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden w-full max-w-lg lg:block"
          >
            <div className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(ellipse,var(--accent-1),transparent_62%)] opacity-[0.12] blur-3xl" />
            <div className="relative h-[500px]">
              {primaryImage ? (
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-4 top-4 w-[68%] rotate-[-4deg] overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#101010] p-1.5 shadow-2xl shadow-black/60"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem]">
                    <Image
                      src={primaryImage.image}
                      alt={primaryImage.name}
                      fill
                      priority
                      sizes="(max-width: 1280px) 40vw, 420px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  </div>
                </motion.div>
              ) : null}

              {secondaryImage ? (
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="absolute bottom-8 right-0 w-[54%] rotate-[5deg] overflow-hidden rounded-[1.5rem] border border-white/12 bg-[#101010] p-1.5 shadow-2xl shadow-black/60"
                >
                  <div className="relative aspect-square overflow-hidden rounded-[1.1rem]">
                    <Image
                      src={secondaryImage.image}
                      alt={secondaryImage.name}
                      fill
                      sizes="(max-width: 1280px) 30vw, 320px"
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              ) : null}

              {tertiaryImage ? (
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                  className="absolute right-5 top-0 w-[31%] rotate-[8deg] overflow-hidden rounded-2xl border border-white/10 bg-[#101010] p-1 shadow-xl shadow-black/50"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={tertiaryImage.image}
                      alt={tertiaryImage.name}
                      fill
                      sizes="(max-width: 1280px) 20vw, 190px"
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              ) : null}

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-3 bottom-14 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#0b0b0b]/90 px-4 py-3 shadow-2xl backdrop-blur-xl"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-2)]/12 text-[var(--accent-2)]">
                  <Wand2 className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Diseño a medida</p>
                  <p className="text-[10px] text-white/40">Render previo incluido</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="absolute -right-2 top-1/2 flex items-center gap-2 rounded-full border border-white/12 bg-[#0b0b0b]/90 px-3.5 py-2 shadow-xl backdrop-blur-xl"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-1)]/15">
                  <Zap className="h-3 w-3 text-[var(--accent-1)]" />
                </span>
                <span className="text-[10px] font-medium text-white/70">LED 24/7</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {data.portfolio.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-12 grid grid-cols-3 gap-2.5 lg:hidden"
          >
            {data.portfolio.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-[#101010]"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </motion.div>
        ) : null}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/25">Descubre más</span>
          <motion.div
            animate={{ scaleY: [1, 0.35, 1], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-px origin-top bg-gradient-to-b from-white/50 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
