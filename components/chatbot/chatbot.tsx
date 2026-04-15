"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot } from 'lucide-react'

interface Message {
  id: number
  role: 'bot' | 'user'
  content: string
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Record<string, string>>({})
  const endRef = useRef<HTMLDivElement>(null)

  const scroll = () => endRef.current?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => { scroll() }, [messages])

  const bot = (text: string) => {
    setMessages(prev => [...prev, { id: Date.now(), role: 'bot', content: text }])
  }

  const simulate = (text: string) => {
    setIsTyping(true)
    setTimeout(() => {
      bot(text)
      setIsTyping(false)
    }, 700 + Math.random() * 800)
  }

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      simulate("Hola, soy el asistente de ARAN Anuncios")
      setTimeout(() => simulate("Te ayudo a cotizar rapido. Como te llamas?"), 1200)
    }
  }, [isOpen])

  const flow = (value: string) => {
    switch (step) {
      case 0:
        setData(p => ({ ...p, nombre: value }))
        simulate(`Mucho gusto ${value}! Que tipo de negocio tienes?`)
        break
      case 1:
        setData(p => ({ ...p, negocio: value }))
        simulate("Perfecto. Que tipo de anuncio buscas? (3D, neon, caja de luz, etc)")
        break
      case 2:
        setData(p => ({ ...p, anuncio: value }))
        simulate("De que tamano aproximado lo necesitas?")
        break
      case 3:
        setData(p => ({ ...p, tamano: value }))
        simulate("Ultimo paso: En que ciudad o zona seria la instalacion?")
        break
      case 4:
        const finalData = { ...data, ubicacion: value }
        setData(finalData)

        const resumen = `Perfecto ${finalData.nombre}!\n\nResumen:\n- Negocio: ${finalData.negocio}\n- Anuncio: ${finalData.anuncio}\n- Tamano: ${finalData.tamano}\n- Ubicacion: ${value}\n\nTe mando a WhatsApp para darte precio exacto.`
        simulate(resumen)

        setTimeout(() => {
          const msg = `Hola, soy ${finalData.nombre}.\nNegocio: ${finalData.negocio}\nAnuncio: ${finalData.anuncio}\nTamano: ${finalData.tamano}\nUbicacion: ${value}`
          window.open(`https://wa.me/528994200621?text=${encodeURIComponent(msg)}`, '_blank')
        }, 3000)
        break
    }
    setStep(s => s + 1)
  }

  const send = () => {
    const val = input.trim()
    if (!val) return
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: val }])
    setInput('')
    setTimeout(() => flow(val), 100)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') send()
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full bg-zinc-800 border border-zinc-600 flex items-center justify-center shadow-lg hover:bg-zinc-700 transition-colors"
          >
            <Bot className="w-5 h-5 text-zinc-200" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-72 h-96 bg-zinc-900 border border-zinc-700 rounded-xl flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="px-3 py-2 flex justify-between items-center border-b border-zinc-700 bg-zinc-800">
              <span className="text-zinc-200 text-sm font-medium">Asistente ARAN</span>
              <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-zinc-200 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 p-3 overflow-y-auto space-y-2">
              {messages.map(m => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`px-3 py-2 rounded-lg text-xs max-w-[85%] whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-zinc-200 text-zinc-900'
                        : 'bg-zinc-800 text-zinc-200'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {isTyping && <div className="text-zinc-500 text-xs">Escribiendo...</div>}
              <div ref={endRef} />
            </div>

            <div className="p-2 border-t border-zinc-700 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-zinc-800 border border-zinc-600 text-zinc-200 text-xs px-3 py-2 rounded-full placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
                placeholder="Escribe..."
              />
              <button
                onClick={send}
                className="bg-zinc-200 text-zinc-900 w-8 h-8 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
