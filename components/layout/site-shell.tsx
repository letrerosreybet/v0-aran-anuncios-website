"use client"

import type { ReactNode } from "react"
import { accentThemeClass } from "@/lib/site-data"
import { useSiteData } from "@/components/providers/site-data-provider"

export function SiteShell({ children }: { children: ReactNode }) {
  const { data } = useSiteData()

  return (
    <main
      className={`min-h-screen overflow-x-clip bg-[#050505] ${accentThemeClass[data.effects.accent]}`}
    >
      {children}
    </main>
  )
}
