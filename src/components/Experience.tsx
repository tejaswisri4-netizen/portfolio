import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Briefcase, CheckCircle2, FileBadge2, RotateCcw, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar, RevealBlock, SectionHeader } from './AmbientEffects'

interface DemoMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
}

const INITIAL_MESSAGES: DemoMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Welcome! Select any prompt below to preview a conceptual conversational AI exchange inspired by the Pyoda internship.',
  },
]

export function Experience() {
  const exp = PORTFOLIO_DATA.experience
  const [messages, setMessages] = useState<DemoMessage[]>(INITIAL_MESSAGES)
  const [isTyping, setIsTyping] = useState(false)

  const sendPrompt = (promptId: string) => {
    if (isTyping) return
    const prompt = exp.demoPrompts.find((p) => p.id === promptId)
    if (!prompt) return

    const userMsg: DemoMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: prompt.question,
    }
    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: prompt.answer,
        },
      ])
      setIsTyping(false)
    }, 620)
  }

  const resetChat = () => {
    setIsTyping(false)
    setMessages(INITIAL_MESSAGES)
  }

  const periodLabel = exp.year ? `${exp.period} ${exp.year}` : exp.period

  return (
    <section id="experience" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 h-80 w-80 rounded-full bg-[#B7A9CC]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          label="02 / INDUSTRY EXPERIENCE"
          title="Beyond the Classroom."
          italicWord="Classroom."
          subtitle="Translating academic foundations in artificial intelligence into practical conversational systems inside an industry environment."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Timeline & Experience Card */}
          <RevealBlock className="lg:col-span-6">
            <div className="glass-panel border-shimmer relative h-full rounded-[30px] p-6 sm:p-8">
              {/* Vertical editorial timeline marker */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#352C39]/80 pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D8A5B5]/35 bg-[#351421]/70 text-[#E8D6BE]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-tech text-[10.5px] uppercase tracking-[0.22em] text-[#D8A5B5]">
                      {periodLabel} · {exp.duration}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F8F5F7] sm:text-[26px]">
                      {exp.role}
                    </h3>
                    <p className="font-editorial text-xl text-[#E8D6BE]">{exp.company}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9EC5B2]/25 bg-[#9EC5B2]/10 px-3 py-1 font-tech text-[10px] uppercase tracking-[0.14em] text-[#D7ECE2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9EC5B2]" />
                  {exp.status}
                </span>
              </div>

              <p className="mt-6 text-[15px] leading-[1.76] text-[#D9D9E3]/90">
                {exp.description}
              </p>

              {/* Key contributions */}
              <div className="mt-6">
                <p className="font-tech text-[10.5px] uppercase tracking-[0.2em] text-[#D8A5B5]">
                  Key Contributions
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {exp.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#B8AFBD]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8A5B5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Animated conceptual architecture */}
              <div className="mt-7 rounded-2xl border border-[#352C39] bg-[#0C0B10]/55 p-4 sm:p-5">
                <p className="mb-3 font-tech text-[10px] uppercase tracking-[0.2em] text-[#E8D6BE]">
                  Conceptual Agentic Flow
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {exp.architectureFlow.map((step, idx) => (
                    <div key={step} className="flex items-center gap-2">
                      <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="rounded-xl border border-[#D8A5B5]/25 bg-[#19131D] px-3 py-1.5 font-tech text-[10.5px] text-[#F8F5F7]"
                      >
                        {step}
                      </motion.span>
                      {idx < exp.architectureFlow.length - 1 && (
                        <ArrowRight className="h-3 w-3 shrink-0 text-[#D8A5B5]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Certificate Link (only when provided) */}
              {exp.certificateUrl && (
                <div className="mt-6">
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8D6BE]/40 bg-[#351421]/60 px-5 py-2.5 text-xs font-medium text-[#F8F5F7] transition hover:bg-[#B83255]/80"
                  >
                    <FileBadge2 className="h-4 w-4 text-[#E8D6BE]" />
                    View Internship Certificate
                  </a>
                </div>
              )}
            </div>
          </RevealBlock>

          {/* Right: Illustrative Interactive Chatbot Demonstration */}
          <RevealBlock delay={0.12} className="lg:col-span-6">
            <div className="glass-panel flex h-full flex-col overflow-hidden rounded-[30px] shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)]">
              {/* Demo Header */}
              <div className="flex items-center justify-between border-b border-[#352C39]/85 bg-[#140F18]/75 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8A5B5]/35 bg-gradient-to-br from-[#351421] to-[#B83255]/60">
                    <Sparkles className="h-4 w-4 text-[#E8D6BE]" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F8F5F7]">
                      Conversational AI Flow Demo
                    </p>
                    <p className="font-tech text-[9.5px] uppercase tracking-[0.16em] text-[#D8A5B5]">
                      Illustrative · Predefined Responses
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D] px-3 py-1.5 font-tech text-[10px] uppercase tracking-[0.12em] text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Conversation Area */}
              <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5 sm:px-6" style={{ minHeight: '260px', maxHeight: '340px' }}>
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'rounded-br-sm border border-[#D8A5B5]/40 bg-gradient-to-br from-[#B83255]/85 to-[#6E2039] text-[#F8F5F7]'
                            : 'rounded-bl-sm border border-[#352C39] bg-[#0C0B10]/70 text-[#F8F5F7]/92'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <motion.div
                      key="typing"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#352C39] bg-[#0C0B10]/70 px-4 py-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D8A5B5] animate-pulse-soft" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E8D6BE] animate-pulse-soft [animation-delay:0.2s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B7A9CC] animate-pulse-soft [animation-delay:0.4s]" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Suggested Prompts */}
              <div className="border-t border-[#352C39]/85 bg-[#120D16]/75 p-4 sm:p-5">
                <p className="mb-2.5 flex items-center gap-1.5 font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                  <GlassStar size={10} fill="#D8A5B5" />
                  Try a suggested prompt
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.demoPrompts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() => sendPrompt(p.id)}
                      className="rounded-full border border-[#352C39] bg-[#19131D]/85 px-3 py-1.5 text-left text-[12px] text-[#D9D9E3] transition hover:border-[#D8A5B5]/50 hover:bg-[#351421]/55 hover:text-[#F8F5F7] disabled:opacity-50"
                    >
                      {p.question}
                    </button>
                  ))}
                </div>
                <p className="mt-3 font-tech text-[9.5px] leading-snug text-[#B8AFBD]/80">
                  * Illustrative demo of chatbot interaction only — not the original Pyoda
                  system or a live AI API.
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}
