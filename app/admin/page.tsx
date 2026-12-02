"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronRight,
  DollarSign,
  Download,
  ExternalLink,
  Eye,
  FileText,
  ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  User,
} from "lucide-react"
import {
  ADMIN_SESSION_KEY,
  useSiteData,
} from "@/components/providers/site-data-provider"
import type { AccentTheme, SiteData } from "@/lib/site-data"

type Tab =
  | "inicio"
  | "servicios"
  | "portafolio"
  | "precios"
  | "testimonios"
  | "contacto"
  | "mensajes"
  | "ajustes"

const tabs: {
  id: Tab
  label: string
  icon: React.ElementType
  description: string
}[] = [
  { id: "inicio", label: "Inicio", icon: LayoutDashboard, description: "Marca, portada y datos principales" },
  { id: "servicios", label: "Servicios", icon: Sparkles, description: "Catálogo de servicios y materiales" },
  { id: "portafolio", label: "Portafolio", icon: ImageIcon, description: "Fotos reales de tus proyectos" },
  { id: "precios", label: "Precios", icon: DollarSign, description: "Paquetes, precios y características" },
  { id: "testimonios", label: "Testimonios", icon: Star, description: "Opiniones de tus clientes" },
  { id: "contacto", label: "Contacto", icon: Phone, description: "Teléfono, correo, horarios y mapa" },
  { id: "mensajes", label: "Mensajes", icon: MessageSquare, description: "Consultas recibidas desde el sitio" },
  { id: "ajustes", label: "Ajustes", icon: Settings, description: "Apariencia, seguridad y respaldos" },
]

const accentOptions: { value: AccentTheme; label: string; className: string }[] = [
  { value: "multi", label: "Multicolor", className: "from-[#ee8fc2] via-[#ffef00] to-[#ef0000]" },
  { value: "yellow", label: "Amarillo", className: "from-[#ffef00] via-[#f7f7f7] to-[#ffef00]" },
  { value: "pink", label: "Rosa", className: "from-[#ee8fc2] via-[#ef0000] to-[#ee8fc2]" },
  { value: "red", label: "Rojo", className: "from-[#ef0000] via-[#ffef00] to-[#ef0000]" },
]

function fileToOptimizedDataUrl(file: File, maxWidth = 1400, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("No se pudo leer el archivo"))
    reader.onload = () => {
      const image = new window.Image()
      image.onerror = () => reject(new Error("No se pudo procesar la imagen"))
      image.onload = () => {
        const scale = Math.min(1, maxWidth / image.width)
        const canvas = document.createElement("canvas")
        canvas.width = Math.max(1, Math.round(image.width * scale))
        canvas.height = Math.max(1, Math.round(image.height * scale))
        const context = canvas.getContext("2d")
        if (!context) {
          reject(new Error("El navegador no pudo procesar la imagen"))
          return
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL("image/webp", quality))
      }
      image.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value))
  } catch {
    return value
  }
}

function toWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 10) return `52${digits}`
  return digits
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string
  value: string | number
  onChange: (value: string) => void
  placeholder?: string
  type?: string
  hint?: string
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/55">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-white/22 transition-all focus:border-[var(--accent-2)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent-2)]/15"
      />
      {hint ? <span className="mt-1.5 block text-[10px] leading-relaxed text-white/30">{hint}</span> : null}
    </label>
  )
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  hint,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  rows?: number
  placeholder?: string
  hint?: string
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/55">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="w-full resize-y rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/22 transition-all focus:border-[var(--accent-2)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent-2)]/15"
      />
      {hint ? <span className="mt-1.5 block text-[10px] leading-relaxed text-white/30">{hint}</span> : null}
    </label>
  )
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/55">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-sm text-white transition-all focus:border-[var(--accent-2)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent-2)]/15"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-[#080808]">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-start justify-between gap-4 rounded-xl border border-white/8 bg-[#080808] px-4 py-3.5 text-left transition-colors hover:border-white/14"
    >
      <span>
        <span className="block text-sm font-medium text-white/80">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[10px] leading-relaxed text-white/32">{description}</span>
        ) : null}
      </span>
      <span
        className={`relative mt-0.5 flex h-5 w-9 flex-shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-[var(--accent-2)]" : "bg-white/12"
        }`}
      >
        <span
          className={`h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-[1.15rem]" : "translate-x-[0.22rem]"
          }`}
        />
      </span>
    </button>
  )
}

