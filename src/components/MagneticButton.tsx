import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  download?: boolean | string
  target?: string
  rel?: string
  ariaLabel?: string
  type?: 'button' | 'submit' | 'reset'
  strength?: number
}

/**
 * Magnetic hover button / link with graceful fallback under prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  download,
  target,
  rel,
  ariaLabel,
  type = 'button',
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 280, damping: 20, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 280, damping: 20, mass: 0.4 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const baseClass = `inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap rounded-full text-sm font-medium tracking-wide transition-colors ${className}`

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          download={download}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </button>
      )}
    </motion.div>
  )
}
