"use client"

import Link from 'next/link'
import { Instagram, Facebook, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { contactData } from '@/data/contact'
import { services } from '@/data/services'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const currentDay = new Date().getDay()
  const isOpen = currentDay >= 1 && currentDay <= 5 ? true : currentDay === 6 ? true : false

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-[family-name:var(--font-syne)] text-2xl font-bold tracking-tight text-white">ARAN</span>
              <span className="block font-[family-name:var(--font-space)] text-xs text-white/50 tracking-widest uppercase">Anuncios Reynosa</span>
            </Link>
            <p className="mt-4 font-[family-name:var(--font-space)] text-sm text-white/60 leading-relaxed">
              Especialistas en letras 3D luminosas y anuncios para exteriores en Reynosa, Tamaulipas.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-[family-name:var(--font-syne)] text-sm font-semibold text-white uppercase tracking-wider mb-4">Servicios</h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href="#servicios"
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[family-name:var(--font-syne)] text-sm font-semibold text-white uppercase tracking-wider mb-4">Contacto</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${contactData.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {contactData.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactData.email}`}
                  className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {contactData.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{contactData.address}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-[family-name:var(--font-syne)] text-sm font-semibold text-white uppercase tracking-wider mb-4">Horarios</h4>
            <ul className="space-y-3">
              {Object.entries(contactData.hours).map(([day, hours]) => (
                <li key={day} className="flex items-center justify-between text-sm">
                  <span className="text-white/60">{day}</span>
                  <span className="text-white/80">{hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                isOpen 
                  ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                <Clock className="w-3 h-3" />
                {isOpen ? 'Abierto ahora' : 'Cerrado'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              &copy; {currentYear} ARAN ANUNCIOS REYNOSA. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">
                Aviso de privacidad
              </Link>
              <Link href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">
                Terminos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
