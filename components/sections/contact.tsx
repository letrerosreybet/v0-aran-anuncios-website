"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import {
  CheckCircle,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-white/25 transition-all focus:border-[var(--accent-2)]/35 focus:outline-none focus:ring-1 focus:ring-[var(--accent-2)]/20"

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Contact() {
  const { data, addMessage } = useSiteData()
  const section = data.sections.contact
  const emptyForm = {
    name: "",
    phone: "",
    email: "",
    serviceType: "",
    size: "",
    message: "",
  }
  const [formState, setFormState] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [successWhatsApp, setSuccessWhatsApp] = useState("")

  const whatsappBase = `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(
    data.brand.whatsappMessage,
  )}`

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 650))
    addMessage({
      name: formState.name,
      phone: formState.phone,
      email: formState.email,
      service: formState.serviceType,
      size: formState.size,
      message: formState.message,
    })

    const summary = `Hola ADSAYA, soy ${formState.name}.
Teléfono: ${formState.phone}
Correo: ${formState.email}
Servicio: ${formState.serviceType}
Tamaño aproximado: ${formState.size || "Por definir"}
Proyecto: ${formState.message}`

    setSuccessWhatsApp(
      `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(summary)}`,
    )
    setFormState(emptyForm)
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-white/8 py-24 lg:py-32">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_45%,var(--accent-1),transparent_40%)] opacity-[0.035]" />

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

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="space-y-5"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${data.brand.phone.replace(/\s/g, "")}`}
                className="group rounded-2xl border border-white/8 bg-[#0c0c0c] p-5 transition-all hover:-translate-y-0.5 hover:border-white/16"
              >
                <Phone className="mb-4 h-5 w-5 text-white/45 transition-colors group-hover:text-[var(--accent-2)]" />
                <p className="text-[10px] uppercase tracking-wider text-white/35">Teléfono</p>
                <p className="mt-1 text-sm font-medium text-white">{data.brand.phone}</p>
              </a>

              <a
                href={`mailto:${data.brand.email}`}
                className="group rounded-2xl border border-white/8 bg-[#0c0c0c] p-5 transition-all hover:-translate-y-0.5 hover:border-white/16"
              >
                <Mail className="mb-4 h-5 w-5 text-white/45 transition-colors group-hover:text-[var(--accent-2)]" />
                <p className="text-[10px] uppercase tracking-wider text-white/35">Correo</p>
                <p className="mt-1 break-all text-sm font-medium text-white">{data.brand.email}</p>
              </a>

              <div className="rounded-2xl border border-white/8 bg-[#0c0c0c] p-5">
                <MapPin className="mb-4 h-5 w-5 text-white/45" />
                <p className="text-[10px] uppercase tracking-wider text-white/35">Ubicación</p>
                <p className="mt-1 text-sm font-medium text-white">{data.brand.address}</p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-[#0c0c0c] p-5">
                <Clock className="mb-4 h-5 w-5 text-white/45" />
                <p className="text-[10px] uppercase tracking-wider text-white/35">Horario</p>
                <p className="mt-1 text-sm font-medium text-white">Lun-Vie · 9:00 - 19:00</p>
                <p className="text-xs text-white/35">Sábado · 10:00 - 14:00</p>
              </div>
            </div>

            <a
              href={whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              Escribe por WhatsApp
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white/75" />
              </span>
            </a>

            <div className="overflow-hidden rounded-2xl border border-white/8">
              <iframe
                src={data.brand.mapEmbed}
                width="100%"
                height="260"
                style={{
                  border: 0,
                  filter: "brightness(0.72) invert(1) contrast(1.15) hue-rotate(190deg)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Ubicación ${data.brand.name} en Reynosa`}
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] p-5 sm:p-7 lg:p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--accent-2)] opacity-[0.035] blur-3xl" />

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-green-500/20 bg-green-500/10">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                    Consulta registrada
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/48">
                    Guardamos tus datos en este dispositivo. Para recibir respuesta inmediata,
                    envía el resumen por WhatsApp con un solo clic.
                  </p>
                  <a
                    href={successWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar por WhatsApp
                  </a>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-4 text-xs text-white/35 transition-colors hover:text-white/65"
                  >
                    Enviar otra consulta
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-xs text-white/60">
                        Nombre completo
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(event) =>
                          setFormState({ ...formState, name: event.target.value })
                        }
                        className={fieldClass}
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-xs text-white/60">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(event) =>
                          setFormState({ ...formState, phone: event.target.value })
                        }
                        className={fieldClass}
                        placeholder="899 123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs text-white/60">
                      Correo electrónico
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(event) =>
                        setFormState({ ...formState, email: event.target.value })
                      }
                      className={fieldClass}
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="serviceType" className="mb-2 block text-xs text-white/60">
                        Tipo de anuncio
                      </label>
                      <select
                        id="serviceType"
                        required
                        value={formState.serviceType}
                        onChange={(event) =>
                          setFormState({ ...formState, serviceType: event.target.value })
                        }
                        className={`${fieldClass} cursor-pointer appearance-none`}
                      >
                        <option value="" className="bg-[#0b0b0b]">
                          Seleccionar...
                        </option>
                        {data.services.map((service) => (
                          <option key={service.id} value={service.title} className="bg-[#0b0b0b]">
                            {service.title}
                          </option>
                        ))}
                        <option value="Otro" className="bg-[#0b0b0b]">
                          Otro
                        </option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="size" className="mb-2 block text-xs text-white/60">
                        Tamaño aproximado
                      </label>
                      <input
                        id="size"
                        type="text"
                        value={formState.size}
                        onChange={(event) =>
                          setFormState({ ...formState, size: event.target.value })
                        }
                        className={fieldClass}
                        placeholder="Ej: 2 metros"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs text-white/60">
                      Descripción del proyecto
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(event) =>
                        setFormState({ ...formState, message: event.target.value })
                      }
                      className={`${fieldClass} resize-none`}
                      placeholder="Cuéntanos sobre tu proyecto..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-2)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Procesando...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Enviar consulta
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] leading-relaxed text-white/28">
                    Al enviar, guardamos tu consulta para dar seguimiento y te ofrecemos continuar
                    por WhatsApp.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
