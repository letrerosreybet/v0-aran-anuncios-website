"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react'
import { services } from '@/data/services'
import { pricing } from '@/data/pricing'
import { contactData } from '@/data/contact'

interface Message {
  id: number
  role: 'bot' | 'user'
  content: string
  timestamp: Date
}

// Predefined responses - easily configurable
const botResponses: { [key: string]: string } = {
  greeting: `Hola! Soy el asistente virtual de ARAN Anuncios. ¿En que puedo ayudarte hoy? Puedes preguntarme sobre:

- Nuestros servicios
- Precios y cotizaciones
- Horarios de atencion
- Proceso de trabajo`,

  services: `Ofrecemos diversos tipos de anuncios luminosos:

1. **Letras 3D Luminosas** - Maxima visibilidad dia y noche
2. **Letras Corporeas Sin Luz** - Elegancia para interiores
3. **Efecto Halo Retroiluminado** - Look premium
4. **Neon LED Decorativo** - Ambientes unicos
5. **Cajas de Luz** - Imagen corporativa profesional

¿Te gustaria mas informacion sobre alguno en especifico?`,

  prices: `Nuestros paquetes inician desde:

- **Basico**: $3,500 MXN - Letras sin iluminacion
- **Profesional**: $8,500 MXN - Letras 3D con LED (mas popular)
- **Premium**: $15,000 MXN - Acero inox + halo LED

Los precios son orientativos. ¿Te gustaria una cotizacion personalizada?`,

  hours: `Nuestros horarios de atencion son:

- Lunes a Viernes: 9:00 - 19:00
- Sabado: 10:00 - 14:00
- Domingo: Cerrado

Tambien puedes escribirnos por WhatsApp y te responderemos lo antes posible.`,

  process: `Nuestro proceso de trabajo es:

1. **Diseño** - Creamos una propuesta personalizada
2. **Ingenieria** - Corte CNC de precision
3. **Fabricacion** - Acabados artesanales
4. **Instalacion LED** - Sistemas de bajo consumo
5. **Entrega** - Instalacion profesional

Todo el proceso toma entre 5-15 dias dependiendo del proyecto.`,

  contact: `Puedes contactarnos de varias formas:

📱 Telefono: ${contactData.phone}
💬 WhatsApp: Haz clic en el boton verde
📧 Email: ${contactData.email}
📍 Ubicacion: ${contactData.address}

¿Prefieres que te contactemos nosotros?`,

  default: `Gracias por tu mensaje. Para darte la mejor atencion, te recomiendo:

1. Contactarnos por WhatsApp para respuesta rapida
2. Llamar directamente al ${contactData.phone}
3. Completar el formulario de contacto

¿Hay algo mas en lo que pueda ayudarte?`
}

// Keywords for matching
const keywords: { [key: string]: string[] } = {
  greeting: ['hola', 'buenos dias', 'buenas tardes', 'hi', 'hey', 'que tal', 'buenas'],
  services: ['servicios', 'tipos', 'letras', 'neon', 'caja', 'anuncios', 'halo', 'ofrecen', '3d'],
  prices: ['precio', 'costo', 'cuanto', 'cotizacion', 'presupuesto', 'paquete', 'tarifa', 'vale'],
  hours: ['horario', 'hora', 'abierto', 'cerrado', 'atienden', 'cuando'],
  process: ['proceso', 'como trabajan', 'tiempo', 'dias', 'cuanto tardan', 'pasos'],
  contact: ['contacto', 'telefono', 'whatsapp', 'direccion', 'ubicacion', 'donde']
}

function findBestResponse(input: string): string {
  const lowerInput = input.toLowerCase()
  
  for (const [key, words] of Object.entries(keywords)) {
    if (words.some(word => lowerInput.includes(word))) {
      return botResponses[key]
    }
  }
  
  return botResponses.default
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Send initial greeting when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true)
      setTimeout(() => {
        setMessages([{
          id: 1,
          role: 'bot',
          content: botResponses.greeting,
          timestamp: new Date()
        }])
        setIsTyping(false)
      }, 500)
    }
  }, [isOpen, messages.length])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        role: 'bot',
        content: findBestResponse(input),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 2.5 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-6 z-40 w-14 h-14 rounded-full bg-[#111111] border border-white/20 flex items-center justify-center shadow-lg hover:bg-[#1A1A1A] hover:border-white/30 transition-all group"
            aria-label="Abrir chat"
          >
            <Bot className="w-6 h-6 text-white" />
            
            {/* Notification dot */}
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white flex items-center justify-center">
              <span className="text-[10px] font-bold text-black">1</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] h-[500px] max-w-[calc(100vw-48px)] max-h-[calc(100vh-100px)] rounded-2xl bg-[#0A0A0A] border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#111111]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">Asistente ARAN</h3>
                  <span className="text-xs text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    En linea
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors"
                aria-label="Cerrar chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === 'bot' ? 'bg-white/10' : 'bg-white'
                  }`}>
                    {message.role === 'bot' ? (
                      <Bot className="w-4 h-4 text-white" />
                    ) : (
                      <User className="w-4 h-4 text-black" />
                    )}
                  </div>
                  <div className={`max-w-[75%] p-3 rounded-2xl text-sm ${
                    message.role === 'bot'
                      ? 'bg-[#111111] text-white/90 rounded-tl-sm'
                      : 'bg-white text-black rounded-tr-sm'
                  }`}>
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-[#111111] p-3 rounded-2xl rounded-tl-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {['Servicios', 'Precios', 'Horarios', 'Contacto'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setInput(option)
                      setTimeout(() => handleSend(), 100)
                    }}
                    className="px-3 py-1.5 rounded-full bg-[#111111] border border-white/10 text-white/70 text-xs hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-[#111111]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-black border border-white/10 text-white text-sm placeholder:text-white/30 focus:border-white/30 focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Enviar mensaje"
                >
                  {isTyping ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-[10px] text-white/30 text-center mt-2">
                Chatbot con respuestas predefinidas. Para atencion personalizada, contacta por WhatsApp.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
