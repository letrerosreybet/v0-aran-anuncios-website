"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Loader2, CheckCircle } from 'lucide-react'
import { contactData } from '@/data/contact'
import { services } from '@/data/services'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
}

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
    size: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSuccess(true)
    
    // Reset after showing success
    setTimeout(() => {
      setIsSuccess(false)
      setFormState({
        name: '',
        phone: '',
        email: '',
        serviceType: '',
        size: '',
        message: ''
      })
    }, 3000)
  }

  const whatsappUrl = `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(contactData.whatsappMessage)}`

  return (
    <section id="contacto" className="relative py-24 lg:py-32 bg-[#0A0A0A]">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-space)] text-xs uppercase tracking-widest text-white/50">Contacto</span>
          <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Cotiza tu anuncio luminoso
          </h2>
          <p className="mt-4 font-[family-name:var(--font-space)] text-white/50 max-w-2xl mx-auto">
            Respuesta en menos de 48 horas. Sin compromiso.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="space-y-8"
          >
            {/* Contact cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={`tel:${contactData.phone.replace(/\s/g, '')}`}
                className="group p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-white/20 transition-all"
              >
                <Phone className="w-6 h-6 text-white/60 mb-4 group-hover:text-white transition-colors" />
                <p className="text-sm text-white/50 mb-1">Telefono</p>
                <p className="text-white font-medium">{contactData.phone}</p>
              </a>

              <a
                href={`mailto:${contactData.email}`}
                className="group p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-white/20 transition-all"
              >
                <Mail className="w-6 h-6 text-white/60 mb-4 group-hover:text-white transition-colors" />
                <p className="text-sm text-white/50 mb-1">Email</p>
                <p className="text-white font-medium text-sm">{contactData.email}</p>
              </a>

              <div className="p-6 rounded-2xl bg-[#111111] border border-white/5">
                <MapPin className="w-6 h-6 text-white/60 mb-4" />
                <p className="text-sm text-white/50 mb-1">Direccion</p>
                <p className="text-white font-medium">{contactData.address}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#111111] border border-white/5">
                <Clock className="w-6 h-6 text-white/60 mb-4" />
                <p className="text-sm text-white/50 mb-1">Horario</p>
                <p className="text-white font-medium text-sm">Lun-Vie: 9:00 - 19:00</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 w-full py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#20BD5A] transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Escribe por WhatsApp
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white/60"></span>
              </span>
            </a>

            {/* Map */}
            <div className="relative rounded-2xl overflow-hidden border border-white/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114604.00557856866!2d-98.37883095!3d26.0508406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8664518f26fdfffd%3A0x7155de79a2ce7fc0!2sReynosa%2C%20Tamaulipas%2C%20Mexico!5e0!3m2!1sen!2sus!4v1649900000000!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0, filter: 'brightness(0.8) invert(1) contrast(1.2) hue-rotate(200deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicacion ARAN Anuncios Reynosa"
              />
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm text-white/70 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-white/70 mb-2">
                    Telefono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    placeholder="899 123 4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-white/70 mb-2">
                  Correo electronico
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                  placeholder="tu@email.com"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="serviceType" className="block text-sm text-white/70 mb-2">
                    Tipo de anuncio
                  </label>
                  <select
                    id="serviceType"
                    required
                    value={formState.serviceType}
                    onChange={(e) => setFormState({...formState, serviceType: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#111111]">Seleccionar...</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title} className="bg-[#111111]">
                        {service.title}
                      </option>
                    ))}
                    <option value="Otro" className="bg-[#111111]">Otro</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="size" className="block text-sm text-white/70 mb-2">
                    Tamaño aproximado
                  </label>
                  <input
                    type="text"
                    id="size"
                    value={formState.size}
                    onChange={(e) => setFormState({...formState, size: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    placeholder="Ej: 2 metros"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-white/70 mb-2">
                  Mensaje / Descripcion del proyecto
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all resize-none"
                  placeholder="Cuentanos sobre tu proyecto..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full py-4 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enviando...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Mensaje enviado
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar consulta
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
