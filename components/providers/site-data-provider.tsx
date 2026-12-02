"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  defaultAdminPassword,
  defaultSiteData,
  type SiteData,
} from "@/lib/site-data"

export const SITE_DATA_KEY = "adsaya_site_v1"
export const MESSAGES_KEY = "adsaya_messages_v1"
export const ADMIN_PASSWORD_KEY = "adsaya_admin_password_v1"
export const ADMIN_SESSION_KEY = "adsaya_admin_session_v1"

export type ContactMessage = {
  id: string
  date: string
  name: string
  phone: string
  email: string
  service: string
  size: string
  message: string
  read: boolean
}

type SiteDataContextValue = {
  data: SiteData
  ready: boolean
  updateData: (updater: (current: SiteData) => SiteData) => void
  replaceData: (next: SiteData) => void
  resetData: () => void
  messages: ContactMessage[]
  addMessage: (message: Omit<ContactMessage, "id" | "date" | "read">) => void
  markMessage: (id: string, read: boolean) => void
  deleteMessage: (id: string) => void
  clearMessages: () => void
  adminPassword: string
  changeAdminPassword: (password: string) => void
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null)

function cloneDefaults(): SiteData {
  return JSON.parse(JSON.stringify(defaultSiteData)) as SiteData
}

function readLocalStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeLocalStorage(key: string, value: unknown) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable in private browsing. The UI still works for the session.
  }
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultSiteData)
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [adminPassword, setAdminPassword] = useState(defaultAdminPassword)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const storedData = readLocalStorage<SiteData | null>(SITE_DATA_KEY, null)
    const storedMessages = readLocalStorage<ContactMessage[]>(MESSAGES_KEY, [])
    const storedPassword = window.localStorage.getItem(ADMIN_PASSWORD_KEY)

    if (storedData?.brand && Array.isArray(storedData.portfolio)) {
      setData({
        ...cloneDefaults(),
        ...storedData,
        brand: { ...defaultSiteData.brand, ...storedData.brand },
        hero: { ...defaultSiteData.hero, ...storedData.hero },
        sections: { ...defaultSiteData.sections, ...storedData.sections },
        effects: { ...defaultSiteData.effects, ...storedData.effects },
      })
    }

    if (Array.isArray(storedMessages)) setMessages(storedMessages)
    if (storedPassword) setAdminPassword(storedPassword)
    setReady(true)
  }, [])

  const persistData = useCallback((next: SiteData) => {
    setData(next)
    writeLocalStorage(SITE_DATA_KEY, next)
  }, [])

  const updateData = useCallback(
    (updater: (current: SiteData) => SiteData) => {
      setData((current) => {
        const next = updater(current)
        writeLocalStorage(SITE_DATA_KEY, next)
        return next
      })
    },
    [],
  )

  const replaceData = useCallback(
    (next: SiteData) => {
      const merged: SiteData = {
        ...cloneDefaults(),
        ...next,
        brand: { ...defaultSiteData.brand, ...next.brand },
        hero: { ...defaultSiteData.hero, ...next.hero },
        sections: { ...defaultSiteData.sections, ...next.sections },
        effects: { ...defaultSiteData.effects, ...next.effects },
      }
      persistData(merged)
    },
    [persistData],
  )

  const resetData = useCallback(() => {
    const next = cloneDefaults()
    persistData(next)
  }, [persistData])

  const addMessage = useCallback(
    (message: Omit<ContactMessage, "id" | "date" | "read">) => {
      setMessages((current) => {
        const next: ContactMessage[] = [
          {
            ...message,
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            date: new Date().toISOString(),
            read: false,
          },
          ...current,
        ]
        writeLocalStorage(MESSAGES_KEY, next)
        return next
      })
    },
    [],
  )

  const markMessage = useCallback((id: string, read: boolean) => {
    setMessages((current) => {
      const next = current.map((item) => (item.id === id ? { ...item, read } : item))
      writeLocalStorage(MESSAGES_KEY, next)
      return next
    })
  }, [])

  const deleteMessage = useCallback((id: string) => {
    setMessages((current) => {
      const next = current.filter((item) => item.id !== id)
      writeLocalStorage(MESSAGES_KEY, next)
      return next
    })
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
    writeLocalStorage(MESSAGES_KEY, [])
  }, [])

  const changeAdminPassword = useCallback((password: string) => {
    const clean = password.trim()
    if (!clean) return
    setAdminPassword(clean)
    window.localStorage.setItem(ADMIN_PASSWORD_KEY, clean)
  }, [])

  useEffect(() => {
    if (!ready) return

    const sync = (event: StorageEvent) => {
      if (event.key === SITE_DATA_KEY && event.newValue) {
        try {
          setData(JSON.parse(event.newValue) as SiteData)
        } catch {
          // Ignore malformed cross-tab updates.
        }
      }
      if (event.key === MESSAGES_KEY && event.newValue) {
        try {
          setMessages(JSON.parse(event.newValue) as ContactMessage[])
        } catch {
          // Ignore malformed cross-tab updates.
        }
      }
      if (event.key === ADMIN_PASSWORD_KEY && event.newValue) {
        setAdminPassword(event.newValue)
      }
    }

    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [ready])

  const value = useMemo<SiteDataContextValue>(
    () => ({
      data,
      ready,
      updateData,
      replaceData,
      resetData,
      messages,
      addMessage,
      markMessage,
      deleteMessage,
      clearMessages,
      adminPassword,
      changeAdminPassword,
    }),
    [
      data,
      ready,
      updateData,
      replaceData,
      resetData,
      messages,
      addMessage,
      markMessage,
      deleteMessage,
      clearMessages,
      adminPassword,
      changeAdminPassword,
    ],
  )

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}

export function useSiteData() {
  const context = useContext(SiteDataContext)
  if (!context) {
    throw new Error("useSiteData must be used inside SiteDataProvider")
  }
  return context
}
