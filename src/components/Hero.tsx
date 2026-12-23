import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Download, FlaskConical, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { DERIVED_STATS, formatCount, PORTFOLIO_DATA } from '../data/portfolioData'
import { useInViewStatus } from '../hooks/useInViewStatus'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import { GlassStar } from './AmbientEffects'
import { DreamscapeCollage } from './DreamscapeCollage'
import { MagneticButton } from './MagneticButton'

interface HeroProps {
  onDownloadCV: () => void
}

/** Smooth viewport-triggered animated stat value */
function AnimatedStat({
  target,
  decimals = 0,
  padTwo = false,
  suffix = '',
  active,
}: {
  target: number
  decimals?: number
  padTwo?: boolean
  suffix?: string
  active: boolean
}) {
  const reduced = useReducedMotionSafe()
  const [value, setValue] = useState(reduced ? target : 0)

  useEffect(() => {
    if (!active) return
    if (reduced) {
      setValue(target)
      return
    }
    const start = performance.now()
    const duration = 1100
    let raf = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, reduced])

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : padTwo
        ? formatCount(Math.round(value))
        : `${Math.round(value)}`

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  )
}

export function Hero({ onDownloadCV }: HeroProps) {
  const roles = PORTFOLIO_DATA.personal.rotatingRoles
  const [roleIndex, setRoleIndex] = useState(0)
  const { ref: statsRef, hasEntered: statsVisible } = useInViewStatus('20px 0px')

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [roles.length])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const stats = [
    {
      label: 'Current CGPA',
      sub: 'Out of 10 · Sem 7',
      target: DERIVED_STATS.cgpa,
      decimals: 2,
      padTwo: false,
      suffix: '',
    },
    {
      label: 'Featured Projects',
      sub: 'BI · Full-Stack · CV',
      target: DERIVED_STATS.projectCount,
      decimals: 0,
      padTwo: true,
      suffix: '',
    },
    {
      label: 'Active Research Areas',
      sub: 'Optimization & NLP',
      target: DERIVED_STATS.researchCount,
      decimals: 0,
      padTwo: true,
      suffix: '',
    },
    {
      label: 'Industry Internship',
      sub: 'Pyoda · Agentic AI',
      target: DERIVED_STATS.internshipMonths,
      decimals: 0,
      padTwo: true,
      suffix: ' Months',
    },
  ]

  return (
    <section
      id="home"
      className="relative overflow-x-clip px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:min-h-[100svh] lg:px-10 lg:pt-36"
    >
      {/* Background atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-[520px] w-[520px] rounded-full bg-[#351421]/55 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[460px] w-[460px] rounded-full bg-[#19131D]/90 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[18%] h-[340px] w-[340px] rounded-full bg-[#B7A9CC]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Editorial Introduction */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-pill inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#9EC5B2] animate-pulse-soft" />
              <span className="truncate font-tech text-[10px] uppercase tracking-[0.18em] text-[#D9D9E3] sm:text-[10.5px]">
                {PORTFOLIO_DATA.personal.availabilityBanner}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(2.8rem,6.1vw,5.15rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F8F5F7]"
            >
              Hi, I&apos;m{' '}
              <span className="holo-text block sm:inline">Tejaswisri.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-editorial text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] text-[#E8D6BE]"
            >
              {PORTFOLIO_DATA.brand.tagline}
            </motion.p>

            {/* Rotating Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-5 flex h-8 items-center gap-2.5 overflow-hidden"
            >
              <GlassStar size={14} fill="#D8A5B5" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="font-tech text-[12.5px] uppercase tracking-[0.16em] text-[#D8A5B5] sm:text-[13px]"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Intro Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="mt-6 max-w-xl text-[15px] leading-[1.78] text-[#B8AFBD] sm:text-[15.5px]"
            >
              {PORTFOLIO_DATA.personal.heroIntro}
            </motion.p>

            {/* Degree line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-5 inline-flex items-center gap-2 font-tech text-[11.5px] tracking-[0.12em] text-[#D9D9E3]/90"
            >
              <span className="h-[1px] w-7 bg-[#D8A5B5]/60" />
              <span>
                {PORTFOLIO_DATA.personal.degree} · Class of{' '}
                {PORTFOLIO_DATA.personal.expectedGraduation}
              </span>
            </motion.div>

            {/* Four functional CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="btn-cherry px-6 py-3 text-[#F8F5F7]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('research')}
                className="border-shimmer glass-pill px-5 py-3 text-[#F8F5F7] hover:text-[#E8D6BE]"
              >
                <FlaskConical className="h-3.5 w-3.5 text-[#D8A5B5]" />
                <span>View Research</span>
              </MagneticButton>

              <MagneticButton
                onClick={onDownloadCV}
                className="glass-pill px-5 py-3 text-[#D9D9E3] hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="border border-transparent px-4 py-3 text-[#D8A5B5] hover:border-[#D8A5B5]/30 hover:bg-[#351421]/30 hover:text-[#F8F5F7]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column — Pinterest Digital Dreamscape Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <DreamscapeCollage />
          </motion.div>
        </div>

        {/* Hero Statistics Strip */}
        <div
          ref={statsRef}
          className="glass-panel border-shimmer mt-14 grid grid-cols-2 divide-x divide-y divide-[#352C39]/70 rounded-3xl sm:mt-16 lg:grid-cols-4 lg:divide-y-0"
        >
          {stats.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={statsVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col justify-between p-5 sm:p-6"
            >
              <div className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold tracking-[-0.02em] text-[#F8F5F7]">
                <AnimatedStat
                  target={item.target}
                  decimals={item.decimals}
                  padTwo={item.padTwo}
                  suffix={item.suffix}
                  active={statsVisible}
                />
              </div>
              <div className="mt-2">
                <p className="text-[13px] font-medium text-[#D8A5B5]">{item.label}</p>
                <p className="mt-0.5 font-tech text-[10px] uppercase tracking-[0.14em] text-[#B8AFBD]">
                  {item.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
