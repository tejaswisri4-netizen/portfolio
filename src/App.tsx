import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Check, Info, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { Academics } from './components/Academics'
import {
  BackToTopButton,
  PaperGrainOverlay,
  ScrollProgressBar,
} from './components/AmbientEffects'
import { CaseStudyModal } from './components/CaseStudyModal'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { OpenToWork } from './components/OpenToWork'
import { Preloader } from './components/Preloader'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { Skills } from './components/Skills'
import { TejasAI } from './components/TejasAI'
import { PORTFOLIO_DATA, type Project } from './data/portfolioData'

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [toast, setToast] = useState<{ kind: 'ok' | 'info'; message: string } | null>(null)
  const [, setIntroFinished] = useState(false)

  const showToast = useCallback((message: string, kind: 'ok' | 'info' = 'info') => {
    setToast({ message, kind })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 4200)
    return () => window.clearTimeout(timer)
  }, [toast])

  // Sync project modal with URL hash for static hosting & browser Back/Forward support
  const syncFromHash = useCallback(() => {
    const hash = window.location.hash
    if (hash.startsWith('#project/')) {
      const id = hash.slice('#project/'.length)
      const match = PORTFOLIO_DATA.projects.find((p) => p.id === id)
      setSelectedProject(match ?? null)
    } else if (selectedProject) {
      setSelectedProject(null)
    }
  }, [selectedProject])

  useEffect(() => {
    const onInitialHash = () => {
      const hash = window.location.hash
      if (hash.startsWith('#project/')) {
        const id = hash.slice('#project/'.length)
        const match = PORTFOLIO_DATA.projects.find((p) => p.id === id)
        if (match) setSelectedProject(match)
      }
    }
    onInitialHash()
  }, [])

  useEffect(() => {
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [syncFromHash])

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project)
    if (window.location.hash !== `#project/${project.id}`) {
      window.history.pushState(null, '', `#project/${project.id}`)
    }
  }, [])

  const closeProject = useCallback(() => {
    setSelectedProject(null)
    if (window.location.hash.startsWith('#project/')) {
      window.history.pushState(null, '', '#projects')
    }
  }, [])

  const stepProject = useCallback(
    (delta: number) => {
      if (!selectedProject) return
      const idx = PORTFOLIO_DATA.projects.findIndex((p) => p.id === selectedProject.id)
      const nextIdx =
        (idx + delta + PORTFOLIO_DATA.projects.length) % PORTFOLIO_DATA.projects.length
      const nextProj = PORTFOLIO_DATA.projects[nextIdx]
      setSelectedProject(nextProj)
      window.history.replaceState(null, '', `#project/${nextProj.id}`)
    },
    [selectedProject],
  )

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleCopyEmail = useCallback(async () => {
    const email = PORTFOLIO_DATA.personal.email
    try {
      await navigator.clipboard.writeText(email)
      setEmailCopied(true)
      showToast(`Copied ${email} to clipboard`, 'ok')
      window.setTimeout(() => setEmailCopied(false), 2600)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        setEmailCopied(true)
        showToast(`Copied ${email} to clipboard`, 'ok')
        window.setTimeout(() => setEmailCopied(false), 2600)
      } catch {
        showToast(`Please copy manually: ${email}`, 'info')
      }
      document.body.removeChild(textarea)
    }
  }, [showToast])

  const handleDownloadCV = useCallback(() => {
    const resume = PORTFOLIO_DATA.personal.resumePath.trim()
    if (!resume) {
      showToast(
        'CV PDF has not been attached yet — request it via tejaswisri4@gmail.com or add resumePath in src/data/portfolioData.ts.',
        'info',
      )
      return
    }
    const link = document.createElement('a')
    link.href = resume
    link.download = ''
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    showToast('Downloading CV...', 'ok')
  }, [showToast])

  const handleIntroDone = useCallback(() => setIntroFinished(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#0C0B10] text-[#F8F5F7]">
        {/* Cinematic one-time session preloader */}
        <Preloader onDone={handleIntroDone} />

        {/* Subtle editorial grain texture */}
        <PaperGrainOverlay />

        {/* Reading scroll progress line */}
        <ScrollProgressBar />

        {/* Floating plum navigation bar */}
        <Navbar
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onDownloadCV={handleDownloadCV}
        />

        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[95] focus:rounded-full focus:bg-[#B83255] focus:px-4 focus:py-2 focus:text-xs focus:text-[#F8F5F7]"
        >
          Skip to main content
        </a>

        <main id="main-content" className="relative z-10">
          <Hero onDownloadCV={handleDownloadCV} />

          <div className="holo-line mx-auto max-w-6xl opacity-60" aria-hidden="true" />
          <Projects onSelectProject={openProject} />

          <div className="holo-line mx-auto max-w-6xl opacity-50" aria-hidden="true" />
          <Experience />

          <div className="holo-line mx-auto max-w-6xl opacity-50" aria-hidden="true" />
          <Research />

          <div className="holo-line mx-auto max-w-6xl opacity-50" aria-hidden="true" />
          <Academics />

          <div className="holo-line mx-auto max-w-6xl opacity-50" aria-hidden="true" />
          <Skills onSelectProject={openProject} />

          <div className="holo-line mx-auto max-w-6xl opacity-50" aria-hidden="true" />
          <About />

          <OpenToWork onDownloadCV={handleDownloadCV} />

          <Contact
            onDownloadCV={handleDownloadCV}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
          />
        </main>

        <Footer />

        {/* Back to top & TEJAS.AI portfolio assistant */}
        <BackToTopButton />
        <TejasAI />

        {/* Full-screen Case Study Modal */}
        <CaseStudyModal
          project={selectedProject}
          onClose={closeProject}
          onPrev={() => stepProject(-1)}
          onNext={() => stepProject(1)}
        />

        {/* Ctrl+K / Cmd+K Command Palette */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={openProject}
          onCopyEmail={handleCopyEmail}
          onDownloadCV={handleDownloadCV}
        />

        {/* Graceful Toast Notifications */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="glass-panel-strong fixed bottom-6 left-1/2 z-[95] flex w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-3 text-xs leading-relaxed text-[#F8F5F7] shadow-2xl"
            >
              {toast.kind === 'ok' ? (
                <Check className="h-4 w-4 shrink-0 text-[#9EC5B2]" />
              ) : (
                <Info className="h-4 w-4 shrink-0 text-[#E8D6BE]" />
              )}
              <span className="flex-1">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="rounded-full p-1 text-[#B8AFBD] hover:text-[#F8F5F7]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
