"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react"
import { useSiteData } from "@/components/providers/site-data-provider"
import type { PortfolioItem } from "@/lib/site-data"

function ProjectImage({
  item,
  className,
  sizes,
  priority = false,
}: {
  item: PortfolioItem
  className: string
  sizes: string
  priority?: boolean
}) {
  if (item.image.startsWith("data:")) {
    return (
      // Uploaded images are stored as data URLs, which next/image cannot optimize.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={item.image} alt={item.name} className={className} />
    )
  }

  return (
    <Image
      src={item.image}
      alt={item.name}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}

export function Portfolio() {
  const { data } = useSiteData()
  const [activeCategory, setActiveCategory] = useState("todos")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const section = data.sections.portfolio

  const filteredItems =
    activeCategory === "todos"
      ? data.portfolio
      : data.portfolio.filter((item) => item.category === activeCategory)

  const selectedIndex = filteredItems.findIndex((item) => item.id === selectedId)
  const selectedImage = selectedIndex >= 0 ? filteredItems[selectedIndex] : null

  const close = useCallback(() => setSelectedId(null), [])
  const next = useCallback(() => {
    if (filteredItems.length < 2 || selectedIndex < 0) return
    setSelectedId(filteredItems[(selectedIndex + 1) % filteredItems.length].id)
  }, [filteredItems, selectedIndex])
  const previous = useCallback(() => {
    if (filteredItems.length < 2 || selectedIndex < 0) return
    setSelectedId(filteredItems[(selectedIndex - 1 + filteredItems.length) % filteredItems.length].id)
  }, [filteredItems, selectedIndex])

  useEffect(() => {
    if (!selectedImage) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") next()
      if (event.key === "ArrowLeft") previous()
    }
    window.addEventListener("keydown", handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [selectedImage, close, next, previous])

  return (
    <section id="proyectos" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,var(--accent-2),transparent_40%)] opacity-[0.035]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.3em] text-[var(--accent-2)]/80">
            {section.eyebrow}
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {section.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-sans)] text-sm leading-relaxed text-white/48 sm:text-base">
            {section.description}
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {data.categories.map((category) => {
            const isActive = activeCategory === category.id
            const count =
              category.id === "todos"
                ? data.portfolio.length
                : data.portfolio.filter((item) => item.category === category.id).length
            if (count === 0) return null
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive ? "text-black" : "text-white/50 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeCategory"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                  />
                ) : null}
                <span className="relative">{category.label}</span>
                <span
                  className={`relative ml-1.5 text-[10px] ${
                    isActive ? "text-black/45" : "text-white/25"
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.button
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.2) }}
                  className={`group relative overflow-hidden rounded-2xl border border-white/8 bg-[#0d0d0d] text-left ${
                    index === 0 ? "sm:col-span-2 sm:row-span-2 xl:col-span-2 xl:row-span-2" : ""
                  }`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      index === 0 ? "aspect-[4/3] sm:aspect-auto sm:h-full" : "aspect-[4/3]"
                    }`}
                  >
                    <ProjectImage
                      item={item}
                      priority={index === 0}
                      sizes={
                        index === 0
                          ? "(max-width: 640px) 100vw, (max-width: 1280px) 66vw, 50vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      }
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-65 transition-opacity duration-500 group-hover:opacity-90" />
                    <div className="absolute inset-0 bg-[var(--accent-2)]/0 transition-colors duration-500 group-hover:bg-[var(--accent-2)]/[0.025]" />

                    <div className="absolute left-4 top-4">
                      <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-wider text-white/75 backdrop-blur-md">
                        {item.type}
                      </span>
                    </div>

                    <div className="absolute right-4 top-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 backdrop-blur-md">
                        <ZoomIn className="h-4 w-4 text-white" />
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <h3
                        className={`font-[family-name:var(--font-display)] font-semibold text-white ${
                          index === 0 ? "text-lg sm:text-2xl" : "text-base"
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-white/48">{item.description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/12 py-20 text-center text-sm text-white/40">
            Aún no hay proyectos en esta categoría.
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-white/30">
          <span className="h-px w-8 bg-white/15" />
          Toca cualquier proyecto para ampliarlo
          <span className="h-px w-8 bg-white/15" />
        </div>
      </div>

      <AnimatePresence>
        {selectedImage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/96 p-3 backdrop-blur-xl sm:p-6"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white transition-colors hover:bg-white/15 sm:right-6 sm:top-6"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(event) => {
                event.stopPropagation()
                previous()
              }}
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-black/50 text-white/75 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white sm:left-6"
              aria-label="Proyecto anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={(event) => {
                event.stopPropagation()
                next()
              }}
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-black/50 text-white/75 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white sm:right-6"
              aria-label="Proyecto siguiente"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={selectedImage.id}
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative max-h-[72vh] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
                <div className="relative aspect-[4/3] w-full">
                  <ProjectImage
                    item={selectedImage}
                    sizes="(max-width: 1200px) 100vw, 1100px"
                    priority
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                <div>
                  <span className="inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/55">
                    {selectedImage.type}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                    {selectedImage.name}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-white/45">
                    {selectedImage.description}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-white/35">
                  <span className="flex items-center gap-1.5">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <ArrowRight className="h-3.5 w-3.5" />
                    Navegar
                  </span>
                  <span className="font-[family-name:var(--font-sans)]">
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredItems.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
