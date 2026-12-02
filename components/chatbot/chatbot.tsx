"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Bot, Send, Sparkles, X } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"

type ChatMessage = {
  id: string
  role: "bot" | "user"
  content: string
}

export function Chatbot() {
  const { data } = useSiteData()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<Record<string, string>>({})
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const bot = (text: string) => {
    setMessages((previous) => [
      ...previous,
      { id: `${Date.now()}-${Math.random()}`, role: "bot", content: text },
    ])
  }

  const simulate = (text: string) => {
    setIsTyping(true)
    window.setTimeout(() => {
      bot(text)
      setIsTyping(false)
    }, 650 + Math.random() * 600)
  }

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      simulate(`Hola, soy el asistente de ${data.brand.name}`)
      window.setTimeout(
        () => simulate("Te ayudo a cotizar rápido. ¿Cómo te llamas?"),
        1100,
      )
    }
    // Only greet once when the chat is first opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  const flow = (value: string) => {
    switch (step) {
      case 0:
        setForm((previous) => ({ ...previous, nombre: value }))
        simulate(`Mucho gusto, ${value}. ¿Qué tipo de negocio tienes?`)
        break
      case 1:
        setForm((previous) => ({ ...previous, negocio: value }))
        simulate("Perfecto. ¿Qué tipo de anuncio buscas? (3D, neón, caja de luz, etc.)")
        break
      case 2:
        setForm((previous) => ({ ...previous, anuncio: value }))
        simulate("¿De qué tamaño aproximado lo necesitas?")
        break
      case 3:
        setForm((previous) => ({ ...previous, tamano: value }))
        simulate("Último paso: ¿en qué ciudad o zona sería la instalación?")
        break
      case 4: {
        const finalData: Record<string, string> = { ...form, ubicacion: value }
        setForm(finalData)
        simulate(
          `Perfecto, ${finalData.nombre}. Ya tengo tu resumen. Te mando a WhatsApp para darte un precio exacto.`,
        )
        window.setTimeout(() => {
          const msg = `Hola, soy ${finalData.nombre}.
Negocio: ${finalData.negocio}
Anuncio: ${finalData.anuncio}
Tamaño: ${finalData.tamano}
Ubicación: ${value}`
          window.open(
            `https://wa.me/${data.brand.whatsapp}?text=${encodeURIComponent(msg)}`,
            "_blank",
          )
        }, 1900)
        break
      }
    }
    setStep((previous) => previous + 1)
  }

  const send = () => {
    const value = input.trim()
    if (!value) return
    setMessages((previous) => [
      ...previous,
      { id: `${Date.now()}-${Math.random()}`, role: "user", content: value },
    ])
    setInput("")
    window.setTimeout(() => flow(value), 100)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") send()
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 2.2 }}
            onClick={() => setIsOpen(true)}
            className="group fixed bottom-[5.8rem] right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-[#151515] shadow-2xl transition-all hover:-translate-y-0.5 hover:border-white/25 sm:right-6"
            aria-label="Abrir asistente"
          >
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#151515] bg-[var(--accent-2)]" />
            <Bot className="h-5 w-5 text-white/70 transition-colors group-hover:text-white" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-5 right-3 z-[70] flex h-[460px] w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0a0a0a] shadow-2xl sm:right-5"
          >
            <div className="relative flex items-center justify-between overflow-hidden border-b border-white/10 bg-[#101010] px-4 py-3">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--accent-1)_12%,transparent),transparent_55%)]" />
              <div className="relative flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/8">
                  <Sparkles className="h-4 w-4 text-[var(--accent-2)]" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Asistente ADSAYA</p>
                  <p className="flex items-center gap-1 text-[9px] text-white/40">
                    <span className="h-1 w-1 rounded-full bg-green-400" />
                    En línea
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="relative rounded-full p-1.5 text-white/40 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Cerrar asistente"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[86%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      message.role === "user"
                        ? "rounded-br-md bg-white text-zinc-900"
                        : "rounded-bl-md border border-white/8 bg-white/[0.055] text-white/75"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {isTyping ? (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-white/8 bg-white/[0.055] px-3.5 py-3">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ y: [0, -3, 0], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15 }}
                        className="h-1 w-1 rounded-full bg-white/60"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
              <div ref={endRef} />
            </div>

            <div className="flex gap-2 border-t border-white/10 p-2.5">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-2 text-xs text-white placeholder:text-white/25 focus:border-white/20 focus:outline-none"
                placeholder="Escribe tu respuesta..."
              />
              <button
                onClick={send}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[var(--accent-2)]"
                aria-label="Enviar"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

    </>
  )
}
