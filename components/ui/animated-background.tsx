"use client"

import { motion } from 'framer-motion'

const floatingShapes = [
  { id: 1, size: 300, x: "10%", y: "20%", duration: 25, delay: 0 },
  { id: 2, size: 200, x: "80%", y: "15%", duration: 30, delay: 2 },
  { id: 3, size: 250, x: "70%", y: "70%", duration: 28, delay: 1 },
  { id: 4, size: 180, x: "20%", y: "75%", duration: 32, delay: 3 },
  { id: 5, size: 220, x: "50%", y: "50%", duration: 26, delay: 1.5 },
  { id: 6, size: 150, x: "90%", y: "45%", duration: 24, delay: 2.5 },
  { id: 7, size: 280, x: "5%", y: "50%", duration: 29, delay: 0.5 },
]

const geometricLines = [
  { id: 1, width: 400, rotation: 45, x: "15%", y: "30%", duration: 20 },
  { id: 2, width: 300, rotation: -30, x: "75%", y: "25%", duration: 25 },
  { id: 3, width: 350, rotation: 60, x: "60%", y: "65%", duration: 22 },
  { id: 4, width: 250, rotation: -45, x: "25%", y: "70%", duration: 28 },
]

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs with blur */}
      {floatingShapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: `radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)`,
            filter: 'blur(60px)',
          }}
          initial={{ 
            x: 0, 
            y: 0,
            scale: 1,
            opacity: 0 
          }}
          animate={{ 
            x: [0, 50, -30, 20, 0],
            y: [0, -40, 30, -20, 0],
            scale: [1, 1.2, 0.9, 1.1, 1],
            opacity: [0.3, 0.6, 0.4, 0.5, 0.3]
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Geometric lines */}
      {geometricLines.map((line) => (
        <motion.div
          key={`line-${line.id}`}
          className="absolute"
          style={{
            width: line.width,
            height: 1,
            left: line.x,
            top: line.y,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
            transformOrigin: 'center',
            rotate: line.rotation,
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ 
            opacity: [0, 0.5, 0.2, 0.4, 0],
            scaleX: [0, 1, 0.8, 1, 0],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Floating particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full bg-white/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Rotating ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.03)',
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Second rotating ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 800,
          height: 800,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.02)',
        }}
        animate={{ rotate: -360 }}
        transition={{
          duration: 90,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Morphing shape */}
      <motion.div
        className="absolute top-1/4 right-1/4"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          borderRadius: [
            "60% 40% 30% 70%/60% 30% 70% 40%",
            "30% 60% 70% 40%/50% 60% 30% 60%",
            "60% 40% 30% 70%/60% 30% 70% 40%"
          ],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Horizontal moving lines */}
      <motion.div
        className="absolute top-1/3 left-0 w-full h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <motion.div
        className="absolute top-2/3 left-0 w-full h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)',
        }}
        animate={{
          x: ['100%', '-100%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  )
}
