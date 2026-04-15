"use client"

import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { pricing } from '@/data/pricing'
import { contactData } from '@/data/contact'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
}

export function Pricing() {
  const whatsappUrl = (planName: string) => {
    const message = `Hola, me interesa cotizar el plan ${planName} para mi negocio`
    return `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(message)}`
  }

  return (
    <section id="precios" className="relative py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-space)] text-xs uppercase tracking-widest text-white/50">Precios</span>
          <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Nuestros paquetes
          </h2>
          <p className="mt-4 font-[family-name:var(--font-space)] text-white/50 max-w-2xl mx-auto">
            Cotizacion personalizada y gratuita para tu proyecto. Los precios son orientativos.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {pricing.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl ${
                plan.popular 
                  ? 'bg-white text-black scale-105 shadow-2xl shadow-white/10' 
                  : 'bg-[#111111] border border-white/5'
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black text-white text-xs font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Mas popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-6">
                <h3 className={`text-sm font-medium uppercase tracking-wider ${
                  plan.popular ? 'text-black/60' : 'text-white/60'
                }`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${
                  plan.popular ? 'text-black/50' : 'text-white/40'
                }`}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <span className={`text-sm ${plan.popular ? 'text-black/60' : 'text-white/60'}`}>
                  Desde
                </span>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl lg:text-5xl font-bold tracking-tight ${
                    plan.popular ? 'text-black' : 'text-white'
                  }`}>
                    ${plan.price.toLocaleString()}
                  </span>
                  <span className={plan.popular ? 'text-black/60' : 'text-white/60'}>
                    {plan.currency}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular ? 'bg-black/10' : 'bg-white/10'
                    }`}>
                      <Check className={`w-3 h-3 ${
                        plan.popular ? 'text-black' : 'text-white'
                      }`} />
                    </div>
                    <span className={`text-sm ${
                      plan.popular ? 'text-black/70' : 'text-white/70'
                    }`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={whatsappUrl(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-3.5 rounded-full text-center font-semibold transition-all hover:-translate-y-0.5 ${
                  plan.popular
                    ? 'bg-black text-white hover:bg-black/90'
                    : 'bg-white text-black hover:bg-white/90'
                }`}
              >
                Cotizar ahora
              </a>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-white/40 mt-12"
        >
          Los precios son orientativos. Contacta para una cotizacion exacta sin costo.
        </motion.p>
      </div>
    </section>
  )
}
