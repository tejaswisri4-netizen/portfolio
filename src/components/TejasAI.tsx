import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Send, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar } from './AmbientEffects'

interface ChatMsg {
  id: string
  role: 'assistant' | 'user'
  text: string
}

/** Local keyword-based response engine backed strictly by centralized PORTFOLIO_DATA */
function resolveAssistantReply(rawInput: string): string {
  const q = rawInput.toLowerCase().trim()
  const { personal, projects, experience, research, skills } = PORTFOLIO_DATA

  if (/who|about|introduce|tejaswisri|herself/.test(q)) {
    return `${personal.fullName} is an ${personal.degree} student at ${personal.institution} (expected graduation ${personal.expectedGraduation}, current CGPA ${personal.cgpa}/${personal.cgpaScale}). She explores Agentic AI, NLP, Computer Vision, Optimization, and Business Intelligence.`
  }
  if (/project|built|work|blinkit|medicine|yolo|road/.test(q)) {
    const names = projects.map((p) => `${p.number}. ${p.title} (${p.status})`).join('; ')
    return `She has completed ${projects.length} featured projects: ${names}. Use the Projects section or Ctrl+K to open any full case study.`
  }
  if (/cgpa|gpa|grade|score|mark/.test(q)) {
    return `Her current CGPA is ${personal.cgpa} / ${personal.cgpaScale}, calculated ${personal.academicProgress.toLowerCase()}.`
  }
  if (/study|college|university|institution|amrita|degree|msc/.test(q)) {
    return `She is pursuing an ${personal.degree} at ${personal.institution}.`
  }
  if (/graduat|finish|2028|when|class of/.test(q)) {
    return `Her expected graduation year is ${personal.expectedGraduation}.`
  }
  if (/intern|pyoda|experience|company|chatbot/.test(q)) {
    return `She completed a ${experience.duration.toLowerCase()} internship (${experience.period}) at ${experience.company} as an ${experience.role}, where she developed an Agentic AI-based chatbot.`
  }
  if (/research|paper|optimization|sentiment|nlp|financial/.test(q)) {
    const list = research.map((r) => `${r.title} (${r.area})`).join(' and ')
    return `She is currently working on ${research.length} research areas: ${list}. Both are marked Research in Progress.`
  }
  if (/tech|tool|skill|stack|language|python|sql|power bi|mysql|flask/.test(q)) {
    const top = skills.slice(0, 12).map((s) => s.name).join(', ')
    return `Her technical ecosystem spans ${skills.length} listed tools and domains, including ${top}, and more. Visit the Skills mood board to filter by category and inspect related projects.`
  }
  if (/open to work|available|hire|opportunit|role|collaborat/.test(q)) {
    return `Yes — she is ${personal.availability}! She is open to opportunities and research collaborations in ${personal.opportunityInterests.slice(0, 5).join(', ')}, and more.`
  }
  if (/contact|email|reach|connect|linkedin|github/.test(q)) {
    return `You can reach her directly at ${personal.email} or use the Contact section to copy her email or compose a mailto draft.`
  }
  if (/hello|hi|hey/.test(q)) {
    return `Hello! I'm TEJAS.AI, a local portfolio navigation assistant. Ask about Tejaswisri's projects, CGPA, Pyoda internship, ongoing research, skills, or contact details.`
  }

  return `I'm a frontend navigation assistant searching TEJAS.OS's verified portfolio data. Try asking about her projects, CGPA, Amrita degree, 2028 graduation, Pyoda internship, research areas, technologies, availability, or email (${personal.email}).`
}

const WELCOME: ChatMsg = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm TEJAS.AI — an interactive portfolio navigation assistant. Ask me anything about Tejaswisri's academics, projects, Pyoda internship, research, or how to connect.",
}

