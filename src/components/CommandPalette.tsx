import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  Briefcase,
  Compass,
  Copy,
  Download,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Search,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { PORTFOLIO_DATA, type Project } from '../data/portfolioData'

interface CommandItem {
  id: string
  group: string
  label: string
  subtitle: string
  keywords: string
  icon: React.ComponentType<{ className?: string }>
  action: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onSelectProject: (project: Project) => void
  onCopyEmail: () => void
  onDownloadCV: () => void
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onDownloadCV,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    onClose()
  }

  const allItems = useMemo<CommandItem[]>(() => {
    const quick: CommandItem[] = [
      {
        id: 'qa-copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        subtitle: PORTFOLIO_DATA.personal.email,
        keywords: 'copy email mail clipboard contact',
        icon: Copy,
        action: () => {
          onCopyEmail()
          onClose()
        },
      },
      {
        id: 'qa-projects',
        group: 'Quick Actions',
        label: 'View Projects',
        subtitle: 'Jump to selected work gallery',
        keywords: 'projects portfolio work blinkit medicine yolo',
        icon: FolderGit2,
        action: () => scrollTo('projects'),
      },
      {
        id: 'qa-research',
        group: 'Quick Actions',
        label: 'View Research',
        subtitle: 'Optimization & Financial Sentiment NLP',
        keywords: 'research optimization nlp sentiment',
        icon: FlaskConical,
        action: () => scrollTo('research'),
      },
      {
        id: 'qa-internship',
        group: 'Quick Actions',
        label: 'View Internship',
        subtitle: `${PORTFOLIO_DATA.experience.company} · ${PORTFOLIO_DATA.experience.role}`,
        keywords: 'internship pyoda agentic ai experience',
        icon: Briefcase,
        action: () => scrollTo('experience'),
      },
      {
        id: 'qa-academics',
        group: 'Quick Actions',
        label: 'View Academics',
        subtitle: `${PORTFOLIO_DATA.personal.cgpa} CGPA · ${PORTFOLIO_DATA.personal.degree}`,
        keywords: 'academics cgpa amrita degree 2028',
        icon: GraduationCap,
        action: () => scrollTo('academics'),
      },
      {
        id: 'qa-cv',
        group: 'Quick Actions',
        label: 'Download CV',
        subtitle: PORTFOLIO_DATA.personal.resumePath
          ? 'Save resume PDF'
          : 'Check CV availability',
        keywords: 'download cv resume pdf',
        icon: Download,
        action: () => {
          onDownloadCV()
          onClose()
        },
      },
      {
        id: 'qa-top',
        group: 'Quick Actions',
        label: 'Back to Top',
        subtitle: 'Return to TEJAS.OS hero',
        keywords: 'top scroll hero home',
        icon: ArrowUp,
        action: () => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          onClose()
        },
      },
    ]

    const sections: CommandItem[] = PORTFOLIO_DATA.navLinks.map((n) => ({
      id: `sec-${n.id}`,
      group: 'Sections',
      label: n.label,
      subtitle: `Navigate to #${n.id}`,
      keywords: `section navigate ${n.label.toLowerCase()}`,
      icon: Compass,
      action: () => scrollTo(n.id),
    }))

    const projects: CommandItem[] = PORTFOLIO_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      subtitle: p.category,
      keywords: `${p.title} ${p.category} ${p.techStack.join(' ')}`.toLowerCase(),
      icon: FolderGit2,
      action: () => {
        onSelectProject(p)
        onClose()
      },
    }))

    const research: CommandItem[] = PORTFOLIO_DATA.research.map((r) => ({
      id: `res-${r.id}`,
      group: 'Research',
      label: r.title,
      subtitle: r.area,
      keywords: `${r.title} ${r.area} ${r.interests.join(' ')}`.toLowerCase(),
      icon: FlaskConical,
      action: () => scrollTo('research'),
    }))

    const skills: CommandItem[] = PORTFOLIO_DATA.skills.map((s) => ({
      id: `skill-${s.name}`,
      group: 'Technical Skills',
      label: s.name,
      subtitle: s.category,
      keywords: `${s.name} ${s.category} ${s.purpose}`.toLowerCase(),
      icon: Layers,
      action: () => scrollTo('skills'),
    }))

    const contact: CommandItem[] = [
      {
        id: 'contact-email',
        group: 'Contact',
        label: PORTFOLIO_DATA.personal.email,
        subtitle: 'Open Contact section',
        keywords: 'email mail contact reach connect',
        icon: Mail,
        action: () => scrollTo('contact'),
      },
    ]

    return [...quick, ...projects, ...research, ...sections, ...skills, ...contact]
  }, [onCopyEmail, onDownloadCV, onSelectProject]) // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 14)
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    )
  }, [allItems, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].action()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-[#0C0B10]/78 px-4 pt-[12vh] backdrop-blur-lg"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong w-full max-w-xl overflow-hidden rounded-[26px] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#352C39] px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#D8A5B5]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, research, skills, actions..."
                className="flex-1 bg-transparent text-sm text-[#F8F5F7] placeholder:text-[#B8AFBD]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-full p-1 text-[#B8AFBD] hover:bg-[#351421]/60 hover:text-[#F8F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <ul className="max-h-[55vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-[#B8AFBD]">
                  No matching portfolio entries found for “{query}”.
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const selected = idx === activeIndex
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition ${
                          selected
                            ? 'bg-[#351421]/75 text-[#F8F5F7]'
                            : 'text-[#D9D9E3] hover:bg-[#19131D]/80'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                              selected
                                ? 'border-[#D8A5B5]/45 bg-[#B83255]/35 text-[#E8D6BE]'
                                : 'border-[#352C39] bg-[#0C0B10]/60 text-[#D8A5B5]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-medium">
                              {item.label}
                            </p>
                            <p className="truncate text-[11.5px] text-[#B8AFBD]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="hidden shrink-0 font-tech text-[9px] uppercase tracking-[0.16em] text-[#B8AFBD] sm:inline">
                          {item.group}
                        </span>
                      </button>
                    </li>
                  )
                })
              )}
            </ul>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-[#352C39]/80 bg-[#0C0B10]/60 px-5 py-2.5 font-tech text-[10px] text-[#B8AFBD]">
              <span>↑ ↓ Navigate · Enter Select · Esc Close</span>
              <span className="text-[#D8A5B5]">TEJAS.OS</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
