import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useActiveSection'
import { TSMonogram } from './TSMonogram'

interface NavbarProps {
  onOpenCommandPalette: () => void
  onDownloadCV: () => void
}

export function Navbar({ onOpenCommandPalette, onDownloadCV }: NavbarProps) {
  const sectionIds = PORTFOLIO_DATA.navLinks.map((n) => n.id)
  const activeId = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (id: string) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-panel-strong shadow-[0_14px_45px_-20px_rgba(0,0,0,0.9)]'
              : 'glass-panel shadow-[0_8px_30px_-18px_rgba(0,0,0,0.75)]'
          }`}
        >
          {/* Left: Monogram & Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-2"
            aria-label="TEJAS.OS — Back to home"
          >
            <TSMonogram
              size={34}
              idSuffix="nav"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[13px] font-bold tracking-[0.14em] text-[#F8F5F7]">
                {PORTFOLIO_DATA.brand.name}
              </span>
              <span className="mt-0.5 hidden font-tech text-[9px] uppercase tracking-[0.2em] text-[#B8AFBD] xl:block">
                Digital Dreamscape
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav Links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.id)
                    }}
                    className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#F8F5F7]'
                        : 'text-[#B8AFBD] hover:text-[#F8F5F7]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-x-3 bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#B83255] via-[#D8A5B5] to-[#E8D6BE]"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right: Status, Search, Download CV */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('contact')
              }}
              className="hidden items-center gap-1.5 rounded-full border border-[#9EC5B2]/25 bg-[#9EC5B2]/10 px-2.5 py-1 font-tech text-[10px] uppercase tracking-[0.12em] text-[#D7ECE2] transition hover:border-[#9EC5B2]/50 xl:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#9EC5B2] animate-pulse-soft" />
              {PORTFOLIO_DATA.personal.availability}
            </a>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Search portfolio (Ctrl+K)"
              title="Search (Ctrl+K / Cmd+K)"
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/80 px-2.5 text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden font-tech text-[10px] text-[#B8AFBD] md:inline">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={onDownloadCV}
              className="hidden items-center gap-1.5 rounded-full border border-[#D8A5B5]/40 bg-gradient-to-r from-[#351421] to-[#B83255]/85 px-3.5 py-2 text-[11.5px] font-medium text-[#F8F5F7] transition hover:brightness-110 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{PORTFOLIO_DATA.personal.resumePath ? 'Download CV' : 'CV'}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#352C39] bg-[#19131D]/85 text-[#F8F5F7] transition hover:border-[#D8A5B5]/45 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0C0B10]/85 backdrop-blur-xl lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong mx-4 mt-20 rounded-3xl p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#352C39] pb-3">
                <span className="font-tech text-[10px] uppercase tracking-[0.25em] text-[#D8A5B5]">
                  Navigate TEJAS.OS
                </span>
                <span className="inline-flex items-center gap-1.5 font-tech text-[10px] text-[#D7ECE2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9EC5B2] animate-pulse-soft" />
                  {PORTFOLIO_DATA.personal.availability}
                </span>
              </div>

              <ul className="grid grid-cols-2 gap-2">
                {PORTFOLIO_DATA.navLinks.map((link, idx) => {
                  const isActive = activeId === link.id
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(link.id)
                        }}
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-sm font-medium transition ${
                          isActive
                            ? 'border-[#D8A5B5]/45 bg-[#351421]/60 text-[#F8F5F7]'
                            : 'border-[#352C39]/80 bg-[#19131D]/55 text-[#B8AFBD] hover:text-[#F8F5F7]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-tech text-[9px] text-[#D8A5B5]/80">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#352C39] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCommandPalette()
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#352C39] bg-[#19131D] px-4 py-2.5 text-xs font-medium text-[#D9D9E3]"
                >
                  <Search className="h-3.5 w-3.5" />
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onDownloadCV()
                  }}
                  className="btn-cherry flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-[#F8F5F7]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {PORTFOLIO_DATA.personal.resumePath ? 'Download CV' : 'CV Info'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
