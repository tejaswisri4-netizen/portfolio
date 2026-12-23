import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, FileText, Mail, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar, RevealBlock, SectionHeader } from './AmbientEffects'

/**
 * Interactive conceptual optimization contour landscape with replayable descent path.
 */
function OptimizationLandscape() {
  const [runKey, setRunKey] = useState(0)

  // Smooth descent coordinates curving gracefully toward the minimum (282, 118)
  const pathPoints = [
    { cx: 58, cy: 170 },
    { cx: 112, cy: 118 },
    { cx: 162, cy: 146 },
    { cx: 214, cy: 98 },
    { cx: 248, cy: 124 },
    { cx: 282, cy: 118 },
  ]
  const pathD =
    'M58 170 C 78 130, 96 112, 112 118 C 132 126, 144 156, 162 146 C 186 132, 194 92, 214 98 C 232 104, 236 128, 248 124 C 262 120, 270 118, 282 118'

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#B7A9CC]/25 bg-gradient-to-br from-[#14101C] via-[#171222] to-[#0C0B10] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#B7A9CC]">
            Conceptual Contour Landscape
          </p>
          <p className="font-tech text-[9px] text-[#B8AFBD]/80">
            Illustrative descent trajectory toward a local minimum
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#B7A9CC]/35 bg-[#B7A9CC]/10 px-3 py-1 font-tech text-[9.5px] uppercase tracking-[0.14em] text-[#F8F5F7] transition hover:bg-[#B7A9CC]/22"
        >
          <RotateCcw className="h-3 w-3" />
          Replay
        </button>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="h-48 w-full sm:h-56"
        role="img"
        aria-label="Conceptual illustration of an optimization contour plot with a moving point approaching a minimum"
      >
        <defs>
          <radialGradient id="opt-glow" cx="67%" cy="54%" r="55%">
            <stop offset="0%" stopColor="#B7A9CC" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#D8A5B5" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0C0B10" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="420" height="220" fill="url(#opt-glow)" rx="12" />

        {/* Subtle axes */}
        <line x1="26" y1="196" x2="394" y2="196" stroke="#352C39" strokeWidth="1" />
        <line x1="26" y1="22" x2="26" y2="196" stroke="#352C39" strokeWidth="1" />

        {/* Smooth contour ellipses around minimum (282, 118) */}
        {[
          { rx: 145, ry: 88, rot: -14, op: 0.2 },
          { rx: 118, ry: 71, rot: -14, op: 0.26 },
          { rx: 92, ry: 55, rot: -14, op: 0.34 },
          { rx: 66, ry: 40, rot: -14, op: 0.44 },
          { rx: 42, ry: 25, rot: -14, op: 0.56 },
          { rx: 20, ry: 12, rot: -14, op: 0.72 },
        ].map((ring, idx) => (
          <ellipse
            key={idx}
            cx="282"
            cy="118"
            rx={ring.rx}
            ry={ring.ry}
            transform={`rotate(${ring.rot} 282 118)`}
            fill="none"
            stroke={idx >= 4 ? '#E8D6BE' : '#B7A9CC'}
            strokeOpacity={ring.op}
            strokeWidth={idx === 5 ? 1.4 : 1}
          />
        ))}

        {/* Target minimum marker */}
        <circle cx="282" cy="118" r="5" fill="#E8D6BE" fillOpacity="0.95" />
        <text x="293" y="114" fill="#E8D6BE" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          f(x*) min
        </text>

        {/* Animated trajectory line */}
        <motion.path
          key={`line-${runKey}`}
          d={pathD}
          fill="none"
          stroke="#D8A5B5"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Sample step nodes */}
        {pathPoints.map((pt, i) => (
          <motion.circle
            key={`pt-${runKey}-${i}`}
            cx={pt.cx}
            cy={pt.cy}
            r={i === 0 ? 3.5 : 2.6}
            fill={i === pathPoints.length - 1 ? '#E8D6BE' : '#F8F5F7'}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ delay: i * 0.36, duration: 0.3 }}
          />
        ))}

        {/* Moving glowing point traveling along path */}
        <motion.circle
          key={`walker-${runKey}`}
          r="5.5"
          fill="#F8F5F7"
          stroke="#B83255"
          strokeWidth="2"
          initial={{
            cx: pathPoints.map((p) => p.cx)[0],
            cy: pathPoints.map((p) => p.cy)[0],
          }}
          animate={{
            cx: pathPoints.map((p) => p.cx),
            cy: pathPoints.map((p) => p.cy),
          }}
          transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
        />

        <text x="36" y="185" fill="#B8AFBD" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          x₀ start
        </text>
      </svg>
    </div>
  )
}

