import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Atmosphere, Burst, makeBurst } from './Atmosphere'
import { Letter } from './Letter'

function Heart() {
  return (
    <svg viewBox="0 0 200 190" className="heart-art" aria-hidden="true">
      <defs>
        <linearGradient id="heart-body" x1="0" x2=".78" y2="1">
          <stop stopColor="#ff92a7" />
          <stop offset=".28" stopColor="#ee4265" />
          <stop offset=".68" stopColor="#bb163d" />
          <stop offset="1" stopColor="#770e2a" />
        </linearGradient>
        <radialGradient id="heart-light" cx=".26" cy=".22" r=".62">
          <stop stopColor="#ffb3bb" stopOpacity=".58" />
          <stop offset="1" stopColor="#ff6385" stopOpacity="0" />
        </radialGradient>
        <path id="heart-shape" d="M100 173C84 160 12 113 10 65 8 19 62 2 90 33c4 4 7 9 10 14 3-5 6-10 10-14 28-31 82-14 80 32-2 48-74 95-90 108Z" />
      </defs>
      <use href="#heart-shape" fill="url(#heart-body)" stroke="#ff9ba8" strokeOpacity=".65" />
      <use href="#heart-shape" fill="url(#heart-light)" />
      <path d="M26 59c2-13 11-24 25-28" fill="none" stroke="#ffe2db" strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function App() {
  const reduced = Boolean(useReducedMotion())
  const [phase, setPhase] = useState<'intro' | 'burst' | 'letter'>('intro')
  const [pieces, setPieces] = useState<ReturnType<typeof makeBurst>>([])
  const heart = useRef<HTMLButtonElement>(null)
  const replaying = useRef(false)

  useEffect(() => {
    if (phase === 'burst') {
      const timer = window.setTimeout(() => setPhase('letter'), reduced ? 0 : 470)
      return () => window.clearTimeout(timer)
    }

    if (phase === 'intro' && replaying.current) {
      window.scrollTo(0, 0)
      heart.current?.focus({ preventScroll: true })
      replaying.current = false
    }
  }, [phase, reduced])

  useEffect(() => {
    if (phase !== 'letter' || pieces.length === 0) return
    // Retira as partículas depois que a última animação termina.
    const timer = window.setTimeout(() => setPieces([]), 1200)
    return () => window.clearTimeout(timer)
  }, [phase, pieces])

  function openLetter() {
    if (phase !== 'intro') return
    if (reduced) {
      setPhase('letter')
      return
    }
    setPieces(makeBurst())
    setPhase('burst')
  }

  function replay() {
    replaying.current = true
    setPieces([])
    setPhase('intro')
  }

  return (
    <main className={`stage relative isolate grid min-h-screen place-items-center ${phase === 'letter' ? 'stage-letter' : ''}`}>
      <Atmosphere rain={phase === 'letter' && !reduced} />
      {!reduced && pieces.length > 0 && <Burst pieces={pieces} />}
      <AnimatePresence>
        {phase !== 'letter' && (
          <motion.section className="intro relative w-full text-center" key="intro"
            aria-labelledby="intro-title"
            animate={{ opacity: phase === 'burst' ? 0 : 1 }}
            transition={{ duration: reduced ? 0 : .36, delay: phase === 'burst' ? .1 : 0 }}
            exit={{ opacity: 0, transition: { duration: 0 } }}>
            <header className="intro-header">
              <span className="ornament" aria-hidden="true">✦</span>
              <h1 id="intro-title">Dois anos <em>de nós</em></h1>
            </header>
            <div className="couple">
              {(['Ezio', 'Anna Laura'] as const).map((name, index) => (
                <motion.span className={`name name-${index}`} key={name}
                  initial={reduced ? false : { opacity: 0, y: 9 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : .85, delay: reduced ? 0 : .12 + index * .35 }}>
                  {name}
                </motion.span>
              ))}
              <div className="heart-area">
                <div className="halo" aria-hidden="true"><i /><i /><i /><i /></div>
                <motion.button ref={heart} type="button" className="heart-button"
                  aria-label="Abrir a carta" aria-describedby="heart-instruction" onClick={openLetter}
                  aria-disabled={phase === 'burst'}
                  animate={{ scale: phase === 'burst' ? [1, 1.42, 1.2] : 1 }}
                  transition={{ duration: reduced ? 0 : .38 }}>
                  <Heart />
                </motion.button>
              </div>
            </div>
            <p id="heart-instruction" className="invitation">Toque no coração...</p>
            <footer className="date"><span>2024 — 2026</span></footer>
          </motion.section>
        )}
      </AnimatePresence>
      {phase === 'letter' && <Letter reduced={reduced} onReplay={replay} />}
    </main>
  )
}
