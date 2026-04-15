"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  ImageIcon, 
  DollarSign, 
  FileText, 
  MessageSquare, 
  LogOut,
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  Upload,
  ArrowLeft
} from 'lucide-react'
import { pricing } from '@/data/pricing'
import { portfolioItems } from '@/data/portfolio'
import { contactData } from '@/data/contact'

type Tab = 'portfolio' | 'pricing' | 'content' | 'messages'

interface Message {
  id: number
  date: string
  name: string
  phone: string
  type: string
  message: string
  read: boolean
}

const mockMessages: Message[] = [
  { id: 1, date: '2024-01-15', name: 'Juan Perez', phone: '899-123-4567', type: 'Letras 3D Luminosas', message: 'Me interesa un letrero para mi restaurante de 3 metros.', read: false },
  { id: 2, date: '2024-01-14', name: 'Maria Garcia', phone: '899-234-5678', type: 'Neon LED', message: 'Quiero un neon personalizado para mi salon de belleza.', read: true },
  { id: 3, date: '2024-01-13', name: 'Carlos Lopez', phone: '899-345-6789', type: 'Caja de luz', message: 'Necesito cotizacion para fachada de farmacia.', read: true },
]

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [activeTab, setActiveTab] = useState<Tab>('portfolio')
  const [localPricing, setLocalPricing] = useState(pricing)
  const [localPortfolio, setLocalPortfolio] = useState(portfolioItems)
  const [messages, setMessages] = useState(mockMessages)
  const [editingPlan, setEditingPlan] = useState<number | null>(null)
  const [localContact, setLocalContact] = useState(contactData)

  // Check auth on mount
  useEffect(() => {
    const auth = sessionStorage.getItem('admin_auth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple auth - in production use proper authentication
    if (username === 'admin' && password === 'aran2024') {
      setIsAuthenticated(true)
      sessionStorage.setItem('admin_auth', 'true')
      setLoginError('')
    } else {
      setLoginError('Credenciales incorrectas')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('admin_auth')
  }

  const tabs = [
    { id: 'portfolio' as Tab, label: 'Portafolio', icon: ImageIcon },
    { id: 'pricing' as Tab, label: 'Precios', icon: DollarSign },
    { id: 'content' as Tab, label: 'Contenido', icon: FileText },
    { id: 'messages' as Tab, label: 'Mensajes', icon: MessageSquare, badge: messages.filter(m => !m.read).length },
  ]

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold text-white">ARAN</span>
              <span className="block text-xs text-white/50 tracking-widest uppercase">Panel Admin</span>
            </Link>
          </div>

          <form onSubmit={handleLogin} className="p-8 rounded-2xl bg-[#111111] border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-6">Iniciar sesion</h2>
            
            {loginError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                {loginError}
              </motion.div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-white/70 mb-2">Usuario</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Contrasena</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none"
                  placeholder="********"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all"
              >
                Ingresar
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-white/40">
              <Link href="/" className="hover:text-white transition-colors">
                &larr; Volver al sitio
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-black">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#0A0A0A] border-r border-white/10 p-6 hidden lg:block">
        <div className="mb-8">
          <Link href="/" className="inline-block">
            <span className="text-2xl font-bold text-white">ARAN</span>
            <span className="block text-xs text-white/50 tracking-widest uppercase">Admin</span>
          </Link>
        </div>

        <nav className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-black'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="font-medium">{tab.label}</span>
              {tab.badge && tab.badge > 0 && (
                <span className="ml-auto px-2 py-0.5 text-xs rounded-full bg-red-500 text-white">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/5 hover:text-white transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar sesion</span>
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between px-4 z-50">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeft className="w-5 h-5 text-white/60" />
          <span className="font-bold text-white">ARAN Admin</span>
        </Link>
        <button onClick={handleLogout} className="p-2 text-white/60">
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile tabs */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0A0A0A] border-t border-white/10 flex z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 relative ${
              activeTab === tab.id ? 'text-white' : 'text-white/50'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-xs">{tab.label}</span>
            {tab.badge && tab.badge > 0 && (
              <span className="absolute top-2 right-1/4 px-1.5 py-0.5 text-[10px] rounded-full bg-red-500 text-white">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main content */}
      <main className="lg:ml-64 pt-20 lg:pt-8 pb-24 lg:pb-8 px-4 lg:px-8">
        <AnimatePresence mode="wait">
          {/* Portfolio Tab */}
          {activeTab === 'portfolio' && (
            <motion.div
              key="portfolio"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-white">Portafolio</h1>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-all">
                  <Plus className="w-4 h-4" />
                  Subir foto
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {localPortfolio.map((item) => (
                  <div key={item.id} className="group relative aspect-square rounded-xl overflow-hidden bg-[#111111]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setLocalPortfolio(prev => prev.filter(p => p.id !== item.id))}
                        className="p-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="text-sm font-medium text-white truncate">{item.name}</p>
                      <p className="text-xs text-white/60">{item.type}</p>
                    </div>
                  </div>
                ))}

                {/* Upload placeholder */}
                <div className="aspect-square rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 text-white/40 hover:border-white/40 hover:text-white/60 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8" />
                  <span className="text-sm">Subir foto</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Pricing Tab */}
          {activeTab === 'pricing' && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h1 className="text-2xl font-bold text-white mb-8">Precios</h1>

              <div className="grid md:grid-cols-3 gap-6">
                {localPricing.map((plan, index) => (
                  <div key={plan.id} className="p-6 rounded-2xl bg-[#111111] border border-white/10">
                    {editingPlan === plan.id ? (
                      <div className="space-y-4">
                        <input
                          type="text"
                          value={plan.name}
                          onChange={(e) => {
                            const updated = [...localPricing]
                            updated[index].name = e.target.value
                            setLocalPricing(updated)
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white text-sm"
                        />
                        <input
                          type="number"
                          value={plan.price}
                          onChange={(e) => {
                            const updated = [...localPricing]
                            updated[index].price = parseInt(e.target.value) || 0
                            setLocalPricing(updated)
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white text-sm"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingPlan(null)}
                            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white text-black font-medium"
                          >
                            <Save className="w-4 h-4" />
                            Guardar
                          </button>
                          <button
                            onClick={() => setEditingPlan(null)}
                            className="p-2 rounded-lg border border-white/10 text-white/60"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-white">{plan.name}</h3>
                            <p className="text-sm text-white/50">{plan.description}</p>
                          </div>
                          <button
                            onClick={() => setEditingPlan(plan.id)}
                            className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-3xl font-bold text-white mb-4">
                          ${plan.price.toLocaleString()}
                          <span className="text-sm font-normal text-white/50 ml-1">{plan.currency}</span>
                        </div>
                        <ul className="space-y-2">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="text-sm text-white/60 flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-white/40" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Content Tab */}
          {activeTab === 'content' && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h1 className="text-2xl font-bold text-white mb-8">Contenido</h1>

              <div className="max-w-2xl space-y-6">
                <div className="p-6 rounded-2xl bg-[#111111] border border-white/10">
                  <h3 className="font-semibold text-white mb-4">Datos de contacto</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-white/60 mb-2">Telefono</label>
                      <input
                        type="text"
                        value={localContact.phone}
                        onChange={(e) => setLocalContact({...localContact, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/60 mb-2">WhatsApp</label>
                      <input
                        type="text"
                        value={localContact.whatsapp}
                        onChange={(e) => setLocalContact({...localContact, whatsapp: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/60 mb-2">Email</label>
                      <input
                        type="text"
                        value={localContact.email}
                        onChange={(e) => setLocalContact({...localContact, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/60 mb-2">Direccion</label>
                      <input
                        type="text"
                        value={localContact.address}
                        onChange={(e) => setLocalContact({...localContact, address: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white"
                      />
                    </div>
                  </div>
                  <button className="mt-6 px-6 py-2 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-all">
                    Guardar cambios
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <motion.div
              key="messages"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-white">Mensajes</h1>
                <button className="px-4 py-2 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-all text-sm">
                  Exportar CSV
                </button>
              </div>

              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                      message.read
                        ? 'bg-[#111111] border-white/5'
                        : 'bg-[#111111] border-white/20'
                    }`}
                    onClick={() => {
                      setMessages(prev => prev.map(m => 
                        m.id === message.id ? {...m, read: true} : m
                      ))
                    }}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white">{message.name}</h3>
                          {!message.read && (
                            <span className="w-2 h-2 rounded-full bg-blue-500" />
                          )}
                        </div>
                        <p className="text-sm text-white/50">{message.phone}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-white/40">{message.date}</span>
                        <span className="block text-xs px-2 py-1 rounded-full bg-white/5 text-white/60 mt-1">
                          {message.type}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-white/70">{message.message}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