/**
 * Interactive illustrative Financial Sentiment Analysis NLP demo.
 * Predefined statements only — never claims to be a deployed research model.
 */
function SentimentDemo() {
  const examples = PORTFOLIO_DATA.sentimentExamples
  const [selectedId, setSelectedId] = useState(examples[0].id)
  const active = examples.find((e) => e.id === selectedId) ?? examples[0]

  const badgeStyle = {
    Positive: 'border-[#9EC5B2]/45 bg-[#9EC5B2]/15 text-[#D7ECE2]',
    Negative: 'border-[#B83255]/55 bg-[#B83255]/20 text-[#FFD9E2]',
    Neutral: 'border-[#E8D6BE]/40 bg-[#E8D6BE]/12 text-[#F3E6D3]',
  }[active.sentiment]

  const cueColor = (tone: 'pos' | 'neg' | 'neu') => {
    if (tone === 'pos') return 'border-[#9EC5B2]/35 bg-[#9EC5B2]/10 text-[#D7ECE2]'
    if (tone === 'neg') return 'border-[#B83255]/45 bg-[#B83255]/15 text-[#FFD9E2]'
    return 'border-[#B7A9CC]/35 bg-[#B7A9CC]/10 text-[#E5DDF0]'
  }

  return (
    <div className="rounded-2xl border border-[#D8A5B5]/24 bg-[#0C0B10]/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#D8A5B5]">
          Interactive Sentiment Demonstration
        </p>
        <span className="rounded-full border border-[#D8A5B5]/25 bg-[#351421]/45 px-2.5 py-0.5 font-tech text-[8.5px] uppercase tracking-[0.14em] text-[#E8D6BE]">
          Illustrative Only
        </span>
      </div>

      {/* Statement selector */}
      <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
        {examples.map((ex, i) => {
          const isActive = ex.id === active.id
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedId(ex.id)}
              className={`rounded-xl border px-3 py-2.5 text-left text-[12px] leading-snug transition ${
                isActive
                  ? 'border-[#D8A5B5]/55 bg-[#351421]/55 text-[#F8F5F7]'
                  : 'border-[#352C39] bg-[#19131D]/60 text-[#B8AFBD] hover:border-[#D8A5B5]/35 hover:text-[#F8F5F7]'
              }`}
            >
              <span className="mr-1.5 font-tech text-[9.5px] text-[#D8A5B5]">0{i + 1}</span>
              {ex.text.length > 62 ? `${ex.text.slice(0, 62)}…` : ex.text}
            </button>
          )
        })}
      </div>

      {/* Active Result Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28 }}
          className="mt-4 rounded-xl border border-[#352C39] bg-[#15101A]/90 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-tech text-[9.5px] uppercase tracking-[0.16em] text-[#B8AFBD]">
              Analyzed Statement
            </span>
            <span className={`rounded-full border px-3 py-0.5 font-tech text-[10px] uppercase tracking-[0.14em] ${badgeStyle}`}>
              {active.sentiment} Sentiment
            </span>
          </div>

          <p className="mt-2.5 font-editorial text-[19px] leading-snug text-[#F8F5F7]">
            “{active.text}”
          </p>

          {/* Token Cues */}
          <div className="mt-3.5 flex flex-wrap gap-2">
            {active.cues.map((cue, idx) => (
              <motion.span
                key={cue.token}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08 }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-tech text-[10px] ${cueColor(cue.tone)}`}
              >
                <strong className="font-medium">“{cue.token}”</strong>
                <span className="opacity-75">— {cue.note}</span>
              </motion.span>
            ))}
          </div>

          <p className="mt-3 text-[12.5px] leading-relaxed text-[#B8AFBD]">
            {active.explanation}
          </p>
        </motion.div>
      </AnimatePresence>

      <p className="mt-3 font-tech text-[9px] text-[#B8AFBD]/75">
        * Predefined example classifications illustrating linguistic cues — not a deployed NLP model.
      </p>
    </div>
  )
}

export function Research() {
  const [expandedIds, setExpandedIds] = useState<string[]>(['optimization-techniques', 'financial-sentiment-nlp'])

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="research" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-16 h-96 w-96 rounded-full bg-[#351421]/35 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="03 / RESEARCH & DISCOVERY"
            title="Exploring What Comes Next."
            italicWord="Next."
            subtitle="Driven by curiosity, guided by research and inspired by possibilities."
          />

          <button
            type="button"
            onClick={scrollToContact}
            className="border-shimmer glass-pill inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F8F5F7] transition hover:text-[#E8D6BE]"
          >
            <Mail className="h-3.5 w-3.5 text-[#D8A5B5]" />
            <span>Research Collaboration</span>
          </button>
        </div>

        <div className="mt-12 space-y-7">
          {PORTFOLIO_DATA.research.map((item, idx) => {
            const isExpanded = expandedIds.includes(item.id)
            return (
              <RevealBlock key={item.id} delay={idx * 0.08}>
                <article className="glass-panel border-shimmer overflow-hidden rounded-[30px] p-5 sm:p-8">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className="font-tech text-xs font-medium tracking-[0.2em]"
                          style={{ color: item.accent }}
                        >
                          RESEARCH /{item.number}
                        </span>
                        <span className="rounded-full border border-[#E8D6BE]/30 bg-[#E8D6BE]/10 px-2.5 py-0.5 font-tech text-[9.5px] uppercase tracking-[0.14em] text-[#E8D6BE]">
                          {item.status}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[clamp(1.45rem,2.5vw,2.15rem)] font-semibold tracking-[-0.02em] text-[#F8F5F7]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-editorial text-xl text-[#D8A5B5]">
                        {item.area}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D] px-4 py-2 font-tech text-[10.5px] uppercase tracking-[0.14em] text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                    >
                      <span>{isExpanded ? 'Collapse' : 'Expand Details'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <p className="mt-4 max-w-3xl text-[15px] leading-[1.76] text-[#B8AFBD]">
                    {item.description}
                  </p>

                  {/* Expandable Scientific Visualization & Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-7 space-y-6 border-t border-[#352C39]/80 pt-7">
                          {/* Pipeline diagram for NLP */}
                          {item.pipeline && (
                            <div>
                              <p className="mb-3 font-tech text-[10px] uppercase tracking-[0.2em] text-[#E8D6BE]">
                                Conceptual NLP Pipeline
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                {item.pipeline.map((step, i) => (
                                  <div key={step} className="flex items-center gap-2">
                                    <span className="rounded-xl border border-[#D8A5B5]/28 bg-[#19131D] px-3.5 py-2 font-tech text-[11px] text-[#F8F5F7]">
                                      <span className="mr-1.5 text-[#D8A5B5]">0{i + 1}</span>
                                      {step}
                                    </span>
                                    {i < item.pipeline!.length - 1 && (
                                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D8A5B5]/70" />
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="grid gap-6 lg:grid-cols-12">
                            {/* Research interests chips */}
                            <div className="lg:col-span-5">
                              <p className="mb-3 font-tech text-[10.5px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                                Research Focus Areas
                              </p>
                              <ul className="flex flex-wrap gap-2">
                                {item.interests.map((interest) => (
                                  <li
                                    key={interest}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#0C0B10]/55 px-3 py-1.5 text-[12.5px] text-[#D9D9E3]"
                                  >
                                    <GlassStar size={9} fill={item.accent} />
                                    {interest}
                                  </li>
                                ))}
                              </ul>

                              {item.documentUrl && (
                                <a
                                  href={item.documentUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D8A5B5]/40 bg-[#351421]/60 px-4 py-2 text-xs text-[#F8F5F7] hover:bg-[#B83255]/80"
                                >
                                  <FileText className="h-3.5 w-3.5" />
                                  View Research Document
                                </a>
                              )}
                            </div>

                            {/* Interactive visualization */}
                            <div className="lg:col-span-7">
                              {item.visualType === 'optimization' ? (
                                <OptimizationLandscape />
                              ) : (
                                <SentimentDemo />
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </RevealBlock>
            )
          })}
        </div>
      </div>
    </section>
  )
}
