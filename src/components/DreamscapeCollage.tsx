import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { useInViewStatus } from '../hooks/useInViewStatus'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import { GlassStar } from './AmbientEffects'

/** Delicate iridescent SVG butterfly — editorial digital art style */
function HoloButterfly({
  id,
  size = 86,
  className = '',
  rotation = 0,
}: {
  id: string
  size?: number
  className?: string
  rotation?: number
}) {
  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 120 94"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bf-wing-${id}`} x1="10" y1="8" x2="110" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8F5F7" stopOpacity="0.88" />
          <stop offset="30%" stopColor="#D8A5B5" stopOpacity="0.62" />
          <stop offset="62%" stopColor="#B7A9CC" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#E8D6BE" stopOpacity="0.68" />
        </linearGradient>
        <linearGradient id={`bf-edge-${id}`} x1="0" y1="0" x2="120" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8D6BE" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#D8A5B5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#B83255" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Left Wing Pair */}
      <g className="animate-wing-left">
        <path
          d="M59 44C46 18 16 6 10 24C5 39 24 51 56 49"
          fill={`url(#bf-wing-${id})`}
          stroke={`url(#bf-edge-${id})`}
          strokeWidth="1.2"
        />
        <path
          d="M57 50C38 52 22 65 29 79C35 89 51 77 58 55"
          fill={`url(#bf-wing-${id})`}
          fillOpacity="0.72"
          stroke={`url(#bf-edge-${id})`}
          strokeWidth="1"
        />
        {/* Delicate wing veins */}
        <path d="M55 44C39 30 24 23 14 26" stroke="#F8F5F7" strokeOpacity="0.42" strokeWidth="0.75" />
        <path d="M53 47C39 40 24 38 14 40" stroke="#F8F5F7" strokeOpacity="0.32" strokeWidth="0.65" />
        <circle cx="24" cy="27" r="2.2" fill="#F8F5F7" fillOpacity="0.65" />
      </g>

      {/* Right Wing Pair */}
      <g className="animate-wing-right">
        <path
          d="M61 44C74 18 104 6 110 24C115 39 96 51 64 49"
          fill={`url(#bf-wing-${id})`}
          stroke={`url(#bf-edge-${id})`}
          strokeWidth="1.2"
        />
        <path
          d="M63 50C82 52 98 65 91 79C85 89 69 77 62 55"
          fill={`url(#bf-wing-${id})`}
          fillOpacity="0.72"
          stroke={`url(#bf-edge-${id})`}
          strokeWidth="1"
        />
        <path d="M65 44C81 30 96 23 106 26" stroke="#F8F5F7" strokeOpacity="0.42" strokeWidth="0.75" />
        <path d="M67 47C81 40 96 38 106 40" stroke="#F8F5F7" strokeOpacity="0.32" strokeWidth="0.65" />
        <circle cx="96" cy="27" r="2.2" fill="#F8F5F7" fillOpacity="0.65" />
      </g>

      {/* Body & Antennae */}
      <ellipse cx="60" cy="49" rx="2.1" ry="12" fill="#F8F5F7" fillOpacity="0.9" />
      <path d="M59 38C56 29 51 24 46 21" stroke="#E8D6BE" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M61 38C64 29 69 24 74 21" stroke="#E8D6BE" strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="46" cy="21" r="1.4" fill="#E8D6BE" />
      <circle cx="74" cy="21" r="1.4" fill="#E8D6BE" />
    </svg>
  )
}

/** Iridescent abstract glass flower */
function AbstractGlassFlower({ className = '', size = 128 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="petal-rose" cx="50%" cy="22%" r="75%">
          <stop offset="0%" stopColor="#F8F5F7" stopOpacity="0.72" />
          <stop offset="48%" stopColor="#D8A5B5" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#B83255" stopOpacity="0.06" />
        </radialGradient>
        <radialGradient id="petal-lav" cx="50%" cy="22%" r="75%">
          <stop offset="0%" stopColor="#F8F5F7" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#B7A9CC" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#E8D6BE" stopOpacity="0.06" />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((deg, idx) => (
        <ellipse
          key={deg}
          cx="80"
          cy="44"
          rx="22"
          ry="40"
          transform={`rotate(${deg} 80 80)`}
          fill={idx % 2 === 0 ? 'url(#petal-rose)' : 'url(#petal-lav)'}
          stroke="#F8F5F7"
          strokeOpacity="0.32"
          strokeWidth="0.9"
        />
      ))}
      <circle cx="80" cy="80" r="13" fill="#E8D6BE" fillOpacity="0.68" />
      <circle cx="80" cy="80" r="6" fill="#F8F5F7" fillOpacity="0.92" />
    </svg>
  )
}

/**
 * Pinterest-inspired animated Digital Dreamscape collage.
 * Carefully balanced composition — editorial fashion meets experimental digital art.
 * Strictly NO atoms, orbital rings, circular processors, or robotic brains.
 */
