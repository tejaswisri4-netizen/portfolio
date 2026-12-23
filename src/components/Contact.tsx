import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { PORTFOLIO_DATA } from '../data/portfolioData'
import { GlassStar, RevealBlock, SectionHeader } from './AmbientEffects'

interface ContactProps {
  onDownloadCV: () => void
  onCopyEmail: () => void
  emailCopied: boolean
}

export function Contact({ onDownloadCV, onCopyEmail, emailCopied }: ContactProps) {
  const { personal } = PORTFOLIO_DATA
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [openedNotice, setOpenedNotice] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setOpenedNotice(false)

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedSubject = subject.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setError('Please complete your name, email, subject, and message before continuing.')
      return
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    if (!emailValid) {
      setError('Please enter a valid email address so Tejaswisri can reply to you.')
      return
    }

    if (trimmedMessage.length < 10) {
      setError('Please include a brief message (at least 10 characters).')
      return
    }

    const body = `Hello Tejaswisri,\n\n${trimmedMessage}\n\n—\nFrom: ${trimmedName}\nReply-to: ${trimmedEmail}`
    const mailtoHref = `mailto:${encodeURIComponent(personal.email)}?subject=${encodeURIComponent(
      trimmedSubject,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoHref
    setOpenedNotice(true)
  }

  return (
    <section id="contact" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[15%] bottom-10 h-80 w-80 rounded-full bg-[#B83255]/18 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          label="07 / LET'S CONNECT"
          title="The Next Innovation Starts With a Conversation."
          italicWord="Conversation."
          subtitle="Reach out for research collaborations, internship opportunities, data science projects, or professional networking."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Digital Invitation Card */}
          <RevealBlock className="lg:col-span-5">
            <div className="glass-panel border-shimmer relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#E8D6BE]/12 blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#D8A5B5]">
                    Digital Invitation
                  </span>
                  <GlassStar size={14} fill="#E8D6BE" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8F5F7]">
                  {personal.fullName}
                </h3>
                <p className="mt-1 font-editorial text-xl text-[#E8D6BE]">
                  {personal.degree} · {personal.institution}
                </p>

                {/* Email block */}
                <div className="mt-7 rounded-2xl border border-[#352C39] bg-[#0C0B10]/60 p-4">
                  <p className="font-tech text-[9.5px] uppercase tracking-[0.2em] text-[#B8AFBD]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="mt-1.5 block break-all font-display text-base font-medium text-[#F8F5F7] transition hover:text-[#E8D6BE] sm:text-lg"
                  >
                    {personal.email}
                  </a>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D8A5B5]/40 bg-[#351421]/60 px-4 py-2 text-xs font-medium text-[#F8F5F7] transition hover:bg-[#B83255]/80"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#9EC5B2]" />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${personal.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#352C39] bg-[#19131D] px-4 py-2 text-xs text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>

                {/* Optional contact links (only rendered if populated) */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {personal.phone && (
                    <span className="rounded-full border border-[#352C39] bg-[#19131D]/70 px-4 py-2 font-tech text-[11px] text-[#D9D9E3]">
                      {personal.phone}
                    </span>
                  )}

                  {personal.githubUrl && (
                    <a
                      href={personal.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#352C39] bg-[#19131D]/75 px-4 py-2 text-xs text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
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
                      className="inline-flex items-center gap-2 rounded-full border border-[#352C39] bg-[#19131D]/75 px-4 py-2 text-xs text-[#D9D9E3] transition hover:border-[#D8A5B5]/45 hover:text-[#F8F5F7]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}

                  {personal.resumePath && (
                    <button
                      type="button"
                      onClick={onDownloadCV}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E8D6BE]/35 bg-[#E8D6BE]/10 px-4 py-2 text-xs text-[#E8D6BE] transition hover:bg-[#E8D6BE]/20"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download CV
                    </button>
                  )}
                </div>
              </div>

              <div className="relative z-10 mt-8 border-t border-[#352C39]/80 pt-5">
                <p className="font-tech text-[10px] leading-relaxed text-[#B8AFBD]">
                  {personal.githubUrl && personal.linkedinUrl
                    ? 'Direct links verified in centralized portfolio data.'
                    : 'GitHub, LinkedIn, phone number, and CV PDF links can be added anytime in src/data/portfolioData.ts and will appear here automatically.'}
                </p>
              </div>
            </div>
          </RevealBlock>

          {/* Right: Static Mailto Message Composer */}
          <RevealBlock delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-[30px] p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#F8F5F7]">
                  Compose a Message
                </h3>
                <span className="font-tech text-[9.5px] uppercase tracking-[0.16em] text-[#D8A5B5]">
                  Opens Your Email App
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B8AFBD]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Dr. Ananya Rao"
                    required
                    className="w-full rounded-2xl border border-[#352C39] bg-[#0C0B10]/70 px-4 py-3 text-sm text-[#F8F5F7] placeholder:text-[#B8AFBD]/45 transition focus:border-[#D8A5B5]/65 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B8AFBD]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    required
                    className="w-full rounded-2xl border border-[#352C39] bg-[#0C0B10]/70 px-4 py-3 text-sm text-[#F8F5F7] placeholder:text-[#B8AFBD]/45 transition focus:border-[#D8A5B5]/65 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B8AFBD]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Research collaboration / Internship opportunity"
                  required
                  className="w-full rounded-2xl border border-[#352C39] bg-[#0C0B10]/70 px-4 py-3 text-sm text-[#F8F5F7] placeholder:text-[#B8AFBD]/45 transition focus:border-[#D8A5B5]/65 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B8AFBD]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about your project, team, or research idea..."
                  required
                  className="w-full resize-none rounded-2xl border border-[#352C39] bg-[#0C0B10]/70 px-4 py-3 text-sm leading-relaxed text-[#F8F5F7] placeholder:text-[#B8AFBD]/45 transition focus:border-[#D8A5B5]/65 focus:outline-none"
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="alert"
                    className="mt-4 flex items-center gap-2 rounded-2xl border border-[#B83255]/50 bg-[#351421]/70 px-4 py-3 text-xs text-[#FFD9E2]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {openedNotice && !error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="status"
                    className="mt-4 rounded-2xl border border-[#E8D6BE]/35 bg-[#E8D6BE]/10 px-4 py-3 text-xs leading-relaxed text-[#F3E6D3]"
                  >
                    Your default email client was prompted with a pre-filled draft addressed to{' '}
                    <span className="font-medium text-[#F8F5F7]">{personal.email}</span>.
                    Because this portfolio is 100% static, please click Send inside your email
                    app to deliver the message (or use Copy Email if no email app opened).
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-tech text-[10px] text-[#B8AFBD]">
                  No backend tracking — generates a local{' '}
                  <code className="text-[#E8D6BE]">mailto:</code> draft only.
                </p>

                <button
                  type="submit"
                  className="btn-cherry inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#F8F5F7]"
                >
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}