function Panel({
  title,
  description,
  action,
  children,
}: {
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/8 bg-[#0c0c0c]">
      <div className="flex items-start justify-between gap-4 border-b border-white/7 px-5 py-4 sm:px-6">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white/90">
            {title}
          </h2>
          {description ? <p className="mt-1 text-[11px] text-white/35">{description}</p> : null}
        </div>
        {action}
      </div>
      <div className="space-y-4 p-5 sm:p-6">{children}</div>
    </section>
  )
}

function ImageField({
  label,
  value,
  onChange,
  hint,
  compact = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
  compact?: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  async function handleFile(file: File | undefined) {
    if (!file) return
    setIsProcessing(true)
    try {
      const dataUrl = await fileToOptimizedDataUrl(file, compact ? 900 : 1400, 0.84)
      onChange(dataUrl)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div>
      <span className="mb-2 block text-xs font-medium text-white/55">{label}</span>
      <div className={`flex gap-3 ${compact ? "flex-col" : "flex-col sm:flex-row"}`}>
        <div
          className={`relative flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#060606] ${
            compact ? "h-28 w-full" : "h-28 w-full sm:w-40"
          }`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-contain" />
          ) : (
            <div className="flex h-full items-center justify-center text-white/20">
              <ImageIcon className="h-6 w-6" />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.035] px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/25 hover:text-white"
          >
            {isProcessing ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            {isProcessing ? "Procesando..." : "Subir imagen"}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              void handleFile(event.target.files?.[0])
              event.target.value = ""
            }}
          />
          <p className="text-[10px] leading-relaxed text-white/28">
            {hint ?? "Se optimiza automáticamente para que la web cargue rápido."}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const {
    data,
    updateData,
    resetData,
    replaceData,
    messages,
    markMessage,
    deleteMessage,
    clearMessages,
    adminPassword,
    changeAdminPassword,
  } = useSiteData()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authLoaded, setAuthLoaded] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loginError, setLoginError] = useState("")
  const [activeTab, setActiveTab] = useState<Tab>("inicio")
  const [notice, setNotice] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("")
  const [messageFilter, setMessageFilter] = useState<"all" | "unread">("all")
  const noticeTimer = useRef<number | null>(null)

  useEffect(() => {
    if (window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "true") {
      setIsAuthenticated(true)
    }
    setAuthLoaded(true)
  }, [])

  useEffect(() => {
    return () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current)
    }
  }, [])

  const showNotice = (text: string) => {
    setNotice(text)
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(""), 2600)
  }

  const unreadCount = messages.filter((message) => !message.read).length
  const filteredMessages =
    messageFilter === "unread" ? messages.filter((message) => !message.read) : messages

  const brandLogo = data.brand.logo

  const tabMeta = tabs.find((tab) => tab.id === activeTab) ?? tabs[0]

  function login(event: React.FormEvent) {
    event.preventDefault()
    if (username.trim() === "admin" && password === adminPassword) {
      setIsAuthenticated(true)
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, "true")
      setLoginError("")
      setPassword("")
      return
    }
    setLoginError("Usuario o contraseña incorrectos")
  }

  function logout() {
    setIsAuthenticated(false)
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
  }

  function updateItem(
    key: "services" | "portfolio" | "pricing" | "testimonials",
    id: string,
    patch: Record<string, unknown>,
  ) {
    updateData(
      (current) =>
        ({
          ...current,
          [key]: (current[key] as Array<{ id: string }>).map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        }) as SiteData,
    )
  }

  function removeItem(
    key: "services" | "portfolio" | "pricing" | "testimonials",
    id: string,
  ) {
    updateData((current) => ({
      ...current,
      [key]: (current[key] as Array<{ id: string }>).filter((item) => item.id !== id),
    }))
  }

  function moveItem(
    key: "services" | "portfolio" | "pricing" | "testimonials",
    id: string,
    direction: -1 | 1,
  ) {
    updateData((current) => {
      const items = [...(current[key] as Array<{ id: string }>)]
      const index = items.findIndex((item) => item.id === id)
      const target = index + direction
      if (index < 0 || target < 0 || target >= items.length) return current
      ;[items[index], items[target]] = [items[target], items[index]]
      return { ...current, [key]: items } as SiteData
    })
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = `adsaya-contenido-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    showNotice("Respaldo descargado")
  }

  function exportCsv() {
    const header = ["Fecha", "Nombre", "Teléfono", "Correo", "Servicio", "Tamaño", "Mensaje", "Leído"]
    const rows = messages.map((message) => [
      message.date,
      message.name,
      message.phone,
      message.email,
      message.service,
      message.size,
      message.message,
      message.read ? "Sí" : "No",
    ])
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n")
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = `adsaya-mensajes-${new Date().toISOString().slice(0, 10)}.csv`
    anchor.click()
    URL.revokeObjectURL(url)
    showNotice("Mensajes exportados")
  }

  async function importJson(file: File | undefined) {
    if (!file) return
    try {
      const parsed = JSON.parse(await file.text()) as SiteData
      if (!parsed.brand || !Array.isArray(parsed.portfolio)) {
        throw new Error("Formato inválido")
      }
      replaceData(parsed)
      showNotice("Contenido importado correctamente")
    } catch {
      showNotice("El archivo no tiene un formato válido")
    }
  }

  if (!authLoaded) {
    return <div className="min-h-screen bg-[#050505]" />
  }

  if (!isAuthenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] p-4">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--accent-1),transparent_65%)] opacity-[0.08] blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative w-full max-w-md"
        >
          <div className="mb-7 flex flex-col items-center text-center">
            <img src={brandLogo} alt={data.brand.name} className="h-14 w-auto object-contain" />
            <span className="mt-3 text-[10px] uppercase tracking-[0.28em] text-white/30">
              Panel de administración
            </span>
          </div>

          <form
            onSubmit={login}
            className="rounded-3xl border border-white/10 bg-[#0b0b0b]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <div className="mb-6">
              <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                Iniciar sesión
              </h1>
              <p className="mt-1 text-xs text-white/35">
                Administra el contenido de tu sitio.
              </p>
            </div>

            {loginError ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 rounded-xl border border-red-500/20 bg-red-500/8 px-3.5 py-2.5 text-xs text-red-400"
              >
                {loginError}
              </motion.div>
            ) : null}

            <div className="space-y-3.5">
              <label className="block">
                <span className="mb-2 block text-xs text-white/50">Usuario</span>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                  <input
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#060606] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/20 focus:border-[var(--accent-2)]/40 focus:outline-none"
                    placeholder="admin"
                    autoComplete="username"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs text-white/50">Contraseña</span>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#060606] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/20 focus:border-[var(--accent-2)]/40 focus:outline-none"
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                </div>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-2)]"
              >
                <ShieldCheck className="h-4 w-4" />
                Entrar al panel
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between text-[11px] text-white/28">
              <Link href="/" className="transition-colors hover:text-white/60">
                ← Volver al sitio
              </Link>
              <span>Acceso local protegido</span>
            </div>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[400px] bg-[radial-gradient(ellipse_at_top,var(--accent-2),transparent_58%)] opacity-[0.025]" />

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/8 bg-[#080808] lg:flex">
        <div className="border-b border-white/8 px-5 py-5">
          <Link href="/" className="inline-flex flex-col gap-2">
            <img src={brandLogo} alt={data.brand.name} className="h-8 w-auto object-contain" />
            <span className="text-[8px] uppercase tracking-[0.24em] text-white/28">
              Panel de administración
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13px] transition-all ${
                  isActive
                    ? "bg-white text-black shadow-lg"
                    : "text-white/48 hover:bg-white/[0.045] hover:text-white/85"
                }`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span className="font-medium">{tab.label}</span>
                {tab.id === "mensajes" && unreadCount > 0 ? (
                  <span
                    className={`ml-auto rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                      isActive ? "bg-black/10 text-black" : "bg-[var(--accent-3)] text-white"
                    }`}
                  >
                    {unreadCount}
                  </span>
                ) : null}
              </button>
            )
          })}
        </nav>

        <div className="space-y-1 border-t border-white/8 p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[12px] text-white/45 transition-colors hover:bg-white/[0.045] hover:text-white"
          >
            <Eye className="h-4 w-4" />
            Ver sitio
            <ExternalLink className="ml-auto h-3 w-3" />
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[12px] text-white/45 transition-colors hover:bg-red-500/8 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
          <div className="px-3.5 pt-2 text-[9px] leading-relaxed text-white/22">
            Guardado automático en este navegador.
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#080808]/92 backdrop-blur-xl lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4 text-white/40" />
            <img src={brandLogo} alt={data.brand.name} className="h-6 w-auto" />
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/"
              target="_blank"
              className="rounded-full p-2 text-white/40 transition-colors hover:text-white"
              aria-label="Ver sitio"
            >
              <Eye className="h-4 w-4" />
            </Link>
            <button
              onClick={logout}
              className="rounded-full p-2 text-white/40 transition-colors hover:text-red-400"
              aria-label="Cerrar sesión"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto px-3 pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] transition-colors ${
                  isActive ? "bg-white text-black" : "bg-white/[0.04] text-white/45"
                }`}
              >
                <Icon className="h-3 w-3" />
                {tab.label}
                {tab.id === "mensajes" && unreadCount > 0 ? (
                  <span className="rounded-full bg-[var(--accent-3)] px-1 text-[8px] text-white">
                    {unreadCount}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      </header>

      <main className="relative z-10 pb-16 lg:ml-64">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-[family-name:var(--font-sans)] text-[9px] uppercase tracking-[0.28em] text-[var(--accent-2)]/65">
                Administración
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {tabMeta.label}
              </h1>
              <p className="mt-1.5 max-w-2xl text-xs text-white/35">{tabMeta.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/15 bg-green-500/6 px-2.5 py-1 text-[10px] text-green-400/80">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                Guardado automático
              </span>
              <Link
                href="/"
                target="_blank"
                className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-white/50 transition-colors hover:text-white sm:inline-flex"
              >
                Vista previa
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              {activeTab === "inicio" ? (
                <>
                  <Panel title="Marca" description="Logo, nombre y descripción del negocio.">
                    <ImageField
                      label="Logo"
                      value={data.brand.logo}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          brand: { ...current.brand, logo: value },
                        }))
                      }
                      hint="Sube un PNG con fondo transparente para mejores resultados."
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Nombre"
                        value={data.brand.name}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, name: value },
                          }))
                        }
                      />
                      <Field
                        label="Giro / subtítulo"
                        value={data.brand.tagline}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, tagline: value },
                          }))
                        }
                      />
                    </div>
                    <TextArea
                      label="Descripción del negocio"
                      value={data.brand.description}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          brand: { ...current.brand, description: value },
                        }))
                      }
                      rows={3}
                    />
                  </Panel>

                  <Panel title="Portada" description="Textos principales que aparecen al abrir la web.">
                    <Field
                      label="Etiqueta superior"
                      value={data.hero.badge}
                      onChange={(value) =>
                        updateData((current) => ({ ...current, hero: { ...current.hero, badge: value } }))
                      }
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Texto pequeño de marca"
                        value={data.hero.kicker}
                        onChange={(value) =>
                          updateData((current) => ({ ...current, hero: { ...current.hero, kicker: value } }))
                        }
                      />
                      <Field
                        label="Prueba social"
                        value={data.hero.socialProof}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            hero: { ...current.hero, socialProof: value },
                          }))
                        }
                      />
                    </div>
                    <Field
                      label="Título principal"
                      value={data.hero.title}
                      onChange={(value) =>
                        updateData((current) => ({ ...current, hero: { ...current.hero, title: value } }))
                      }
                    />
                    <TextArea
                      label="Subtítulo"
                      value={data.hero.subtitle}
                      onChange={(value) =>
                        updateData((current) => ({ ...current, hero: { ...current.hero, subtitle: value } }))
                      }
                      rows={3}
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Botón principal"
                        value={data.hero.primaryCta}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            hero: { ...current.hero, primaryCta: value },
                          }))
                        }
                      />
                      <Field
                        label="Botón secundario"
                        value={data.hero.secondaryCta}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            hero: { ...current.hero, secondaryCta: value },
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-3">
                      <span className="block text-xs font-medium text-white/55">
                        Características destacadas
                      </span>
                      {data.hero.features.map((feature, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            value={feature.label}
                            onChange={(event) =>
                              updateData((current) => ({
                                ...current,
                                hero: {
                                  ...current.hero,
                                  features: current.hero.features.map((item, itemIndex) =>
                                    itemIndex === index
                                      ? { ...item, label: event.target.value }
                                      : item,
                                  ),
                                },
                              }))
                            }
                            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-[var(--accent-2)]/40 focus:outline-none"
                          />
                          <button
                            onClick={() =>
                              updateData((current) => ({
                                ...current,
                                hero: {
                                  ...current.hero,
                                  features: current.hero.features.filter(
                                    (_, itemIndex) => itemIndex !== index,
                                  ),
                                },
                              }))
                            }
                            className="rounded-xl border border-white/10 p-2.5 text-white/30 transition-colors hover:border-red-500/25 hover:text-red-400"
                            aria-label="Quitar característica"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      {data.hero.features.length < 5 ? (
                        <button
                          onClick={() =>
                            updateData((current) => ({
                              ...current,
                              hero: {
                                ...current.hero,
                                features: [
                                  ...current.hero.features,
                                  { icon: "sparkles", label: "Nueva característica" },
                                ],
                              },
                            }))
                          }
                          className="inline-flex items-center gap-1.5 text-[11px] text-white/40 transition-colors hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Agregar característica
                        </button>
                      ) : null}
                    </div>
                  </Panel>

                  <Panel title="Cifras" description="Los números que aparecen debajo de la portada.">
                    <div className="space-y-3">
                      {data.stats.map((stat, index) => (
                        <div key={index} className="grid gap-2 sm:grid-cols-[80px_80px_1fr_36px]">
                          <input
                            type="number"
                            value={stat.value}
                            onChange={(event) =>
                              updateData((current) => ({
                                ...current,
                                stats: current.stats.map((item, itemIndex) =>
                                  itemIndex === index
                                    ? { ...item, value: Number(event.target.value) || 0 }
                                    : item,
                                ),
                              }))
                            }
                            className="rounded-xl border border-white/10 bg-[#080808] px-3 py-2.5 text-sm text-white focus:border-[var(--accent-2)]/40 focus:outline-none"
                            aria-label="Cantidad"
                          />
                          <input
                            value={stat.suffix}
                            onChange={(event) =>
                              updateData((current) => ({
                                ...current,
                                stats: current.stats.map((item, itemIndex) =>
                                  itemIndex === index
                                    ? { ...item, suffix: event.target.value }
                                    : item,
                                ),
                              }))
                            }
                            className="rounded-xl border border-white/10 bg-[#080808] px-3 py-2.5 text-sm text-white focus:border-[var(--accent-2)]/40 focus:outline-none"
                            aria-label="Sufijo"
                            placeholder="+"
                          />
                          <input
                            value={stat.label}
                            onChange={(event) =>
                              updateData((current) => ({
                                ...current,
                                stats: current.stats.map((item, itemIndex) =>
                                  itemIndex === index
                                    ? { ...item, label: event.target.value }
                                    : item,
                                ),
                              }))
                            }
                            className="rounded-xl border border-white/10 bg-[#080808] px-3 py-2.5 text-sm text-white focus:border-[var(--accent-2)]/40 focus:outline-none"
                            aria-label="Etiqueta"
                          />
                          <button
                            onClick={() =>
                              updateData((current) => ({
                                ...current,
                                stats: current.stats.filter((_, itemIndex) => itemIndex !== index),
                              }))
                            }
                            className="flex items-center justify-center rounded-xl border border-white/10 text-white/30 transition-colors hover:border-red-500/25 hover:text-red-400"
                            aria-label="Quitar cifra"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      {data.stats.length < 4 ? (
                        <button
                          onClick={() =>
                            updateData((current) => ({
                              ...current,
                              stats: [...current.stats, { value: 0, suffix: "+", label: "Nueva cifra" }],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 text-[11px] text-white/40 transition-colors hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Agregar cifra
                        </button>
                      ) : null}
                    </div>
                  </Panel>
                </>
              ) : null}

              {activeTab === "servicios" ? (
                <Panel
                  title={`Servicios (${data.services.length})`}
                  description="Edita el catálogo que aparece en la página."
                  action={
                    <button
                      onClick={() =>
                        updateData((current) => ({
                          ...current,
                          services: [
                            ...current.services,
                            {
                              id: `servicio-${Date.now()}`,
                              icon: "Zap",
                              title: "Nuevo servicio",
                              description: "Descripción del servicio.",
                              materials: ["Material"],
                            },
                          ],
                        }))
                      }
                      className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-semibold text-black transition-colors hover:bg-[var(--accent-2)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Agregar
                    </button>
                  }
                >
                  <div className="space-y-4">
                    {data.services.map((service, index) => (
                      <div
                        key={service.id}
                        className="rounded-2xl border border-white/8 bg-[#080808] p-4"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <span className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-wider text-white/28">
                            Servicio {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => moveItem("services", service.id, -1)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-white/5 hover:text-white"
                              aria-label="Mover arriba"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => moveItem("services", service.id, 1)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-white/5 hover:text-white"
                              aria-label="Mover abajo"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => removeItem("services", service.id)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-red-500/10 hover:text-red-400"
                              aria-label="Eliminar servicio"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-[1fr_150px]">
                          <Field
                            label="Nombre"
                            value={service.title}
                            onChange={(value) => updateItem("services", service.id, { title: value })}
                          />
                          <Select
                            label="Icono"
                            value={service.icon}
                            onChange={(value) => updateItem("services", service.id, { icon: value })}
                            options={[
                              { value: "Zap", label: "Rayo" },
                              { value: "Type", label: "Letras" },
                              { value: "Circle", label: "Halo" },
                              { value: "Monitor", label: "Pantalla" },
                              { value: "Activity", label: "Neón" },
                              { value: "Square", label: "Caja" },
                            ]}
                          />
                        </div>
                        <div className="mt-3">
                          <TextArea
                            label="Descripción"
                            value={service.description}
                            onChange={(value) =>
                              updateItem("services", service.id, { description: value })
                            }
                            rows={2}
                          />
                        </div>
                        <div className="mt-3">
                          <Field
                            label="Materiales (separados por coma)"
                            value={service.materials.join(", ")}
                            onChange={(value) =>
                              updateItem("services", service.id, {
                                materials: value
                                  .split(",")
                                  .map((item) => item.trim())
                                  .filter(Boolean),
                              })
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              ) : null}

              {activeTab === "portafolio" ? (
                <Panel
                  title={`Portafolio (${data.portfolio.length})`}
                  description="Sube tus fotos reales. Se guardan optimizadas en este navegador."
                  action={
                    <button
                      onClick={() =>
                        updateData((current) => ({
                          ...current,
                          portfolio: [
                            {
                              id: `proyecto-${Date.now()}`,
                              name: "Nuevo proyecto",
                              category: current.categories.find((item) => item.id !== "todos")?.id ?? "letras-3d",
                              type: "Letras 3D",
                              image: current.portfolio[0]?.image ?? "/proyectos/proyecto-01.webp",
                              description: "Descripción del proyecto.",
                            },
                            ...current.portfolio,
                          ],
                        }))
                      }
                      className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-semibold text-black transition-colors hover:bg-[var(--accent-2)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Agregar
                    </button>
                  }
                >
                  <div className="mb-4 rounded-xl border border-[var(--accent-2)]/12 bg-[var(--accent-2)]/[0.035] px-3.5 py-2.5 text-[10px] leading-relaxed text-white/40">
                    Las fotos se guardan en el navegador de este dispositivo. Para que todos los
                    visitantes vean los cambios, exporta el contenido y publícalo en el proyecto, o
                    sube las imágenes a la carpeta <code className="text-white/60">public/proyectos</code>.
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {data.portfolio.map((item, index) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/8 bg-[#080808] p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-wider text-white/28">
                            Proyecto {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => moveItem("portfolio", item.id, -1)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-white/5 hover:text-white"
                              aria-label="Mover antes"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => moveItem("portfolio", item.id, 1)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-white/5 hover:text-white"
                              aria-label="Mover después"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => removeItem("portfolio", item.id)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-red-500/10 hover:text-red-400"
                              aria-label="Eliminar proyecto"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <ImageField
                          label="Foto"
                          value={item.image}
                          onChange={(value) => updateItem("portfolio", item.id, { image: value })}
                          compact
                          hint="Recorta tu foto en formato horizontal para mejor resultado."
                        />
                        <div className="mt-3 space-y-3">
                          <Field
                            label="Nombre"
                            value={item.name}
                            onChange={(value) => updateItem("portfolio", item.id, { name: value })}
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <Field
                              label="Tipo"
                              value={item.type}
                              onChange={(value) => updateItem("portfolio", item.id, { type: value })}
                            />
                            <Select
                              label="Categoría"
                              value={item.category}
                              onChange={(value) =>
                                updateItem("portfolio", item.id, { category: value })
                              }
                              options={data.categories
                                .filter((category) => category.id !== "todos")
                                .map((category) => ({
                                  value: category.id,
                                  label: category.label,
                                }))}
                            />
                          </div>
                          <TextArea
                            label="Descripción"
                            value={item.description}
                            onChange={(value) =>
                              updateItem("portfolio", item.id, { description: value })
                            }
                            rows={2}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              ) : null}

              {activeTab === "precios" ? (
                <Panel
                  title={`Precios (${data.pricing.length})`}
                  description="Edita los paquetes. Marca uno como popular para destacarlo."
                  action={
                    <button
                      onClick={() =>
                        updateData((current) => ({
                          ...current,
                          pricing: [
                            ...current.pricing,
                            {
                              id: `plan-${Date.now()}`,
                              name: "NUEVO PLAN",
                              price: 0,
                              currency: "MXN",
                              popular: false,
                              description: "Descripción del plan",
                              features: ["Característica incluida"],
                            },
                          ],
                        }))
                      }
                      className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-semibold text-black transition-colors hover:bg-[var(--accent-2)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Agregar
                    </button>
                  }
                >
                  <div className="grid gap-4 lg:grid-cols-2">
                    {data.pricing.map((plan, index) => (
                      <div key={plan.id} className="rounded-2xl border border-white/8 bg-[#080808] p-4">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-wider text-white/28">
                            Plan {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => removeItem("pricing", plan.id)}
                              className="rounded-lg p-1.5 text-white/25 hover:bg-red-500/10 hover:text-red-400"
                              aria-label="Eliminar plan"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <Field
                            label="Nombre"
                            value={plan.name}
                            onChange={(value) => updateItem("pricing", plan.id, { name: value })}
                          />
                          <Field
                            label="Precio"
                            type="number"
                            value={plan.price}
                            onChange={(value) =>
                              updateItem("pricing", plan.id, { price: Number(value) || 0 })
                            }
                          />
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <Field
                            label="Moneda"
                            value={plan.currency}
                            onChange={(value) => updateItem("pricing", plan.id, { currency: value })}
                          />
                          <Toggle
                            label="Popular"
                            description="Se destaca en la web"
                            checked={plan.popular}
                            onChange={(checked) =>
                              updateItem("pricing", plan.id, { popular: checked })
                            }
                          />
                        </div>
                        <div className="mt-3">
                          <Field
                            label="Descripción breve"
                            value={plan.description}
                            onChange={(value) =>
                              updateItem("pricing", plan.id, { description: value })
                            }
                          />
                        </div>
                        <div className="mt-3">
                          <TextArea
                            label="Características (una por línea)"
                            value={plan.features.join("\n")}
                            onChange={(value) =>
                              updateItem("pricing", plan.id, {
                                features: value.split("\n").map((item) => item.trim()).filter(Boolean),
                              })
                            }
                            rows={6}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              ) : null}

              {activeTab === "testimonios" ? (
                <Panel
                  title={`Testimonios (${data.testimonials.length})`}
                  description="Edita las opiniones que aparecen en la web."
                  action={
                    <button
                      onClick={() =>
                        updateData((current) => ({
                          ...current,
                          testimonials: [
                            ...current.testimonials,
                            {
                              id: `testimonio-${Date.now()}`,
                              quote: "Escribe aquí la opinión del cliente.",
                              author: "Nombre del cliente",
                              type: "Servicio realizado",
                              rating: 5,
                            },
                          ],
                        }))
                      }
                      className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-semibold text-black transition-colors hover:bg-[var(--accent-2)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Agregar
                    </button>
                  }
                >
                  <div className="grid gap-4 lg:grid-cols-2">
                    {data.testimonials.map((testimonial, index) => (
                      <div
                        key={testimonial.id}
                        className="rounded-2xl border border-white/8 bg-[#080808] p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-wider text-white/28">
                            Testimonio {String(index + 1).padStart(2, "0")}
                          </span>
                          <button
                            onClick={() => removeItem("testimonials", testimonial.id)}
                            className="rounded-lg p-1.5 text-white/25 hover:bg-red-500/10 hover:text-red-400"
                            aria-label="Eliminar testimonio"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <TextArea
                          label="Opinión"
                          value={testimonial.quote}
                          onChange={(value) =>
                            updateItem("testimonials", testimonial.id, { quote: value })
                          }
                          rows={3}
                        />
                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <Field
                            label="Cliente"
                            value={testimonial.author}
                            onChange={(value) =>
                              updateItem("testimonials", testimonial.id, { author: value })
                            }
                          />
                          <Field
                            label="Servicio"
                            value={testimonial.type}
                            onChange={(value) =>
                              updateItem("testimonials", testimonial.id, { type: value })
                            }
                          />
                        </div>
                        <div className="mt-3">
                          <Select
                            label="Calificación"
                            value={String(testimonial.rating)}
                            onChange={(value) =>
                              updateItem("testimonials", testimonial.id, {
                                rating: Number(value) || 5,
                              })
                            }
                            options={[5, 4, 3, 2, 1].map((rating) => ({
                              value: String(rating),
                              label: `${rating} estrellas`,
                            }))}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              ) : null}

              {activeTab === "contacto" ? (
                <>
                  <Panel title="Datos de contacto" description="Se muestran en toda la web y en WhatsApp.">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Teléfono visible"
                        value={data.brand.phone}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, phone: value },
                          }))
                        }
                      />
                      <Field
                        label="WhatsApp (solo números con lada)"
                        value={data.brand.whatsapp}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, whatsapp: value },
                          }))
                        }
                        hint="Ejemplo: 528994200621 (52 + 10 dígitos)."
                      />
                      <Field
                        label="Correo electrónico"
                        value={data.brand.email}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, email: value },
                          }))
                        }
                      />
                      <Field
                        label="Ciudad / zona"
                        value={data.brand.city}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, city: value },
                          }))
                        }
                      />
                    </div>
                    <Field
                      label="Dirección"
                      value={data.brand.address}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          brand: { ...current.brand, address: value },
                        }))
                      }
                    />
                    <TextArea
                      label="Mensaje inicial de WhatsApp"
                      value={data.brand.whatsappMessage}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          brand: { ...current.brand, whatsappMessage: value },
                        }))
                      }
                      rows={2}
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Instagram (URL)"
                        value={data.brand.instagram}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, instagram: value },
                          }))
                        }
                        placeholder="https://instagram.com/tu-negocio"
                      />
                      <Field
                        label="Facebook (URL)"
                        value={data.brand.facebook}
                        onChange={(value) =>
                          updateData((current) => ({
                            ...current,
                            brand: { ...current.brand, facebook: value },
                          }))
                        }
                        placeholder="https://facebook.com/tu-negocio"
                      />
                    </div>
                  </Panel>

                  <Panel title="Horarios" description="Se muestran en el pie de página.">
                    <div className="space-y-3">
                      {Object.entries(data.brand.hours).map(([day, hours], index) => (
                        <div key={`${day}-${index}`} className="grid gap-2 sm:grid-cols-[1fr_1fr_36px]">
                          <input
                            value={day}
                            onChange={(event) => {
                              const entries = Object.entries(data.brand.hours)
                              entries[index] = [event.target.value, hours]
                              updateData((current) => ({
                                ...current,
                                brand: { ...current.brand, hours: Object.fromEntries(entries) },
                              }))
                            }}
                            className="rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-[var(--accent-2)]/40 focus:outline-none"
                            aria-label="Día"
                          />
                          <input
                            value={hours}
                            onChange={(event) => {
                              const entries = Object.entries(data.brand.hours)
                              entries[index] = [day, event.target.value]
                              updateData((current) => ({
                                ...current,
                                brand: { ...current.brand, hours: Object.fromEntries(entries) },
                              }))
                            }}
                            className="rounded-xl border border-white/10 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-[var(--accent-2)]/40 focus:outline-none"
                            aria-label="Horario"
                          />
                          <button
                            onClick={() => {
                              const entries = Object.entries(data.brand.hours).filter(
                                (_, itemIndex) => itemIndex !== index,
                              )
                              updateData((current) => ({
                                ...current,
                                brand: { ...current.brand, hours: Object.fromEntries(entries) },
                              }))
                            }}
                            className="flex items-center justify-center rounded-xl border border-white/10 text-white/30 transition-colors hover:border-red-500/25 hover:text-red-400"
                            aria-label="Quitar horario"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          updateData((current) => ({
                            ...current,
                            brand: {
                              ...current.brand,
                              hours: { ...current.brand.hours, "Nuevo día": "Cerrado" },
                            },
                          }))
                        }
                        className="inline-flex items-center gap-1.5 text-[11px] text-white/40 transition-colors hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Agregar horario
                      </button>
                    </div>
                  </Panel>

                  <Panel title="Mapa" description="Pega el enlace embed de Google Maps.">
                    <TextArea
                      label="URL del mapa"
                      value={data.brand.mapEmbed}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          brand: { ...current.brand, mapEmbed: value },
                        }))
                      }
                      rows={4}
                      hint="En Google Maps: Compartir → Insertar un mapa → copiar solo el valor de src."
                    />
                    <div className="overflow-hidden rounded-xl border border-white/8">
                      <iframe
                        src={data.brand.mapEmbed}
                        width="100%"
                        height="220"
                        style={{ border: 0, filter: "brightness(0.7) invert(1) contrast(1.1)" }}
                        loading="lazy"
                        title="Vista previa del mapa"
                      />
                    </div>
                  </Panel>
                </>
              ) : null}

              {activeTab === "mensajes" ? (
                <Panel
                  title={`Mensajes (${messages.length})`}
                  description="Solicitudes guardadas desde el formulario de contacto de este navegador."
                  action={
                    <div className="flex flex-shrink-0 items-center gap-2">
                      <button
                        onClick={exportCsv}
                        disabled={messages.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/50 transition-colors hover:text-white disabled:opacity-30"
                      >
                        <Download className="h-3 w-3" />
                        CSV
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm("¿Eliminar todos los mensajes guardados?")) {
                            clearMessages()
                            showNotice("Mensajes eliminados")
                          }
                        }}
                        disabled={messages.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/50 transition-colors hover:border-red-500/25 hover:text-red-400 disabled:opacity-30"
                      >
                        <Trash2 className="h-3 w-3" />
                        Vaciar
                      </button>
                    </div>
                  }
                >
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMessageFilter("all")}
                      className={`rounded-full px-3 py-1.5 text-[11px] transition-colors ${
                        messageFilter === "all"
                          ? "bg-white text-black"
                          : "border border-white/8 text-white/45 hover:text-white"
                      }`}
                    >
                      Todos ({messages.length})
                    </button>
                    <button
                      onClick={() => setMessageFilter("unread")}
                      className={`rounded-full px-3 py-1.5 text-[11px] transition-colors ${
                        messageFilter === "unread"
                          ? "bg-white text-black"
                          : "border border-white/8 text-white/45 hover:text-white"
                      }`}
                    >
                      Sin leer ({unreadCount})
                    </button>
                  </div>

                  {filteredMessages.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center">
                      <MessageSquare className="mx-auto h-8 w-8 text-white/15" />
                      <p className="mt-3 text-sm text-white/35">No hay mensajes por aquí.</p>
                      <p className="mt-1 text-[11px] text-white/22">
                        Las consultas enviadas desde el formulario aparecerán en esta bandeja.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredMessages.map((message) => (
                        <div
                          key={message.id}
                          className={`rounded-2xl border p-4 transition-colors ${
                            message.read
                              ? "border-white/6 bg-[#080808]"
                              : "border-[var(--accent-2)]/18 bg-[var(--accent-2)]/[0.025]"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-1 h-2 w-2 flex-shrink-0 rounded-full ${
                                  message.read ? "bg-white/15" : "bg-[var(--accent-2)]"
                                }`}
                              />
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="text-sm font-semibold text-white">{message.name}</h3>
                                  <span className="rounded-full border border-white/8 bg-white/[0.035] px-2 py-0.5 text-[9px] text-white/42">
                                    {message.service || "Sin servicio"}
                                  </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-white/32">
                                  <span className="inline-flex items-center gap-1">
                                    <Phone className="h-2.5 w-2.5" />
                                    {message.phone}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Mail className="h-2.5 w-2.5" />
                                    {message.email}
                                  </span>
                                  <span>{formatDate(message.date)}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <a
                                href={`https://wa.me/${toWhatsAppNumber(message.phone)}?text=${encodeURIComponent(
                                  `Hola ${message.name}, soy de ADSAYA. Recibimos tu consulta sobre ${message.service || "tu proyecto"}.`,
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg p-2 text-white/30 transition-colors hover:bg-[#25D366]/10 hover:text-[#25D366]"
                                aria-label="Responder por WhatsApp"
                              >
                                <MessageSquare className="h-4 w-4" />
                              </a>
                              <button
                                onClick={() => markMessage(message.id, !message.read)}
                                className="rounded-lg p-2 text-white/30 transition-colors hover:bg-white/5 hover:text-white"
                                aria-label={message.read ? "Marcar sin leer" : "Marcar leído"}
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => deleteMessage(message.id)}
                                className="rounded-lg p-2 text-white/30 transition-colors hover:bg-red-500/10 hover:text-red-400"
                                aria-label="Eliminar mensaje"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-white/58">
                            {message.message}
                          </p>
                          {message.size ? (
                            <p className="mt-2 text-[10px] text-white/28">
                              Tamaño aproximado: {message.size}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  )}
                </Panel>
              ) : null}

              {activeTab === "ajustes" ? (
                <>
                  <Panel
                    title="Apariencia"
                    description="Personaliza el acento visual y los efectos de la web."
                  >
                    <div>
                      <span className="mb-3 block text-xs font-medium text-white/55">
                        Color de acento
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {accentOptions.map((option) => (
                          <button
                            key={option.value}
                            onClick={() =>
                              updateData((current) => ({
                                ...current,
                                effects: { ...current.effects, accent: option.value },
                              }))
                            }
                            className={`rounded-xl border p-3 text-left transition-all ${
                              data.effects.accent === option.value
                                ? "border-[var(--accent-2)]/50 bg-white/[0.04]"
                                : "border-white/8 hover:border-white/16"
                            }`}
                          >
                            <span
                              className={`block h-6 rounded-lg bg-gradient-to-r ${option.className}`}
                            />
                            <span className="mt-2 flex items-center justify-between text-[10px] text-white/50">
                              {option.label}
                              {data.effects.accent === option.value ? (
                                <Check className="h-3 w-3 text-[var(--accent-2)]" />
                              ) : null}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Toggle
                        label="Efectos visuales"
                        description="Animaciones de fondo, brillos y transiciones."
                        checked={data.effects.enabled}
                        onChange={(checked) =>
                          updateData((current) => ({
                            ...current,
                            effects: { ...current.effects, enabled: checked },
                          }))
                        }
                      />
                      <Toggle
                        label="Luz que sigue al cursor"
                        description="Efecto de iluminación en la portada."
                        checked={data.effects.spotlight}
                        onChange={(checked) =>
                          updateData((current) => ({
                            ...current,
                            effects: { ...current.effects, spotlight: checked },
                          }))
                        }
                      />
                    </div>
                  </Panel>

                  <Panel title="Seguridad" description="Cambia la contraseña de acceso al panel.">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Nueva contraseña"
                        type="password"
                        value={newPassword}
                        onChange={setNewPassword}
                        placeholder="Mínimo 6 caracteres"
                      />
                      <Field
                        label="Confirmar contraseña"
                        type="password"
                        value={newPasswordConfirm}
                        onChange={setNewPasswordConfirm}
                        placeholder="Repite la contraseña"
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (newPassword.length < 6) {
                          showNotice("Usa al menos 6 caracteres")
                          return
                        }
                        if (newPassword !== newPasswordConfirm) {
                          showNotice("Las contraseñas no coinciden")
                          return
                        }
                        changeAdminPassword(newPassword)
                        setNewPassword("")
                        setNewPasswordConfirm("")
                        showNotice("Contraseña actualizada")
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-black transition-colors hover:bg-[var(--accent-2)]"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Actualizar contraseña
                    </button>
                    <div className="flex items-start gap-2 rounded-xl border border-white/8 bg-[#080808] px-3.5 py-3 text-[10px] leading-relaxed text-white/32">
                      <Lock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                      <span>
                        El usuario siempre es <strong className="text-white/60">admin</strong>. Esta
                        protección es local; para seguridad real se necesita autenticación del lado
                        del servidor.
                      </span>
                    </div>
                  </Panel>

                  <Panel title="Respaldo" description="Descarga o restaura el contenido y las fotos.">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        onClick={exportJson}
                        className="flex items-center justify-between rounded-xl border border-white/8 bg-[#080808] px-4 py-3 text-left transition-colors hover:border-white/16"
                      >
                        <span>
                          <span className="block text-xs font-medium text-white/75">
                            Exportar contenido
                          </span>
                          <span className="mt-0.5 block text-[10px] text-white/30">
                            Descarga un archivo JSON
                          </span>
                        </span>
                        <Download className="h-4 w-4 text-white/35" />
                      </button>

                      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/8 bg-[#080808] px-4 py-3 transition-colors hover:border-white/16">
                        <span>
                          <span className="block text-xs font-medium text-white/75">
                            Importar contenido
                          </span>
                          <span className="mt-0.5 block text-[10px] text-white/30">
                            Restaura desde un JSON
                          </span>
                        </span>
                        <Upload className="h-4 w-4 text-white/35" />
                        <input
                          type="file"
                          accept="application/json,.json"
                          className="hidden"
                          onChange={(event) => {
                            void importJson(event.target.files?.[0])
                            event.target.value = ""
                          }}
                        />
                      </label>
                    </div>

                    <div className="rounded-xl border border-red-500/12 bg-red-500/[0.025] p-4">
                      <p className="text-xs font-medium text-red-300/80">Restablecer contenido</p>
                      <p className="mt-1 text-[10px] leading-relaxed text-white/30">
                        Vuelve a los textos, precios y fotos originales de ADSAYA. Los mensajes no se
                        eliminan.
                      </p>
                      <button
                        onClick={() => {
                          if (window.confirm("¿Restablecer todo el contenido original?")) {
                            resetData()
                            showNotice("Contenido restablecido")
                          }
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-red-500/20 px-3.5 py-1.5 text-[10px] text-red-300 transition-colors hover:bg-red-500/10"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Restablecer
                      </button>
                    </div>
                  </Panel>

                  <Panel title="Información" description="Estado actual del panel.">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-white/8 bg-[#080808] p-4">
                        <ImageIcon className="h-4 w-4 text-white/30" />
                        <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                          {data.portfolio.length}
                        </p>
                        <p className="text-[10px] text-white/30">Proyectos</p>
                      </div>
                      <div className="rounded-xl border border-white/8 bg-[#080808] p-4">
                        <FileText className="h-4 w-4 text-white/30" />
                        <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                          {data.services.length}
                        </p>
                        <p className="text-[10px] text-white/30">Servicios</p>
                      </div>
                      <div className="rounded-xl border border-white/8 bg-[#080808] p-4">
                        <MessageSquare className="h-4 w-4 text-white/30" />
                        <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                          {messages.length}
                        </p>
                        <p className="text-[10px] text-white/30">Mensajes</p>
                      </div>
                    </div>
                    <p className="text-[10px] leading-relaxed text-white/28">
                      Los cambios se guardan automáticamente en el almacenamiento de este navegador.
                      Para publicarlos a todos los visitantes, exporta el JSON y actualiza los datos
                      del proyecto, o sube las imágenes a <code className="text-white/50">public/proyectos</code>.
                    </p>
                  </Panel>
                </>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {notice ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-white/12 bg-[#141414] px-4 py-2.5 text-xs text-white shadow-2xl"
          >
            <span className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[var(--accent-2)]" />
              {notice}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="fixed bottom-4 right-4 z-30 hidden lg:block">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0b0b]/80 px-3.5 py-2 text-[10px] text-white/45 shadow-xl backdrop-blur-xl transition-colors hover:text-white"
        >
          <Sparkles className="h-3 w-3 text-[var(--accent-2)]" />
          {data.brand.name}
          <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}
