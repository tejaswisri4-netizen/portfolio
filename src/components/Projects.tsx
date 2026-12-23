import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { useState } from 'react'
import { PORTFOLIO_DATA, type Project, type ProjectCategory } from '../data/portfolioData'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import { SectionHeader } from './AmbientEffects'
import { ProjectVisual } from './ProjectVisuals'

interface ProjectsProps {
  onSelectProject: (project: Project) => void
}

/** Subtle 3D tilt wrapper for desktop bento cards */
function TiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduced = useReducedMotionSafe()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || window.innerWidth < 1024) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 4, ry: px * 4 })
  }

  const onLeave = () => setTilt({ rx: 0, ry: 0 })

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project: Project) =>
          project.filterCategories.includes(activeCategory),
        )

  return (
    <section id="projects" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      {/* Subtle section light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-[#351421]/35 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="01 / SELECTED WORK"
            title="Ideas Engineered Into Reality."
            italicWord="Reality."
            subtitle="A collection of projects exploring the intersection of intelligence, data and real-world problem solving."
          />

          {/* Count indicator */}
          <div className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#B8AFBD]">
            Showing <span className="text-[#E8D6BE]">0{filtered.length}</span> of{' '}
            <span>0{PORTFOLIO_DATA.projects.length}</span> works
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {PORTFOLIO_DATA.projectCategories.map((cat) => {
            const isSelected = activeCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${
                  isSelected
                    ? 'text-[#F8F5F7]'
                    : 'border border-[#352C39] bg-[#19131D]/55 text-[#B8AFBD] hover:border-[#D8A5B5]/40 hover:text-[#F8F5F7]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#D8A5B5]/55 bg-gradient-to-r from-[#351421] to-[#B83255]/75"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>

        {/* Asymmetrical Pinterest Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 26, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={
                  filtered.length === PORTFOLIO_DATA.projects.length
                    ? project.layoutSpan
                    : filtered.length === 1
                      ? 'lg:col-span-12'
                      : 'lg:col-span-6'
                }
              >
                <TiltCard className="h-full">
                  <div
                    className="glass-panel border-shimmer group relative flex h-full flex-col overflow-hidden rounded-[28px] p-5 shadow-[0_22px_65px_-28px_rgba(0,0,0,0.9)] transition-all duration-300 hover:border-[#D8A5B5]/35 sm:p-7"
                    style={{
                      backgroundImage: `radial-gradient(circle at 88% 10%, ${project.accentSoft}, transparent 42%)`,
                    }}
                  >
                    {/* Header metadata */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="font-tech text-xs font-medium tracking-[0.2em]"
                          style={{ color: project.accent }}
                        >
                          /{project.number}
                        </span>
                        <span className="h-3 w-[1px] bg-[#352C39]" />
                        <span className="font-tech text-[10.5px] uppercase tracking-[0.14em] text-[#B8AFBD]">
                          {project.category}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9EC5B2]/25 bg-[#9EC5B2]/10 px-2.5 py-0.5 font-tech text-[9.5px] uppercase tracking-[0.14em] text-[#D7ECE2]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9EC5B2]" />
                        {project.status}
                      </span>
                    </div>

                    {/* Animated Visualization */}
                    <ProjectVisual visualType={project.visualType} />

                    {/* Title & Description */}
                    <div className="mt-6 flex-1">
                      <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.8rem)] font-semibold leading-tight tracking-[-0.02em] text-[#F8F5F7] transition-colors group-hover:text-[#E8D6BE]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#B8AFBD]">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#352C39] bg-[#0C0B10]/55 px-2.5 py-1 font-tech text-[10.5px] text-[#D9D9E3]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#352C39]/80 pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="btn-cherry inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F8F5F7]"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/70 px-4 py-2.5 text-xs text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/70 px-4 py-2.5 text-xs text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="glass-panel mt-10 rounded-3xl p-10 text-center">
            <p className="font-editorial text-2xl text-[#E8D6BE]">
              No projects match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 rounded-full border border-[#D8A5B5]/40 px-5 py-2 text-xs text-[#F8F5F7] hover:bg-[#351421]/50"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
