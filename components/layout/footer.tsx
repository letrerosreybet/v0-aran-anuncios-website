"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  ArrowRight,
  ArrowUp,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

export function Footer() {
  const { data } = useSiteData()
  const currentYear = new Date().getFullYear()
  const currentDay = new Date().getDay()
  const currentHour = new Date().getHours()
  const isWeekday = currentDay >= 1 && currentDay <= 5 && currentHour >= 9 && currentHour < 19
  const isSaturday = currentDay === 6 && currentHour >= 10 && currentHour < 14
  const isOpen = isWeekday || isSaturday

  const whatsappUrl = `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(
    data.brand.whatsappMessage,
  )}`

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505]">
      <div className="pointer-events-none absolute -bottom-52 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--accent-1),transparent_65%)] opacity-[0.08] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-10 md:flex-row md:items-center">
          <div>
            <p className="font-[family-name:var(--font-sans)] text-xs uppercase tracking-[0.24em] text-white/40">
              ¿Listo para destacar?
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white sm:text-3xl">
              Hagamos que tu marca brille.
            </h2>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-2)]"
          >
            <MessageCircle className="h-4 w-4" />
            Cotizar mi proyecto
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex" aria-label={data.brand.name}>
              <Image
                src={data.brand.logo}
                alt={data.brand.name}
                width={1800}
                height={734}
                className="h-11 w-auto object-contain drop-shadow-[0_0_16px_rgba(255,255,255,0.12)]"
              />
            </Link>
            <p className="mt-4 max-w-xs font-[family-name:var(--font-sans)] text-sm leading-relaxed text-white/48">
              {data.brand.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {data.brand.instagram ? (
                <a
                  href={data.brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/55 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-1)]/40 hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              ) : null}
              {data.brand.facebook ? (
                <a
                  href={data.brand.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/55 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-1)]/40 hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              ) : null}
              <a
                href={`tel:${data.brand.phone.replace(/\s/g, "")}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/55 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-1)]/40 hover:text-white"
                aria-label="Llamar"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Servicios
            </h4>
            <ul className="mt-5 space-y-3">
              {data.services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href="#servicios"
                    className="group inline-flex items-center gap-1.5 text-sm text-white/45 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-[var(--accent-2)] transition-all group-hover:w-3" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Contacto
            </h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`tel:${data.brand.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/45 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-white/35" />
                  {data.brand.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${data.brand.email}`}
                  className="flex items-center gap-3 text-sm text-white/45 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-white/35" />
                  {data.brand.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/45">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/35" />
                <span>{data.brand.address}</span>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/45 transition-colors hover:text-[#25D366]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp directo
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Horarios
            </h4>
            <ul className="mt-5 space-y-3">
              {Object.entries(data.brand.hours).map(([day, hours]) => (
                <li key={day} className="flex items-center justify-between text-sm">
                  <span className="text-white/45">{day}</span>
                  <span className="text-white/75">{hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
                  isOpen
                    ? "border-green-500/20 bg-green-500/10 text-green-400"
                    : "border-white/10 bg-white/5 text-white/45"
                }`}
              >
                <Clock className="h-3 w-3" />
                {isOpen ? "Abierto ahora" : "Cerrado ahora"}
              </span>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-xs text-white/35 md:text-left">
              &copy; {currentYear} {data.brand.name} Anuncios Luminosos. Todos los derechos
              reservados.
            </p>
            <div className="flex items-center gap-5">
              <Link href="#" className="text-xs text-white/35 transition-colors hover:text-white/70">
                Aviso de privacidad
              </Link>
              <Link href="#" className="text-xs text-white/35 transition-colors hover:text-white/70">
                Términos
              </Link>
              <Link
                href="/admin"
                className="text-xs text-white/35 transition-colors hover:text-white/70"
              >
                Admin
              </Link>
              <motion.button
                whileHover={{ y: -2 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-colors hover:text-white"
                aria-label="Volver arriba"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
