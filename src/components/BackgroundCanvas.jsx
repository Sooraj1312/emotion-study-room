import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Simple rain effect using animated divs
function RainEffect({ speed }) {
  const drops = Array.from({ length: 50 })
  return (
    <div className="absolute inset-0 pointer-events-none">
      {drops.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            height: `${Math.random() * 20 + 10}px`,
            top: '-10px',
          }}
          animate={{
            y: ['0vh', '110vh'],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: (1 + Math.random()) / speed,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}

function SpaceEffect({ speed }) {
  const stars = Array.from({ length: 100 })
  return (
    <div className="absolute inset-0 pointer-events-none">
      {stars.map((_, i) => {
        const size = Math.random() * 3 + 1
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: (2 + Math.random() * 3) / speed,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 3,
            }}
          />
        )
      })}
    </div>
  )
}

// Floating particles (for library / default)
function ParticleEffect({ count, speed }) {
  const particles = Array.from({ length: count })
  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/10"
          style={{
            width: 4,
            height: 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: (2 + Math.random() * 4) / speed,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}

export default function BackgroundCanvas({ type, mood }) {
  const speed = mood === 'calm' ? 0.3 : mood === 'focused' ? 0.1 : 1.2
  const count = mood === 'calm' ? 30 : mood === 'focused' ? 10 : 80

  const renderEffect = () => {
    switch (type) {
      case 'rain':
        return <RainEffect speed={speed} />
      case 'stars':
        return <SpaceEffect speed={speed} />
      case 'particles':
      case 'cyber':
        return <ParticleEffect count={count} speed={speed} />
      default:
        return <ParticleEffect count={count} speed={speed} />
    }
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {renderEffect()}
      {/* Optional color overlay based on mood */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: mood === 'calm' ? 'rgba(0,0,0,0.2)' : mood === 'energetic' ? 'rgba(255,100,0,0.1)' : 'transparent',
        }}
      />
    </div>
  )
}