export function TejasAI() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMsg[]>([WELCOME])
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing, open, minimized])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
    ])
    setInput('')
    setTyping(true)

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: resolveAssistantReply(trimmed),
        },
      ])
      setTyping(false)
    }, 480)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const clearChat = () => {
    setTyping(false)
    setMessages([WELCOME])
  }

  return (
    <>
      {/* Floating Iridescent Glass Star Launcher */}
      <motion.button
        type="button"
        onClick={() => {
          setOpen(true)
          setMinimized(false)
        }}
        aria-label="Open TEJAS.AI portfolio assistant"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.96 }}
        className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8A5B5]/45 bg-gradient-to-br from-[#351421] via-[#511D31] to-[#19131D] shadow-[0_14px_40px_-10px_rgba(184,50,85,0.65)] transition ${
          open && !minimized ? 'pointer-events-none opacity-0 scale-90' : 'opacity-100'
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(232,214,190,0.35),transparent_65%)]"
        />
        <GlassStar
          size={28}
          fill="#E8D6BE"
          className="animate-twinkle relative z-10"
        />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="TEJAS.AI Portfolio Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel-strong fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-[26px] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95)] sm:bottom-5 sm:right-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#352C39]/90 bg-[#140F18]/90 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8A5B5]/40 bg-[#351421]/80">
                  <GlassStar size={16} fill="#E8D6BE" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold tracking-wide text-[#F8F5F7]">
                    TEJAS.AI
                  </p>
                  <p className="font-tech text-[9px] uppercase tracking-[0.14em] text-[#D8A5B5]">
                    Navigation Assistant · Local Data
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="rounded-full p-1.5 text-[#B8AFBD] transition hover:bg-[#351421]/60 hover:text-[#F8F5F7]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMinimized((m) => !m)}
                  aria-label={minimized ? 'Expand assistant' : 'Minimize assistant'}
                  title={minimized ? 'Expand' : 'Minimize'}
                  className="rounded-full p-1.5 text-[#B8AFBD] transition hover:bg-[#351421]/60 hover:text-[#F8F5F7]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  title="Close"
                  className="rounded-full p-1.5 text-[#B8AFBD] transition hover:bg-[#B83255]/80 hover:text-[#F8F5F7]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {!minimized && (
              <>
                {/* Messages */}
                <div
                  ref={scrollRef}
                  className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4"
                  style={{ height: '270px' }}
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'rounded-br-sm border border-[#D8A5B5]/40 bg-gradient-to-br from-[#B83255] to-[#6E2039] text-[#F8F5F7]'
                            : 'rounded-bl-sm border border-[#352C39] bg-[#0C0B10]/70 text-[#F8F5F7]/92'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {typing && (
                    <div className="flex justify-start">
                      <div className="flex items-center gap-1.5 rounded-2xl border border-[#352C39] bg-[#0C0B10]/70 px-3.5 py-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D8A5B5] animate-pulse-soft" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E8D6BE] animate-pulse-soft [animation-delay:0.2s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B7A9CC] animate-pulse-soft [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested quick questions */}
                <div className="flex gap-1.5 overflow-x-auto border-t border-[#352C39]/75 px-3 py-2">
                  {PORTFOLIO_DATA.assistantSuggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="shrink-0 rounded-full border border-[#352C39] bg-[#19131D] px-2.5 py-1 text-[11px] text-[#D9D9E3] transition hover:border-[#D8A5B5]/50 hover:text-[#F8F5F7]"
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={onSubmit}
                  className="flex items-center gap-2 border-t border-[#352C39]/85 bg-[#120D16]/85 p-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about projects, CGPA, research..."
                    aria-label="Ask TEJAS.AI a question"
                    className="flex-1 rounded-full border border-[#352C39] bg-[#0C0B10]/75 px-3.5 py-2 text-[12.5px] text-[#F8F5F7] placeholder:text-[#B8AFBD]/50 focus:border-[#D8A5B5]/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B83255] text-[#F8F5F7] transition hover:brightness-110 disabled:opacity-45"
                    disabled={!input.trim() || typing}
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>

                <p className="border-t border-[#352C39]/50 bg-[#0C0B10]/85 px-4 py-1.5 text-center font-tech text-[8.5px] text-[#B8AFBD]/80">
                  Interactive portfolio navigation assistant · Not a live generative AI
                </p>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
