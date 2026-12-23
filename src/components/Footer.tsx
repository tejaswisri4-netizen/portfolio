import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar } from './AmbientEffects'
import { TSMonogram } from './TSMonogram'

export function Footer() {
  const { brand, personal } = PORTFOLIO_DATA

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <footer className="relative px-5 pb-12 pt-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Decorative holographic hairline */}
        <div className="holo-line mb-10 w-full" aria-hidden="true" />

        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <TSMonogram size={34} idSuffix="footer" />
            <div>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="font-display text-sm font-bold tracking-[0.18em] text-[#F8F5F7]">
                  {brand.name}
                </span>
                <GlassStar
                  size={12}
                  fill="#E8D6BE"
                  className="animate-twinkle"
                />
              </div>
              <p className="mt-0.5 font-editorial text-lg text-[#D8A5B5]">
                {brand.footerQuote}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/75 px-4 py-2 font-tech text-[10.5px] uppercase tracking-[0.14em] text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to Top
            </button>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/75 px-4 py-2 font-tech text-[10.5px] uppercase tracking-[0.14em] text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </button>

            {personal.githubUrl && (
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/75 px-4 py-2 font-tech text-[10.5px] uppercase tracking-[0.14em] text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}

            {personal.linkedinUrl && (
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D]/75 px-4 py-2 font-tech text-[10.5px] uppercase tracking-[0.14em] text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <p className="mt-8 text-center font-tech text-[10.5px] uppercase tracking-[0.2em] text-[#B8AFBD]/75">
          © {brand.copyrightYear} {personal.fullName}
        </p>
      </div>
    </footer>
  )
}
