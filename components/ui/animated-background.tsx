"use client"

import { motion, useReducedMotion } from "framer-motion"

const shapes = [
  { id: 1, size: 320, x: "8%", y: "18%", duration: 28, delay: 0, color: "var(--accent-1)" },
  { id: 2, size: 230, x: "78%", y: "12%", duration: 32, delay: 2, color: "var(--accent-2)" },
  { id: 3, size: 270, x: "68%", y: "70%", duration: 30, delay: 1, color: "var(--accent-3)" },
  { id: 4, size: 190, x: "18%", y: "76%", duration: 34, delay: 3, color: "var(--accent-2)" },
  { id: 5, size: 240, x: "48%", y: "48%", duration: 27, delay: 1.5, color: "var(--accent-1)" },
  { id: 6, size: 160, x: "90%", y: "44%", duration: 25, delay: 2.5, color: "var(--accent-3)" },
]

const lines = [
  { id: 1, width: 420, rotation: 42, x: "12%", y: "30%", duration: 24 },
  { id: 2, width: 320, rotation: -32, x: "72%", y: "24%", duration: 29 },
  { id: 3, width: 360, rotation: 58, x: "58%", y: "68%", duration: 26 },
  { id: 4, width: 260, rotation: -48, x: "22%", y: "72%", duration: 32 },
]

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  duration: 9 + (index % 7) * 1.3,
  delay: (index % 9) * 0.55,
  size: index % 5 === 0 ? 2 : 1,
}))

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[12%] top-[20%] h-72 w-72 rounded-full bg-[var(--accent-1)] opacity-[0.04] blur-[120px]" />
        <div className="absolute right-[10%] top-[18%] h-64 w-64 rounded-full bg-[var(--accent-2)] opacity-[0.035] blur-[110px]" />
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: `radial-gradient(circle, ${shape.color} 0%, transparent 70%)`,
            filter: "blur(55px)",
          }}
          animate={{
            x: [0, 44, -24, 18, 0],
            y: [0, -34, 24, -16, 0],
            scale: [1, 1.16, 0.94, 1.08, 1],
            opacity: [0.16, 0.34, 0.2, 0.3, 0.16],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {lines.map((line) => (
        <motion.div
          key={`line-${line.id}`}
          className="absolute"
          style={{
            width: line.width,
            height: 1,
            left: line.x,
            top: line.y,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.11), transparent)",
            transformOrigin: "center",
            rotate: line.rotation,
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{
            opacity: [0, 0.5, 0.22, 0.38, 0],
            scaleX: [0, 1, 0.82, 1, 0],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {particles.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className="absolute rounded-full bg-white/20"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0, 0.55, 0],
            scale: [0, 1.4, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.025]"
        style={{ width: 620, height: 620 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.018]"
        style={{ width: 840, height: 840 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute top-[22%] right-[20%]"
        style={{
          width: 380,
          height: 380,
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.025) 0%, transparent 70%)",
          filter: "blur(35px)",
        }}
        animate={{
          borderRadius: [
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "30% 60% 70% 40% / 50% 60% 30% 60%",
            "60% 40% 30% 70% / 60% 30% 70% 40%",
          ],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-0 top-1/3 h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.045) 50%, transparent 100%)",
        }}
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />
    </div>
  )
}
