import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'

/** Delicate four-point glass star icon */
export function GlassStar({
  size = 18,
  className = '',
  fill = '#E8D6BE',
  opacity = 0.85,
}: {
  size?: number
  className?: string
  fill?: string
  opacity?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5C12.35 7.4 16.6 11.65 22.5 12C16.6 12.35 12.35 16.6 12 22.5C11.65 16.6 7.4 12.35 1.5 12C7.4 11.65 11.65 7.4 12 1.5Z"
        fill={fill}
        fillOpacity={opacity}
      />
      <path
        d="M12 5.5C12.2 9.1 14.9 11.8 18.5 12C14.9 12.2 12.2 14.9 12 18.5C11.8 14.9 9.1 12.2 5.5 12C9.1 11.8 11.8 9.1 12 5.5Z"
        fill="#FFFFFF"
        fillOpacity={opacity * 0.45}
      />
    </svg>
  )
}

/** Editorial section heading pattern */
export function SectionHeader({
  label,
  title,
  italicWord,
  subtitle,
  align = 'left',
}: {
  label: string
  title: string
  italicWord?: string
  subtitle?: string
  align?: 'left' | 'center'
}) {
  const parts = italicWord ? title.split(italicWord) : [title]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 font-tech text-[11px] uppercase tracking-[0.26em] text-[#D8A5B5] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <GlassStar size={11} fill="#D8A5B5" />
        <span>{label}</span>
      </div>

      <h2 className="font-display text-[clamp(2.1rem,4.6vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F8F5F7]">
        {italicWord && parts.length > 1 ? (
          <>
            {parts[0]}
            <span className="font-editorial font-normal text-[1.1em] tracking-normal text-[#E8D6BE]">
              {italicWord}
            </span>
            {parts.slice(1).join(italicWord)}
          </>
        ) : (
          title
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-[15px] leading-relaxed text-[#B8AFBD] sm:text-base ${
            align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

/** Stagger-friendly reveal container */
export function RevealBlock({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Top hairline reading progress indicator */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-[#B83255] via-[#D8A5B5] to-[#E8D6BE]"
    />
  )
}

/** Subtle floating back-to-top button */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      initial={false}
      animate={visible ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: 14, pointerEvents: 'none' }}
      transition={{ duration: 0.3 }}
      className="glass-pill fixed bottom-22 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full text-[#F8F5F7] shadow-lg transition hover:border-[#D8A5B5]/50 hover:text-[#E8D6BE] sm:bottom-6 sm:right-22"
    >
      <ArrowUp className="h-4 w-4" />
    </motion.button>
  )
}

/** Subtle grain overlay mounted once */
export function PaperGrainOverlay() {
  return <div className="paper-grain" aria-hidden="true" />
}
