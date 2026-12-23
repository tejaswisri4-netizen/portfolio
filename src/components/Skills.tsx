import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Layers, X } from 'lucide-react'
import { useState } from 'react'
import {
  PORTFOLIO_DATA,
  type Project,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData'
import { GlassStar, SectionHeader } from './AmbientEffects'

interface SkillsProps {
  onSelectProject: (project: Project) => void
}

export function Skills({ onSelectProject }: SkillsProps) {
  const [category, setCategory] = useState<SkillCategory>('All')
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(
    PORTFOLIO_DATA.skills[0],
  )

  const filtered =
    category === 'All'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === category)

  const relatedProjects = selectedSkill
    ? PORTFOLIO_DATA.projects.filter((p) =>
        selectedSkill.relatedProjectIds.includes(p.id),
      )
    : []

  return (
    <section id="skills" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/3 h-80 w-80 rounded-full bg-[#B7A9CC]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          label="05 / TECHNICAL ECOSYSTEM"
          title="The Tools Behind My Ideas."
          italicWord="Ideas."
          subtitle="An interactive mood board of technologies explored through academic coursework, projects, and industry internship — click any tile to inspect its context."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const isSelected = category === cat
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${
                  isSelected
                    ? 'text-[#F8F5F7]'
                    : 'border border-[#352C39] bg-[#19131D]/55 text-[#B8AFBD] hover:border-[#D8A5B5]/40 hover:text-[#F8F5F7]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#D8A5B5]/55 bg-gradient-to-r from-[#351421] to-[#B83255]/75"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: Pinterest Mood Board Technology Tiles */}
          <motion.div
            layout
            className="flex flex-wrap content-start gap-3 lg:col-span-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((skill, idx) => {
                const active = selectedSkill?.name === skill.name
                return (
                  <motion.button
                    key={skill.name}
                    layout
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.88 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.015, 0.25) }}
                    whileHover={{ y: -4, scale: 1.03 }}
                    className={`group flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition-all ${
                      active
                        ? 'border-[#D8A5B5]/65 bg-gradient-to-br from-[#351421]/85 to-[#19131D] text-[#F8F5F7] shadow-[0_14px_34px_-16px_rgba(184,50,85,0.65)]'
                        : 'glass-panel border-[#352C39]/90 text-[#D9D9E3] hover:border-[#D8A5B5]/40 hover:text-[#F8F5F7]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        backgroundColor: skill.accent,
                        boxShadow: `0 0 12px ${skill.accent}80`,
                      }}
                    />
                    <span className="font-display text-[13.5px] font-medium sm:text-sm">
                      {skill.name}
                    </span>
                  </motion.button>
                )
              })}
            </AnimatePresence>
          </motion.div>

          {/* Right: Selected Technology Inspector Card */}
          <div className="lg:col-span-4">
            <div className="glass-panel border-shimmer sticky top-24 rounded-[28px] p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#352C39]/80 pb-3">
                <span className="inline-flex items-center gap-2 font-tech text-[10px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                  <Layers className="h-3.5 w-3.5" />
                  Technology Note
                </span>
                {selectedSkill && (
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    aria-label="Clear selected technology"
                    className="rounded-full p-1 text-[#B8AFBD] hover:bg-[#351421]/60 hover:text-[#F8F5F7]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {selectedSkill ? (
                  <motion.div
                    key={selectedSkill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-center gap-2.5">
                      <GlassStar size={14} fill={selectedSkill.accent} />
                      <h3 className="font-display text-2xl font-bold text-[#F8F5F7]">
                        {selectedSkill.name}
                      </h3>
                    </div>

                    <p className="mt-1 font-tech text-[10px] uppercase tracking-[0.18em] text-[#E8D6BE]">
                      {selectedSkill.category}
                    </p>

                    <p className="mt-4 text-[14px] leading-relaxed text-[#B8AFBD]">
                      {selectedSkill.purpose}
                    </p>

                    {relatedProjects.length > 0 && (
                      <div className="mt-5 border-t border-[#352C39]/80 pt-4">
                        <p className="mb-2.5 font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                          Related Portfolio Work
                        </p>
                        <div className="space-y-2">
                          {relatedProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => onSelectProject(proj)}
                              className="flex w-full items-center justify-between rounded-xl border border-[#352C39] bg-[#0C0B10]/55 px-3.5 py-2.5 text-left text-[12.5px] text-[#F8F5F7] transition hover:border-[#D8A5B5]/45 hover:bg-[#351421]/45"
                            >
                              <span>
                                <span className="mr-2 font-tech text-[10px] text-[#D8A5B5]">
                                  /{proj.number}
                                </span>
                                {proj.shortTitle}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#E8D6BE]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="mt-5 font-tech text-[9.5px] leading-snug text-[#B8AFBD]/75">
                      * Editable record of academic and project exposure — no expert-level
                      proficiency claims.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-6 text-center"
                  >
                    <GlassStar size={22} fill="#D8A5B5" className="mx-auto" />
                    <p className="mt-3 font-editorial text-xl text-[#E8D6BE]">
                      Select any technology tile
                    </p>
                    <p className="mt-1 text-xs text-[#B8AFBD]">
                      View its category, context, and linked portfolio projects.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
