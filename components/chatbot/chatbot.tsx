"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot, User } from 'lucide-react'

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
  const [data, setData] = useState<any>({})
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
      simulate("Hola 👋 soy el asistente de ARAN Anuncios")
      setTimeout(() => simulate("Te ayudo a cotizar rapido 👍 ¿Como te llamas?"), 900)
    }
  }, [isOpen])

  const flow = (value: string) => {
    switch (step) {
      case 0:
        setData((p: any) => ({ ...p, nombre: value }))
        simulate(`Mucho gusto ${value} 🙌 ¿Que tipo de negocio tienes?`)
        break
      case 1:
        setData((p: any) => ({ ...p, negocio: value }))
        simulate("Perfecto 🔥 ¿Que tipo de anuncio buscas? (3D, neon, caja de luz, etc)")
        break
      case 2:
        setData((p: any) => ({ ...p, anuncio: value }))
        simulate("Va 👍 ¿De que tamaño aproximado lo necesitas?")
        break
      case 3:
        setData((p: any) => ({ ...p, tamaño: value }))
        simulate("Ultimo paso 📍 ¿En que ciudad o zona seria la instalacion?")
        break
      case 4:
        const finalData = { ...data, ubicacion: value }
        setData(finalData)

        simulate(`Perfecto ${finalData.nombre} ✅\n\nTe resumo:\n- Negocio: ${finalData.negocio}\n- Anuncio: ${finalData.anuncio}\n- Tamaño: ${finalData.tamaño}\n- Ubicacion: ${value}\n\nTe voy a mandar directo a WhatsApp para darte precio exacto 👇`)

        setTimeout(() => {
          const text = encodeURIComponent(`Hola, soy ${finalData.nombre}.\nNegocio: ${finalData.negocio}\nAnuncio: ${finalData.anuncio}\nTamaño: ${finalData.tamaño}\nUbicación: ${value}`)
          window.open(`https://wa.me/528994200621?text=${text}`, '_blank')
        }, 2500)
        break
    }

    setStep(s => s + 1)
  }

  const send = () => {
    if (!input.trim()) return

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: input }])
    flow(input)
    setInput('')
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-black border border-white/20 flex items-center justify-center"
          >
            <Bot className="text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed bottom-6 right-6 w-[360px] h-[500px] bg-black border border-white/10 rounded-2xl flex flex-col">
            <div className="p-3 flex justify-between border-b border-white/10 text-white">
              Asistente
              <X onClick={() => setIsOpen(false)} className="cursor-pointer" />
            </div>

            <div className="flex-1 p-3 overflow-y-auto space-y-2">
              {messages.map(m => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}>
                  <div className={`p-2 rounded-lg text-sm ${m.role === 'user' ? 'bg-white text-black' : 'bg-[#111] text-white'}`}>
                    {m.content}
                  </div>
                </div>
              ))}

              {isTyping && <div className="text-white text-xs">Escribiendo...</div>}

              <div ref={endRef} />
            </div>

            <div className="p-2 border-t border-white/10 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-black border border-white/10 text-white px-3 py-2 rounded-full"
                placeholder="Escribe..."
              />
              <button onClick={send} className="bg-white text-black px-3 rounded-full">
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
