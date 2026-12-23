import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import { GlassStar } from './AmbientEffects'
import { TSMonogram } from './TSMonogram'

const SESSION_KEY = 'tejas_os_intro_seen'

/**
 * Cinematic fashion-and-technology inspired preloader.
 * Plays once per session for ~1.6s and smoothly dissolves into the hero.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionSafe()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!visible) {
      onDone()
      return
    }
    const duration = reduced ? 350 : 1750
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage errors in private browsing
      }
      setVisible(false)
      onDone()
    }, duration)

    return () => window.clearTimeout(timer)
  }, [visible, reduced, onDone])

  const sparkles = [
    { top: '26%', left: '22%', size: 14, delay: 0.1, color: '#E8D6BE' },
    { top: '20%', right: '26%', size: 11, delay: 0.28, color: '#D8A5B5' },
    { bottom: '28%', left: '28%', size: 10, delay: 0.42, color: '#B7A9CC' },
    { bottom: '24%', right: '22%', size: 15, delay: 0.18, color: '#F8F5F7' },
    { top: '42%', left: '14%', size: 8, delay: 0.5, color: '#D8A5B5' },
    { top: '48%', right: '15%', size: 9, delay: 0.35, color: '#E8D6BE' },
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(8px)', scale: 1.02 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0C0B10]"
        >
          {/* Ambient holographic light washes */}
          <motion.div
            aria-hidden="true"
            animate={{ x: [-24, 24, -24], y: [-12, 16, -12], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-[#351421]/70 blur-[110px]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ x: [20, -20, 20], y: [14, -14, 14], scale: [1.05, 0.96, 1.05] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-24 right-1/4 h-[360px] w-[360px] rounded-full bg-[#B7A9CC]/22 blur-[120px]"
          />

          {/* Delicate floating sparkles */}
          {sparkles.map((s, i) => (
            <motion.div
              key={i}
              aria-hidden="true"
              style={{
                top: s.top,
                left: s.left,
                right: s.right,
                bottom: s.bottom,
              }}
              initial={{ opacity: 0, scale: 0.4, y: 8 }}
              animate={{ opacity: [0, 0.9, 0.35], scale: [0.5, 1.1, 0.9], y: [8, -6, 0] }}
              transition={{ duration: 1.5, delay: s.delay, ease: 'easeOut' }}
              className="pointer-events-none absolute"
            >
              <GlassStar size={s.size} fill={s.color} />
            </motion.div>
          ))}

          {/* Centerpiece TS Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 -m-6 rounded-full bg-[radial-gradient(circle,rgba(216,165,181,0.22),transparent_70%)] blur-xl"
              />
              <TSMonogram size={96} animate idSuffix="preloader" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-7 font-tech text-[11px] uppercase tracking-[0.34em] text-[#D8A5B5]"
            >
              TEJAS.OS
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="mt-2 font-editorial text-xl text-[#F8F5F7]/90 sm:text-2xl"
            >
              Something extraordinary is loading.
            </motion.p>

            {/* Thin iridescent progress line */}
            <div className="mt-7 h-[1.5px] w-52 overflow-hidden rounded-full bg-[#352C39]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: reduced ? 0.25 : 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#B83255] via-[#D8A5B5] to-[#E8D6BE]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
