import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  X,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/portfolioData'
import { GlassStar } from './AmbientEffects'
import { ProjectVisual } from './ProjectVisuals'

interface CaseStudyModalProps {
  project: Project | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
}: CaseStudyModalProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)

  // Save/restore focus + lock background scroll + keyboard nav + focus trap
  useEffect(() => {
    if (!project) return

    lastFocusedRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        onPrev()
      } else if (e.key === 'ArrowRight') {
        onNext()
      } else if (e.key === 'Tab' && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      lastFocusedRef.current?.focus()
    }
  }, [project, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#0C0B10]/82 p-3 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            ref={containerRef}
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative my-auto max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[32px] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)]"
          >
            {/* Top sticky toolbar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#352C39]/90 bg-[#140F18]/92 px-5 py-4 backdrop-blur-xl sm:px-8">
              <div className="flex items-center gap-3">
                <GlassStar size={14} fill={project.accent} />
                <span className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#D8A5B5]">
                  Case Study /{project.number}
                </span>
                <span className="hidden rounded-full border border-[#9EC5B2]/25 bg-[#9EC5B2]/10 px-2.5 py-0.5 font-tech text-[9.5px] uppercase tracking-[0.14em] text-[#D7ECE2] sm:inline-flex">
                  {project.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#352C39] bg-[#19131D] text-[#D9D9E3] transition hover:border-[#D8A5B5]/50 hover:text-[#F8F5F7]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#352C39] bg-[#19131D] text-[#D9D9E3] transition hover:border-[#D8A5B5]/50 hover:text-[#F8F5F7]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#D8A5B5]/35 bg-[#351421]/70 text-[#F8F5F7] transition hover:bg-[#B83255]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Content body */}
            <div className="space-y-9 p-5 sm:p-8 lg:p-10">
              {/* Heading */}
              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                  {project.category}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-[clamp(1.8rem,4vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F8F5F7]"
                >
                  {project.title}
                </h2>
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#D9D9E3]/90">
                  {project.caseStudy.overview}
                </p>
              </div>

              {/* Live animated preview visual */}
              <ProjectVisual visualType={project.visualType} />

              {/* Animated conceptual architecture diagram */}
              {project.architectureFlow && project.architectureFlow.length > 0 && (
                <div className="rounded-2xl border border-[#352C39] bg-[#0C0B10]/55 p-5 sm:p-6">
                  <p className="mb-4 font-tech text-[10.5px] uppercase tracking-[0.22em] text-[#E8D6BE]">
                    Conceptual Architecture &amp; Workflow
                  </p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    {project.architectureFlow.map((step, idx) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + idx * 0.08 }}
                        className="flex items-center gap-2 sm:gap-3"
                      >
                        <div className="rounded-xl border border-[#D8A5B5]/25 bg-[#19131D]/85 px-3.5 py-2 font-tech text-[11px] text-[#F8F5F7]">
                          <span className="mr-1.5 text-[#D8A5B5]">0{idx + 1}</span>
                          {step}
                        </div>
                        {idx < project.architectureFlow!.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D8A5B5]/70" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Editorial Case Study Sections */}
              <div className="grid gap-5 md:grid-cols-2">
                {project.caseStudy.sections.map((section) => (
                  <div
                    key={section.label}
                    className="rounded-2xl border border-[#352C39]/85 bg-[#19131D]/55 p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-[#E8D6BE]">
                      {section.label}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#B8AFBD]">
                      {section.content}
                    </p>
                    {section.bullets && (
                      <ul className="mt-3 space-y-1.5">
                        {section.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] text-[#D9D9E3]/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8A5B5]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Key Features & Tech Stack */}
              <div className="grid gap-6 border-t border-[#352C39] pt-7 md:grid-cols-2">
                <div>
                  <h3 className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                    Key Focus &amp; Capabilities
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 rounded-xl border border-[#352C39]/70 bg-[#0C0B10]/45 px-3 py-2 text-[12.5px] text-[#D9D9E3]"
                      >
                        <GlassStar size={9} fill={project.accent} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                    Technologies Used
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#D8A5B5]/25 bg-[#351421]/40 px-3.5 py-1.5 font-tech text-[11.5px] text-[#F8F5F7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Verified Results (conditional) */}
                  {project.verifiedResults.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-tech text-[10.5px] uppercase tracking-[0.2em] text-[#E8D6BE]">
                        Verified Results
                      </h4>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {project.verifiedResults.map((res) => (
                          <div
                            key={res.label}
                            className="rounded-xl border border-[#E8D6BE]/25 bg-[#0C0B10]/50 p-3"
                          >
                            <p className="font-display text-lg font-semibold text-[#F8F5F7]">
                              {res.value}
                            </p>
                            <p className="font-tech text-[9.5px] uppercase tracking-[0.14em] text-[#B8AFBD]">
                              {res.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Optional Screenshots Gallery */}
              {project.screenshots.length > 0 ? (
                <div className="space-y-3 border-t border-[#352C39] pt-7">
                  <h3 className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                    Project Screenshots
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.screenshots.map((shot) => (
                      <figure
                        key={shot.src}
                        className="overflow-hidden rounded-2xl border border-[#352C39]"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="h-auto w-full object-cover"
                        />
                        {shot.caption && (
                          <figcaption className="bg-[#19131D] px-3 py-2 text-xs text-[#B8AFBD]">
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-2xl border border-[#352C39] bg-[#0C0B10]/50 px-4 py-3.5 text-[12.5px] text-[#B8AFBD]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8A5B5]" />
                  <span>
                    Actual screenshots, ER diagrams, verified benchmark metrics, repository
                    URLs, and live demo links can be added in{' '}
                    <code className="font-tech text-[#E8D6BE]">src/data/portfolioData.ts</code>{' '}
                    whenever available. None are fabricated here.
                  </span>
                </div>
              )}

              {/* Footer links + Next/Prev */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#352C39] pt-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cherry inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F8F5F7]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View Source Code
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D8A5B5]/40 bg-[#19131D] px-5 py-2.5 text-xs text-[#F8F5F7] hover:bg-[#351421]/60"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Live Demo
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex items-center gap-2 rounded-full border border-[#352C39] bg-[#19131D] px-4 py-2 text-xs text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8A5B5]/40 bg-[#351421]/65 px-4 py-2 text-xs text-[#F8F5F7] transition hover:bg-[#B83255]/85"
                  >
                    Next Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
