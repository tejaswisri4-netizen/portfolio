import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { useInViewStatus } from '../hooks/useInViewStatus'
import { GlassStar, RevealBlock, SectionHeader } from './AmbientEffects'

export function Academics() {
  const { personal } = PORTFOLIO_DATA
  const { ref: gaugeRef, hasEntered } = useInViewStatus('40px 0px')

  const radius = 84
  const circumference = 2 * Math.PI * radius
  const ratio = Math.min(Math.max(personal.cgpa / personal.cgpaScale, 0), 1)
  const targetOffset = circumference * (1 - ratio)

  return (
    <section id="academics" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-20 h-72 w-72 rounded-full bg-[#E8D6BE]/8 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          label="04 / ACADEMIC JOURNEY"
          title="Knowledge Is the Foundation."
          italicWord="Foundation."
          subtitle="A journal of formal training across data science, mathematics, intelligent systems, and software foundations."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left: Pinterest Journal Identity & CGPA Radial Gauge */}
          <RevealBlock className="lg:col-span-5">
            <div
              ref={gaugeRef}
              className="glass-panel border-shimmer relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] p-6 sm:p-8"
            >
              {/* Delicate background grid */}
              <div
                aria-hidden="true"
                className="dream-dots pointer-events-none absolute inset-0 opacity-35"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-tech text-[10.5px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                    <GraduationCap className="h-4 w-4" />
                    Academic Profile
                  </span>
                  <GlassStar size={14} fill="#E8D6BE" />
                </div>

                {/* Radial CGPA Visualization */}
                <div className="my-8 flex flex-col items-center justify-center">
                  <div className="relative flex h-56 w-56 items-center justify-center">
                    <svg viewBox="0 0 210 210" className="h-full w-full -rotate-90" aria-hidden="true">
                      <defs>
                        <linearGradient id="cgpa-ring" x1="0" y1="0" x2="210" y2="210" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#B83255" />
                          <stop offset="50%" stopColor="#D8A5B5" />
                          <stop offset="100%" stopColor="#E8D6BE" />
                        </linearGradient>
                      </defs>
                      {/* Outer delicate dashed ring */}
                      <circle
                        cx="105"
                        cy="105"
                        r="97"
                        fill="none"
                        stroke="#D8A5B5"
                        strokeOpacity="0.18"
                        strokeWidth="1"
                        strokeDasharray="3 6"
                      />
                      {/* Track ring */}
                      <circle
                        cx="105"
                        cy="105"
                        r={radius}
                        fill="none"
                        stroke="#352C39"
                        strokeWidth="10"
                      />
                      {/* Animated Progress Ring */}
                      <motion.circle
                        cx="105"
                        cy="105"
                        r={radius}
                        fill="none"
                        stroke="url(#cgpa-ring)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={hasEntered ? { strokeDashoffset: targetOffset } : {}}
                        transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-tech text-[9.5px] uppercase tracking-[0.24em] text-[#D8A5B5]">
                        CGPA
                      </span>
                      <span className="mt-1 font-display text-5xl font-bold tracking-[-0.03em] text-[#F8F5F7]">
                        {personal.cgpa.toFixed(2)}
                      </span>
                      <span className="mt-0.5 font-tech text-[11px] text-[#B8AFBD]">
                        / {personal.cgpaScale}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 font-editorial text-lg text-[#E8D6BE]">
                    Calculated {personal.academicProgress.toLowerCase()}
                  </p>
                </div>
              </div>

              {/* Verified Details Grid */}
              <div className="relative z-10 grid grid-cols-1 gap-3 border-t border-[#352C39]/80 pt-5 sm:grid-cols-2">
                {[
                  { label: 'Student', value: personal.fullName },
                  { label: 'Institution', value: personal.institution },
                  { label: 'Degree', value: personal.degree },
                  { label: 'Expected Graduation', value: personal.expectedGraduation },
                ].map((row) => (
                  <div key={row.label} className="rounded-xl border border-[#352C39]/70 bg-[#0C0B10]/45 px-3.5 py-2.5">
                    <p className="font-tech text-[9px] uppercase tracking-[0.18em] text-[#B8AFBD]">
                      {row.label}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium text-[#F8F5F7]">
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Right: Editorial Academic Interest Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 xl:grid-cols-3">
            {personal.academicInterests.map((interest, idx) => (
              <RevealBlock key={interest.title} delay={idx * 0.04}>
                <div className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8A5B5]/40">
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-[10px] tracking-[0.2em] text-[#D8A5B5]">
                      0{idx + 1}
                    </span>
                    <GlassStar
                      size={12}
                      fill={idx % 3 === 0 ? '#E8D6BE' : idx % 3 === 1 ? '#D8A5B5' : '#B7A9CC'}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-[15.5px] font-semibold leading-snug text-[#F8F5F7] transition-colors group-hover:text-[#E8D6BE]">
                      {interest.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#B8AFBD]">
                      {interest.note}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
