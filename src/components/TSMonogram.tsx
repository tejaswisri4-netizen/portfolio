import { motion } from 'framer-motion'

interface TSMonogramProps {
  className?: string
  size?: number
  animate?: boolean
  idSuffix?: string
}

/**
 * Custom luxury editorial TS monogram.
 * Refined interlocking serif-inspired ligature with delicate rose-champagne gradient.
 * Zero atoms, processors, or generic AI icons.
 */
export function TSMonogram({
  className = '',
  size = 38,
  animate = false,
  idSuffix = 'main',
}: TSMonogramProps) {
  const gradId = `ts-grad-${idSuffix}`
  const glowId = `ts-glow-${idSuffix}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8F5F7" />
          <stop offset="38%" stopColor="#D8A5B5" />
          <stop offset="72%" stopColor="#E8D6BE" />
          <stop offset="100%" stopColor="#B7A9CC" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B83255" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0C0B10" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ambient backing */}
      <circle cx="32" cy="32" r="29" fill={`url(#${glowId})`} />

      {/* Delicate architectural frame arc */}
      <motion.rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="16"
        stroke={`url(#${gradId})`}
        strokeOpacity="0.34"
        strokeWidth="1"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={animate ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Editorial serif T crossbar */}
      <motion.path
        d="M14 19.5C14 18.2 15.6 17.5 19 17.5H42C44.5 17.5 46 16.5 46 15.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={animate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Elegant T stem curving into base serif */}
      <motion.path
        d="M27.5 18V45.5C27.5 47.4 25.8 48.5 23.2 48.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={animate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Interlocking calligraphic S */}
      <motion.path
        d="M46.5 25.2C45.3 22.8 42.3 21.8 39.1 22.6C35.3 23.6 33.4 26.8 34.4 29.8C35.4 32.8 39.1 33.8 42.6 35.1C46.5 36.6 48.8 39.7 47.6 43.4C46.3 47.2 41.6 49.4 36.6 48.3C33.4 47.6 31.1 45.8 30.2 43.6"
        stroke={`url(#${gradId})`}
        strokeWidth="2.15"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={animate ? { pathLength: 1 } : undefined}
        transition={{ duration: 1.05, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Signature four-point pinpoint star */}
      <motion.path
        d="M48 12.5L48.9 15.1L51.5 16L48.9 16.9L48 19.5L47.1 16.9L44.5 16L47.1 15.1L48 12.5Z"
        fill="#E8D6BE"
        initial={animate ? { scale: 0, opacity: 0 } : false}
        animate={animate ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.45, delay: 0.9, ease: 'easeOut' }}
      />
    </svg>
  )
}
