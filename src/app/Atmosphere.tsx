import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

const colors = ['#ff7998', '#ed3e68', '#ffa6ad', '#ffd4a0', '#c92d54']

const stars = Array.from({ length: 44 }, (_, index) => ({
  x: (index * 37.73 + 3) % 100,
  y: (index * 23.17 + 7) % 100,
  size: 1 + (index % 4) * .65,
  delay: -(index % 13),
}))

export function Atmosphere({ rain }: { rain: boolean }) {
  return (
    <div className="atmosphere" aria-hidden="true">
      {stars.map(({ x, y, size, delay }, index) => (
        <i className="star" key={index} style={{
          left: `${x}%`, top: `${y}%`, width: size, height: size,
          animationDelay: `${delay}s`,
        }} />
      ))}
      {rain && Array.from({ length: 20 }, (_, index) => (
        <span className="rain" key={index} style={{
          left: `${(index * 37.73 + 2) % 100}%`,
          fontSize: 10 + index % 6 * 4,
          color: colors[index % colors.length],
          animationDuration: `${12 + index % 8}s`,
          animationDelay: `${-index * 1.37}s`,
          '--drift': `${index % 2 ? 55 : -55}px`,
        } as CSSProperties}>♥</span>
      ))}
    </div>
  )
}

export function makeBurst() {
  const reach = Math.min(window.innerWidth, window.innerHeight) * .62

  return Array.from({ length: 76 }, (_, index) => {
    const angle = index * 2.39996
    const distance = reach * (.28 + Math.random() * .82)

    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: index < 48 ? 8 + Math.random() * 20 : 3 + Math.random() * 5,
      duration: .75 + Math.random() * .85,
      rotate: Math.random() * 180 - 90,
      color: colors[index % colors.length],
      heart: index < 48,
    }
  })
}

export function Burst({ pieces }: { pieces: ReturnType<typeof makeBurst> }) {
  return (
    <div className="burst" aria-hidden="true">
      {pieces.map(({ x, y, size, duration, rotate, color, heart }, index) => (
        <motion.span key={index} style={{ color, fontSize: size }}
          initial={{ opacity: 0, scale: .35 }}
          animate={{ opacity: [0, 1, .85, 0], x, y, rotate, scale: [.35, 1.2, .7] }}
          transition={{ duration, ease: 'easeOut' }}>
          {heart ? '♥' : '✦'}
        </motion.span>
      ))}
    </div>
  )
}
