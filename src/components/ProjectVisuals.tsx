import { motion } from 'framer-motion'
import { Database, ShieldCheck, PackageCheck, HeartHandshake, ArrowRight } from 'lucide-react'
import { useInViewStatus } from '../hooks/useInViewStatus'
import type { Project } from '../data/portfolioData'

/**
 * PROJECT 01 — Blinkit Business Intelligence Analysis
 * Aesthetic miniature dashboard preview with soft yellow/champagne, pearl, and dusty rose.
 * All chart shapes are explicitly labeled as illustrative sample data (no invented figures).
 */
function BlinkitVisual({ active }: { active: boolean }) {
  const bars = [38, 62, 48, 78, 56, 88, 68, 74]

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-[#E8D6BE]/20 bg-gradient-to-br from-[#1B161E] via-[#17121A] to-[#261A1E] p-4 sm:h-64 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#E8D6BE]" />
          <span className="font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#E8D6BE]">
            Power BI · Preview
          </span>
        </div>
        <span className="rounded-full border border-[#E8D6BE]/30 bg-[#E8D6BE]/10 px-2 py-0.5 font-tech text-[8.5px] uppercase tracking-[0.14em] text-[#E8D6BE]">
          Sample Layout
        </span>
      </div>

      {/* KPI placeholder strip */}
      <div className="mt-3.5 grid grid-cols-3 gap-2">
        {['Category KPI', 'Outlet Share', 'Sales Trend'].map((kpi, i) => (
          <div
            key={kpi}
            className="rounded-xl border border-[#F8F5F7]/8 bg-[#0C0B10]/55 px-2.5 py-2"
          >
            <p className="truncate font-tech text-[8px] uppercase tracking-[0.12em] text-[#B8AFBD]">
              {kpi}
            </p>
            <motion.div
              initial={{ width: '25%' }}
              animate={active ? { width: `${55 + i * 15}%` } : { width: '25%' }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
              className="mt-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#E8D6BE] to-[#D8A5B5]"
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="mt-3.5 grid h-[108px] grid-cols-12 gap-2.5 sm:h-[126px]">
        {/* Animated Bar Chart */}
        <div className="col-span-8 flex items-end justify-between gap-1.5 rounded-xl border border-[#F8F5F7]/8 bg-[#0C0B10]/55 px-3 pb-3 pt-4">
          {bars.map((height, idx) => (
            <motion.div
              key={idx}
              initial={{ height: '14%' }}
              animate={active ? { height: `${height}%` } : { height: '14%' }}
              transition={{
                duration: 0.85,
                delay: 0.1 + idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full rounded-t-md"
              style={{
                background:
                  idx % 3 === 0
                    ? 'linear-gradient(180deg, #F5E0A3 0%, #E8D6BE 40%, #D8A5B5 100%)'
                    : idx % 2 === 0
                      ? 'linear-gradient(180deg, #F8F5F7 0%, #D9D9E3 100%)'
                      : 'linear-gradient(180deg, #D8A5B5 0%, #B83255 100%)',
                opacity: 0.88,
              }}
            />
          ))}
        </div>

        {/* Animated Donut Chart */}
        <div className="col-span-4 flex flex-col items-center justify-center rounded-xl border border-[#F8F5F7]/8 bg-[#0C0B10]/55 p-2">
          <svg viewBox="0 0 80 80" className="h-16 w-16 sm:h-[72px] sm:w-[72px]" aria-hidden="true">
            <circle cx="40" cy="40" r="26" stroke="#352C39" strokeWidth="9" fill="none" />
            <motion.circle
              cx="40"
              cy="40"
              r="26"
              stroke="#E8D6BE"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="163.3"
              initial={{ strokeDashoffset: 163.3 }}
              animate={active ? { strokeDashoffset: 68 } : { strokeDashoffset: 163.3 }}
              transition={{ duration: 1.1, delay: 0.25 }}
              transform="rotate(-90 40 40)"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="26"
              stroke="#D8A5B5"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="163.3"
              initial={{ strokeDashoffset: 163.3 }}
              animate={active ? { strokeDashoffset: 118 } : { strokeDashoffset: 163.3 }}
              transition={{ duration: 1.1, delay: 0.4 }}
              transform="rotate(115 40 40)"
            />
            <circle cx="40" cy="40" r="14" fill="#17121A" />
          </svg>
          <span className="mt-1 font-tech text-[7.5px] uppercase tracking-[0.14em] text-[#B8AFBD]">
            Sample Mix
          </span>
        </div>
      </div>

      <p className="mt-2 font-tech text-[8.5px] tracking-[0.06em] text-[#B8AFBD]/75">
        * Illustrative dashboard composition — no real sales figures shown
      </p>
    </div>
  )
}

/**
 * PROJECT 02 — Unused Medicine Donation System
 * Translucent healthcare database nodes with sage & dusty rose flowing connections.
 */
function MedicineVisual({ active }: { active: boolean }) {
  const nodes = [
    { label: 'Donor', icon: HeartHandshake, color: '#D8A5B5' },
    { label: 'Database', icon: Database, color: '#9EC5B2' },
    { label: 'Verify', icon: ShieldCheck, color: '#E8D6BE' },
    { label: 'Allocate', icon: PackageCheck, color: '#B7A9CC' },
  ]

  return (
    <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#9EC5B2]/22 bg-gradient-to-br from-[#12191A] via-[#17131D] to-[#23151E] p-4 sm:h-64 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#9EC5B2]">
          <span className="h-2 w-2 rounded-full bg-[#9EC5B2]" />
          Relational Workflow
        </span>
        <span className="rounded-full border border-[#9EC5B2]/30 bg-[#9EC5B2]/10 px-2 py-0.5 font-tech text-[8.5px] uppercase tracking-[0.14em] text-[#C8E4D6]">
          MySQL · Flask
        </span>
      </div>

      {/* Connected node flow */}
      <div className="relative my-auto py-3">
        {/* Flowing SVG connection line */}
        <svg
          viewBox="0 0 360 28"
          className="pointer-events-none absolute inset-x-4 top-1/2 hidden h-7 w-[calc(100%-2rem)] -translate-y-1/2 sm:block"
          aria-hidden="true"
        >
          <path
            d="M0 14 H360"
            stroke="#9EC5B2"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <path
            d="M0 14 H360"
            stroke="#D8A5B5"
            strokeWidth="1.8"
            strokeDasharray="10 14"
            className={active ? 'animate-dash-flow' : ''}
          />
        </svg>

        <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
          {nodes.map((node, i) => {
            const Icon = node.icon
            return (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, y: 12 }}
                animate={active ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-[#F8F5F7]/10 bg-[#0C0B10]/70 px-2 py-3 text-center backdrop-blur-md"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: `${node.color}55`,
                    backgroundColor: `${node.color}18`,
                    color: node.color,
                  }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-tech text-[9px] uppercase tracking-[0.14em] text-[#F8F5F7]/90">
                  {node.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Bottom pipeline breadcrumb */}
      <div className="flex flex-wrap items-center gap-1.5 font-tech text-[8.5px] uppercase tracking-[0.12em] text-[#B8AFBD]">
        <span>Donor</span>
        <ArrowRight className="h-2.5 w-2.5 text-[#9EC5B2]" />
        <span>Donation</span>
        <ArrowRight className="h-2.5 w-2.5 text-[#9EC5B2]" />
        <span>SQL DB</span>
        <ArrowRight className="h-2.5 w-2.5 text-[#9EC5B2]" />
        <span>Verification</span>
        <ArrowRight className="h-2.5 w-2.5 text-[#9EC5B2]" />
        <span className="text-[#D8A5B5]">Allocation</span>
      </div>
    </div>
  )
}

/**
 * PROJECT 03 — Road Damage Detection Using YOLO
 * Cinematic road-scanning computer vision interface with crimson bounding boxes.
 * Clearly labeled as illustrative simulated detections (no fabricated mAP/version/dataset size).
 */
function YoloVisual({ active }: { active: boolean }) {
  return (
    <div className="relative h-60 w-full overflow-hidden rounded-2xl border border-[#B83255]/28 bg-gradient-to-b from-[#110E16] via-[#17111A] to-[#231018] p-4 sm:h-72 sm:p-6">
      {/* Subtle architectural perspective road grid */}
      <svg
        viewBox="0 0 800 300"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="road-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#19131D" stopOpacity="0" />
            <stop offset="100%" stopColor="#2A1420" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* Perspective surface */}
        <polygon points="290,55 510,55 770,300 30,300" fill="url(#road-grad)" />
        {/* Road lane edges */}
        <line x1="290" y1="55" x2="30" y2="300" stroke="#D8A5B5" strokeOpacity="0.3" strokeWidth="1.4" />
        <line x1="510" y1="55" x2="770" y2="300" stroke="#D8A5B5" strokeOpacity="0.3" strokeWidth="1.4" />
        {/* Center dashed lane */}
        <line
          x1="400"
          y1="55"
          x2="400"
          y2="300"
          stroke="#E8D6BE"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="16 14"
        />
        {/* Horizon hairlines */}
        <line x1="0" y1="55" x2="800" y2="55" stroke="#B7A9CC" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="0" y1="115" x2="800" y2="115" stroke="#B7A9CC" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="0" y1="190" x2="800" y2="190" stroke="#B7A9CC" strokeOpacity="0.08" strokeWidth="1" />
        {/* Subtle stylized road distress fractures */}
        <path
          d="M250 185 L278 196 L296 188 L322 204"
          stroke="#D8A5B5"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          fill="none"
        />
        <ellipse cx="520" cy="215" rx="46" ry="18" stroke="#B83255" strokeOpacity="0.4" strokeWidth="1.2" fill="#B83255" fillOpacity="0.12" />
        <path
          d="M420 112 L438 118 L452 114"
          stroke="#E8D6BE"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>

      {/* Moving horizontal scan line */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#B83255] to-transparent shadow-[0_0_20px_rgba(184,50,85,0.9)] ${
          active ? 'animate-scan-beam' : ''
        }`}
      />

      {/* Simulated bounding boxes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.65, delay: 0.25 }}
        className="absolute left-[22%] top-[52%] h-16 w-28 rounded-sm border border-[#B83255] bg-[#B83255]/10 sm:left-[28%] sm:h-20 sm:w-36"
      >
        <span className="absolute -top-5 left-0 whitespace-nowrap rounded-sm bg-[#B83255] px-1.5 py-0.5 font-tech text-[8.5px] uppercase tracking-[0.12em] text-[#F8F5F7]">
          Crack · Simulated
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.65, delay: 0.45 }}
        className="absolute right-[12%] top-[58%] h-14 w-28 rounded-sm border border-[#D8A5B5] bg-[#D8A5B5]/10 sm:right-[22%] sm:h-18 sm:w-40"
      >
        <span className="absolute -top-5 left-0 whitespace-nowrap rounded-sm bg-[#351421] px-1.5 py-0.5 font-tech text-[8.5px] uppercase tracking-[0.12em] text-[#E8D6BE] ring-1 ring-[#D8A5B5]/50">
          Surface Wear · Sample
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.65, delay: 0.6 }}
        className="absolute left-[49%] top-[30%] hidden h-10 w-24 rounded-sm border border-[#E8D6BE]/80 bg-[#E8D6BE]/10 sm:block"
      >
        <span className="absolute -top-4 left-0 whitespace-nowrap font-tech text-[8px] uppercase tracking-[0.12em] text-[#E8D6BE]">
          Region · Demo
        </span>
      </motion.div>

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#D8A5B5]">
          <span className="h-2 w-2 rounded-full bg-[#B83255] animate-pulse-soft" />
          CV Scan Interface · YOLO
        </span>
        <span className="rounded-full border border-[#B83255]/45 bg-[#351421]/80 px-2.5 py-0.5 font-tech text-[8.5px] uppercase tracking-[0.14em] text-[#F8F5F7]">
          Illustrative Detection Overlay
        </span>
      </div>

      {/* Bottom HUD */}
      <div className="absolute inset-x-4 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2 font-tech text-[8.5px] uppercase tracking-[0.14em] text-[#B8AFBD] sm:inset-x-6 sm:bottom-4">
        <span>Input → Preprocess → YOLO → Localize</span>
        <span className="hidden text-[#E8D6BE]/85 sm:inline">Simulated Visual Preview Only</span>
      </div>
    </div>
  )
}

export function ProjectVisual({ visualType }: { visualType: Project['visualType'] }) {
  const { ref, isInView } = useInViewStatus('60px 0px')

  return (
    <div ref={ref} className={!isInView ? 'pause-offscreen' : ''}>
      {visualType === 'blinkit' && <BlinkitVisual active={isInView} />}
      {visualType === 'medicine' && <MedicineVisual active={isInView} />}
      {visualType === 'yolo' && <YoloVisual active={isInView} />}
    </div>
  )
}
