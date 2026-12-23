import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar } from './AmbientEffects'
import { MagneticButton } from './MagneticButton'

interface OpenToWorkProps {
  onDownloadCV: () => void
}

export function OpenToWork({ onDownloadCV }: OpenToWorkProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[34px] border border-[#D8A5B5]/35 bg-gradient-to-br from-[#351421] via-[#541C31] to-[#23121E] p-7 shadow-[0_30px_90px_-30px_rgba(184,50,85,0.45)] sm:p-11 lg:p-14"
        >
          {/* Moving soft light sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#D8A5B5]/24 blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#E8D6BE]/16 blur-[100px]"
          />

          {/* Floating translucent stars */}
          <GlassStar
            size={26}
            fill="#E8D6BE"
            opacity={0.75}
            className="animate-twinkle pointer-events-none absolute right-10 top-10 hidden sm:block"
          />
          <GlassStar
            size={16}
            fill="#F8F5F7"
            opacity={0.6}
            className="animate-twinkle pointer-events-none absolute bottom-12 right-28 hidden sm:block [animation-delay:1.4s]"
          />
          <GlassStar
            size={14}
            fill="#D8A5B5"
            opacity={0.7}
            className="animate-twinkle pointer-events-none absolute left-10 bottom-10 hidden lg:block [animation-delay:0.8s]"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F8F5F7]/25 bg-[#0C0B10]/30 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#9EC5B2] animate-pulse-soft" />
                <span className="font-tech text-[10.5px] uppercase tracking-[0.2em] text-[#F8F5F7]">
                  {PORTFOLIO_DATA.personal.availability} · Internships &amp; Research
                </span>
              </div>

              <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F8F5F7]">
                Ready for the Next{' '}
                <span className="font-editorial font-normal text-[#E8D6BE]">Chapter.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-[15px] leading-[1.76] text-[#F8F5F7]/85">
                I am open to opportunities where I can apply my knowledge of Data Science,
                Artificial Intelligence and software development while continuing to grow as a
                researcher and developer.
              </p>

              {/* Opportunity interests */}
              <div className="mt-6 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.personal.opportunityInterests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#F8F5F7]/20 bg-[#0C0B10]/28 px-3 py-1 font-tech text-[10.5px] text-[#F8F5F7]/92 backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="w-full justify-center bg-[#F8F5F7] px-6 py-3.5 text-[#19131D] shadow-xl hover:bg-[#E8D6BE] sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                <span>Let&apos;s Collaborate</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="w-full justify-center border border-[#F8F5F7]/30 bg-[#0C0B10]/30 px-6 py-3 text-[#F8F5F7] backdrop-blur-md hover:bg-[#0C0B10]/55 sm:w-auto"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onDownloadCV}
                className="w-full justify-center border border-[#E8D6BE]/40 bg-transparent px-6 py-3 text-[#E8D6BE] hover:bg-[#F8F5F7]/10 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
