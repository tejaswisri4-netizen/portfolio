import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar, RevealBlock, SectionHeader } from './AmbientEffects'

export function About() {
  const { personal, brand } = PORTFOLIO_DATA
  const hasPortrait = Boolean(personal.portraitImage)

  return (
    <section id="about" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-[#351421]/45 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          label="06 / ABOUT ME"
          title="More Than Just Code."
          italicWord="Code."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Pinterest Editorial Collage Card */}
          <RevealBlock className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Layered translucent background paper card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -rotate-2 rounded-[32px] border border-[#D8A5B5]/16 bg-[#19131D]/45"
              />

              <div className="glass-panel border-shimmer relative overflow-hidden rounded-[30px] p-6 sm:p-8">
                {/* Washi tape accent */}
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-2 right-12 h-5 w-24 rotate-3 rounded-sm"
                />

                {hasPortrait ? (
                  <div className="overflow-hidden rounded-2xl border border-[#D8A5B5]/25">
                    <img
                      src={personal.portraitImage}
                      alt={personal.portraitAlt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative overflow-hidden rounded-2xl border border-[#D8A5B5]/20 bg-gradient-to-br from-[#23141E] via-[#19131D] to-[#0F0C14] p-7">
                    {/* Delicate abstract editorial flower */}
                    <svg
                      viewBox="0 0 180 180"
                      className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 opacity-50"
                      aria-hidden="true"
                    >
                      {[0, 60, 120, 180, 240, 300].map((deg) => (
                        <ellipse
                          key={deg}
                          cx="90"
                          cy="52"
                          rx="18"
                          ry="36"
                          transform={`rotate(${deg} 90 90)`}
                          fill="#D8A5B5"
                          fillOpacity="0.16"
                          stroke="#E8D6BE"
                          strokeOpacity="0.28"
                          strokeWidth="0.9"
                        />
                      ))}
                      <circle cx="90" cy="90" r="8" fill="#E8D6BE" fillOpacity="0.6" />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-tech text-[9.5px] uppercase tracking-[0.24em] text-[#D8A5B5]">
                        Personal Note
                      </span>
                      <GlassStar size={14} fill="#E8D6BE" />
                    </div>

                    <p className="relative z-10 mt-6 font-editorial text-[30px] leading-[1.15] text-[#F8F5F7]">
                      “{brand.aboutPhilosophy}”
                    </p>

                    <div className="relative z-10 mt-8 border-t border-[#F8F5F7]/12 pt-4">
                      <p className="font-display text-sm font-semibold text-[#E8D6BE]">
                        {personal.fullName}
                      </p>
                      <p className="mt-0.5 font-tech text-[10px] uppercase tracking-[0.16em] text-[#B8AFBD]">
                        {personal.institution}
                      </p>
                    </div>
                  </div>
                )}

                {/* Handwritten-style annotation & quick facts */}
                <div className="mt-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#352C39]/80 pb-3">
                    <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                      Discipline
                    </span>
                    <span className="text-[13px] text-[#F8F5F7]">{personal.degree}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#352C39]/80 pb-3">
                    <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                      Focus
                    </span>
                    <span className="text-[13px] text-[#D8A5B5]">AI · NLP · Data Science</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                      Class of
                    </span>
                    <span className="font-tech text-[13px] text-[#E8D6BE]">
                      {personal.expectedGraduation}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Right: Editorial Biography & Animated Keywords */}
          <RevealBlock delay={0.1} className="lg:col-span-7">
            <div className="glass-panel rounded-[30px] p-6 sm:p-9">
              <div className="space-y-4 text-[15.5px] leading-[1.82] text-[#D9D9E3]/92">
                {personal.aboutBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Animated keywords ribbon */}
              <div className="mt-8 border-t border-[#352C39]/85 pt-7">
                <p className="mb-4 font-tech text-[10px] uppercase tracking-[0.22em] text-[#D8A5B5]">
                  Guiding Words
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {personal.keywords.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.09 }}
                      className="inline-flex items-center gap-4"
                    >
                      <span className="font-editorial text-[26px] text-[#E8D6BE] sm:text-[32px]">
                        {word}
                      </span>
                      {idx < personal.keywords.length - 1 && (
                        <GlassStar size={11} fill="#D8A5B5" opacity={0.7} />
                      )}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Professional Interests Strip */}
              <div className="mt-7 border-t border-[#352C39]/85 pt-6">
                <p className="mb-3 font-tech text-[10px] uppercase tracking-[0.22em] text-[#B8AFBD]">
                  Professional Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {personal.professionalInterests.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#352C39] bg-[#0C0B10]/55 px-3 py-1 text-[12px] text-[#D9D9E3]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}
