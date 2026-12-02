"use client"

import { motion, type Variants } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Pricing() {
  const { data } = useSiteData()
  const section = data.sections.pricing

  const whatsappUrl = (planName: string) => {
    const message = `Hola ADSAYA, me interesa cotizar el plan ${planName} para mi negocio.`
    return `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(message)}`
  }

  return (
    <section id="precios" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,var(--accent-2),transparent_48%)] opacity-[0.03]" />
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

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3 lg:gap-6">
          {data.pricing.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              transition={{ delay: index * 0.08 }}
              className={`relative rounded-3xl p-6 sm:p-8 ${
                plan.popular
                  ? "bg-white text-black shadow-[0_24px_80px_rgba(255,255,255,0.13)] md:-translate-y-2"
                  : "border border-white/8 bg-[#0d0d0d]"
              }`}
            >
              {plan.popular ? (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3 text-[var(--accent-2)]" />
                    Más popular
                  </span>
                </div>
              ) : null}

              <div className="mb-6">
                <h3
                  className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                    plan.popular ? "text-black/55" : "text-white/50"
                  }`}
                >
                  {plan.name}
                </h3>
                <p className={`mt-1.5 text-sm ${plan.popular ? "text-black/50" : "text-white/38"}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-7">
                <span className={`text-xs ${plan.popular ? "text-black/45" : "text-white/35"}`}>
                  Desde
                </span>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight lg:text-5xl ${
                      plan.popular ? "text-black" : "text-white"
                    }`}
                  >
                    ${plan.price.toLocaleString("es-MX")}
                  </span>
                  <span className={`text-sm ${plan.popular ? "text-black/50" : "text-white/45"}`}>
                    {plan.currency}
                  </span>
                </div>
              </div>

              <ul className="mb-8 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-4.5 w-4.5 flex-shrink-0 items-center justify-center rounded-full ${
                        plan.popular ? "bg-black/10" : "bg-[var(--accent-2)]/10"
                      }`}
                    >
                      <Check
                        className={`h-2.5 w-2.5 ${
                          plan.popular ? "text-black" : "text-[var(--accent-2)]"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[13px] leading-snug ${
                        plan.popular ? "text-black/70" : "text-white/58"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappUrl(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full rounded-full py-3.5 text-center text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                  plan.popular
                    ? "bg-black text-white hover:bg-black/90"
                    : "border border-white/14 bg-white text-black hover:bg-[var(--accent-2)]"
                }`}
              >
                Cotizar ahora
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-white/32">
          Los precios son orientativos. Contacta para una cotización exacta sin costo.
        </p>
      </div>
    </section>
  )
}
