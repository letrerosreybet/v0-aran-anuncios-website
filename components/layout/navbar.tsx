"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#precios", label: "Precios" },
  { href: "#contacto", label: "Contacto" },
]

export function Navbar() {
  const { data } = useSiteData()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [isMobileMenuOpen])

  const whatsappUrl = `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(
    data.brand.whatsappMessage,
  )}`

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "border-b border-white/10 bg-[#050505]/88 backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              isScrolled ? "h-16 lg:h-18" : "h-20 lg:h-24"
            }`}
          >
            <Link href="/" className="group flex items-center gap-3" aria-label="ADSAYA inicio">
              <span className="relative">
                <span className="absolute -inset-3 rounded-2xl bg-[radial-gradient(circle,var(--accent-2),transparent_70%)] opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-20" />
                <Image
                  src={data.brand.logo}
                  alt={`${data.brand.name} — ${data.brand.tagline}`}
                  width={1800}
                  height={734}
                  priority
                  className={`relative w-auto object-contain drop-shadow-[0_0_18px_rgba(255,255,255,0.18)] transition-all duration-500 ${
                    isScrolled ? "h-9 lg:h-10" : "h-10 lg:h-12"
                  }`}
                />
              </span>
              <span className="hidden flex-col border-l border-white/15 pl-3 sm:flex">
                <span className="font-[family-name:var(--font-space)] text-[9px] uppercase tracking-[0.28em] text-white/40">
                  {data.brand.tagline}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] text-white/60">
                  <span className="h-1 w-1 rounded-full bg-[var(--accent-2)]" />
                  Reynosa, Tamps.
                </span>
              </span>
            </Link>

            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative py-2 font-[family-name:var(--font-space)] text-[13px] text-white/62 transition-colors hover:text-white"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[var(--accent-2)] to-[var(--accent-1)] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="/admin"
                className="group flex items-center gap-1 px-3 py-2 text-xs font-medium text-white/38 transition-colors hover:text-white"
              >
                Admin
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(255,239,0,0.16)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <MessageCircle className="h-4 w-4" />
                Cotizar ahora
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="relative rounded-full border border-white/12 bg-white/5 p-2.5 text-white lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>

        <motion.div
          className="h-px origin-left bg-gradient-to-r from-[var(--accent-3)] via-[var(--accent-2)] to-[var(--accent-1)]"
          style={{ scaleX: progress }}
        />
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#050505]/98 backdrop-blur-2xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-white/10 bg-[#080808] px-6 pb-8 pt-6"
            >
              <div className="flex items-center justify-between">
                <Image
                  src={data.brand.logo}
                  alt={data.brand.name}
                  width={1800}
                  height={734}
                  className="h-9 w-auto"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-12 flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between border-b border-white/8 py-4 text-2xl font-medium text-white/80 transition-colors hover:text-white"
                    >
                      <span>{link.label}</span>
                      <span className="font-[family-name:var(--font-space)] text-xs text-white/25">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto space-y-3 pt-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-black"
                >
                  <MessageCircle className="h-5 w-5" />
                  Cotizar por WhatsApp
                </a>
                <a
                  href={`tel:${data.brand.phone.replace(/\s/g, "")}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/12 px-6 py-3.5 text-sm font-medium text-white/75"
                >
                  <Phone className="h-4 w-4" />
                  {data.brand.phone}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-1 py-2 text-xs text-white/35"
                >
                  Panel de administración
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