export function DreamscapeCollage() {
  const { ref, isInView } = useInViewStatus('120px 0px')
  const reduced = useReducedMotionSafe()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const smoothX = useSpring(mx, { stiffness: 90, damping: 20 })
  const smoothY = useSpring(my, { stiffness: 90, damping: 20 })

  const layerBackX = useTransform(smoothX, [-1, 1], [-10, 10])
  const layerBackY = useTransform(smoothY, [-1, 1], [-8, 8])
  const layerMidX = useTransform(smoothX, [-1, 1], [14, -14])
  const layerMidY = useTransform(smoothY, [-1, 1], [10, -10])
  const layerFrontX = useTransform(smoothX, [-1, 1], [-20, 20])
  const layerFrontY = useTransform(smoothY, [-1, 1], [-16, 16])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    mx.set(nx)
    my.set(ny)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const hasPortrait = Boolean(PORTFOLIO_DATA.personal.portraitImage)

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      className={`relative mx-auto h-[440px] w-full max-w-[540px] select-none sm:h-[520px] lg:h-[560px] ${
        !isInView ? 'pause-offscreen' : ''
      }`}
    >
      {/* Subtle architectural grid plate */}
      <div
        aria-hidden="true"
        className="dream-grid mask-radial-soft pointer-events-none absolute inset-4 rounded-[36px] opacity-70"
      />

      {/* Ambient soft light washes */}
      <motion.div
        style={{ x: layerBackX, y: layerBackY }}
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[10%] h-64 w-64 rounded-full bg-[#B83255]/24 blur-[95px]"
      />
      <motion.div
        style={{ x: layerMidX, y: layerMidY }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[8%] h-64 w-64 rounded-full bg-[#B7A9CC]/24 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[24%] top-[28%] h-44 w-44 rounded-full bg-[#E8D6BE]/12 blur-[75px]"
      />

      {/* Flowing Metallic Silk Ribbon (SVG) */}
      <motion.svg
        style={{ x: layerBackX, y: layerBackY }}
        viewBox="0 0 540 540"
        fill="none"
        className="animate-ribbon pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="silk-ribbon-a" x1="20" y1="90" x2="510" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8A5B5" stopOpacity="0.0" />
            <stop offset="22%" stopColor="#D8A5B5" stopOpacity="0.52" />
            <stop offset="52%" stopColor="#E8D6BE" stopOpacity="0.72" />
            <stop offset="78%" stopColor="#B7A9CC" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#B83255" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="silk-ribbon-b" x1="480" y1="60" x2="40" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B7A9CC" stopOpacity="0" />
            <stop offset="35%" stopColor="#F8F5F7" stopOpacity="0.34" />
            <stop offset="68%" stopColor="#D8A5B5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#B83255" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 355C85 260 155 415 265 295C375 175 430 220 560 120"
          stroke="url(#silk-ribbon-a)"
          strokeWidth="16"
          strokeLinecap="round"
          opacity="0.22"
        />
        <path
          d="M-20 355C85 260 155 415 265 295C375 175 430 220 560 120"
          stroke="url(#silk-ribbon-a)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M40 120C140 185 180 65 295 165C410 265 445 360 520 430"
          stroke="url(#silk-ribbon-b)"
          strokeWidth="1.1"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Editorial tilted glass frame (central mood-board card or optional portrait) */}
      <motion.div
        style={{ x: layerMidX, y: layerMidY }}
        initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel border-shimmer absolute left-1/2 top-1/2 h-[335px] w-[262px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[34px] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9)] sm:h-[385px] sm:w-[300px]"
      >
        {/* Subtle translucent washi tape on top */}
        <div
          aria-hidden="true"
          className="washi-tape absolute -top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rotate-2 rounded-sm"
        />

        {hasPortrait ? (
          <img
            src={PORTFOLIO_DATA.personal.portraitImage}
            alt={PORTFOLIO_DATA.personal.portraitAlt}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-6">
            {/* Soft iridescent inner gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(216,165,181,0.22),transparent_52%),radial-gradient(circle_at_82%_76%,rgba(183,169,204,0.2),transparent_54%),linear-gradient(160deg,rgba(53,20,33,0.45),rgba(12,11,16,0.6))]"
            />

            <div className="relative z-10 flex items-center justify-between font-tech text-[9.5px] uppercase tracking-[0.22em] text-[#D8A5B5]">
              <span>Issue 01 · Dreamscape</span>
              <span>2028</span>
            </div>

            {/* Abstract iridescent glass flower centerpiece */}
            <div className="relative z-10 flex flex-1 items-center justify-center">
              <div className="animate-float-slow relative">
                <AbstractGlassFlower size={156} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(232,214,190,0.22),transparent_65%)] blur-2xl"
                />
              </div>
            </div>

            <div className="relative z-10 border-t border-[#F8F5F7]/12 pt-3">
              <p className="font-editorial text-[21px] leading-tight text-[#F8F5F7]">
                Where technology meets art.
              </p>
              <p className="mt-1 font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                AI · Data · Research · Design
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Secondary overlapping translucent glass fragment (right bottom) */}
      <motion.div
        style={{ x: layerFrontX, y: layerFrontY }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.42 }}
        className="glass-panel absolute bottom-[9%] right-[4%] z-20 w-[168px] rotate-3 rounded-2xl p-3.5 shadow-xl sm:bottom-[10%] sm:right-[6%] sm:w-[190px]"
      >
        <div className="flex items-center justify-between">
          <span className="font-tech text-[9px] uppercase tracking-[0.2em] text-[#E8D6BE]">
            Philosophy
          </span>
          <GlassStar size={12} fill="#E8D6BE" />
        </div>
        <p className="mt-2 font-editorial text-[15px] leading-snug text-[#F8F5F7]/95">
          “Curiosity drives discovery. Creativity shapes innovation.”
        </p>
      </motion.div>

      {/* Minimal floating editorial stamp (top left) */}
      <motion.div
        style={{ x: layerFrontX, y: layerFrontY }}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, delay: 0.34 }}
        className="glass-pill absolute left-[2%] top-[14%] z-20 -rotate-3 rounded-2xl px-3.5 py-2.5 shadow-lg sm:left-[4%]"
      >
        <p className="font-tech text-[9px] uppercase tracking-[0.24em] text-[#D8A5B5]">
          Status · Live
        </p>
        <p className="mt-0.5 font-display text-xs font-semibold text-[#F8F5F7]">
          MSc Data Science
        </p>
        <p className="font-tech text-[9px] text-[#B8AFBD]">Amrita · Class of 2028</p>
      </motion.div>

      {/* Holographic Butterfly — Top Right */}
      <motion.div
        style={{ x: layerFrontX, y: layerFrontY }}
        className="animate-float-slow pointer-events-none absolute right-[4%] top-[8%] z-30 sm:right-[7%]"
      >
        <HoloButterfly id="hero-a" size={88} rotation={-14} />
      </motion.div>

      {/* Smaller Holographic Butterfly — Bottom Left */}
      <motion.div
        style={{ x: layerMidX, y: layerMidY }}
        className="animate-float-gentle pointer-events-none absolute bottom-[16%] left-[5%] z-30 sm:left-[9%]"
      >
        <HoloButterfly id="hero-b" size={56} rotation={18} />
      </motion.div>

      {/* Floating Pearl Spheres */}
      <motion.div
        style={{ x: layerBackX, y: layerBackY }}
        aria-hidden="true"
        className="animate-float-gentle pointer-events-none absolute right-[16%] top-[34%] z-10 h-6 w-6 rounded-full bg-[radial-gradient(circle_at_30%_28%,#FFFFFF_0%,#D9D9E3_45%,#8A7B96_100%)] shadow-[0_6px_18px_rgba(217,217,227,0.3)]"
      />
      <motion.div
        style={{ x: layerFrontX, y: layerFrontY }}
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute left-[18%] bottom-[12%] z-10 h-4 w-4 rounded-full bg-[radial-gradient(circle_at_30%_28%,#FFF7F0_0%,#E8D6BE_55%,#8E6D61_100%)] opacity-90 shadow-[0_4px_12px_rgba(232,214,190,0.3)]"
      />
      <div
        aria-hidden="true"
        className="animate-float-gentle pointer-events-none absolute left-[28%] top-[8%] h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_28%,#FFFFFF_0%,#D8A5B5_60%,#6D3648_100%)]"
      />

      {/* Twinkling Four-Point Glass Stars */}
      <GlassStar
        size={26}
        fill="#E8D6BE"
        className="animate-twinkle pointer-events-none absolute right-[24%] top-[16%] z-20"
      />
      <GlassStar
        size={18}
        fill="#D8A5B5"
        className="animate-twinkle pointer-events-none absolute left-[14%] top-[48%] z-20 [animation-delay:1.2s]"
      />
      <GlassStar
        size={14}
        fill="#F8F5F7"
        className="animate-twinkle pointer-events-none absolute bottom-[26%] right-[14%] z-20 [animation-delay:2.1s]"
      />

      {/* Tiny fine technical coordinate annotations */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-6 hidden font-tech text-[9.5px] uppercase tracking-[0.22em] text-[#B8AFBD]/60 sm:block"
      >
        FIG.01 / DIGITAL COLLAGE
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-2 hidden font-tech text-[9.5px] uppercase tracking-[0.22em] text-[#B8AFBD]/60 sm:block"
      >
        11.0168° N · TEJAS.OS
      </span>
    </div>
  )
}
