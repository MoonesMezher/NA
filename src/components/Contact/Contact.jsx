import { useState } from 'react'
import {
  Mail,
  Download,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { sendMailto } from '../../utils/emailService'
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  CODEFORCES_URL,
  CV_URL,
  CV_FILENAME,
} from '../../utils/links'
import SectionHeading from '../SectionHeading'
import { LinkedInIcon, GitHubIcon, CodeforcesIcon } from '../SocialIcons'

const CONTACT_LINKS = [
  {
    href: `mailto:${CONTACT_EMAIL}`,
    label: CONTACT_EMAIL,
    sublabel: 'Direct Email',
    Icon: Mail,
    iconClass: 'text-accent',
    external: false,
  },
  {
    href: LINKEDIN_URL,
    label: 'linkedin.com/in/nagham-alamatori',
    sublabel: 'Professional Network',
    Icon: LinkedInIcon,
    iconClass: 'text-rose-gold',
    external: true,
  },
  {
    href: GITHUB_URL,
    label: 'github.com/NaghamAlamatori',
    sublabel: 'Code Repositories',
    Icon: GitHubIcon,
    iconClass: 'text-accent',
    external: true,
  },
  {
    href: CODEFORCES_URL,
    label: 'codeforces.com/profile/Nagham_Alamatori',
    sublabel: 'Competitive Programming (205 Solved)',
    Icon: CodeforcesIcon,
    iconClass: 'text-rose-gold',
    external: true,
  },
]

export default function Contact() {
  const { fadeUp, staggerFast, viewport } = useScrollAnimation()
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
  }

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')

    window.setTimeout(() => {
      const result = sendMailto(form)
      if (!result.ok) {
        setError(result.error)
        setStatus('idle')
        return
      }
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      window.setTimeout(() => setStatus('idle'), 4500)
    }, 350)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-[var(--spacing-section)]"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-secondary/60 via-transparent to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-[var(--spacing-container)]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <SectionHeading
            id="contact-heading"
            icon={Send}
            label="Get in Touch"
            title="Let's Build Something Meaningful."
            subtitle="Whether you're looking for someone to lead product delivery, coordinate cross-functional Agile teams, develop intelligent solutions, or contribute to a digital product, I'd love to connect."
            align="left"
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Contact Methods Column */}
          <motion.div
            className="space-y-6 lg:col-span-5"
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                Direct Channels & Profiles
              </h3>
              <p className="text-sm leading-relaxed text-text-muted">
                I am actively considering opportunities in Product Management, Technical Project Management, Scrum / Agile Delivery, AI Automation, and Full-Stack Development.
              </p>
            </div>

            <ul className="space-y-3">
              {CONTACT_LINKS.map((link) => (
                <motion.li key={link.href} variants={fadeUp}>
                  <a
                    href={link.href}
                    className="glass-card group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:border-accent/40 hover:bg-white/5 hover:shadow-[0_0_24px_rgba(255,119,169,0.15)]"
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-bg-secondary/90 border border-white/5">
                        <link.Icon className={`size-5 ${link.iconClass}`} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.7rem] uppercase tracking-wider text-text-muted font-semibold">
                          {link.sublabel}
                        </p>
                        <p className="truncate text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
                          {link.label}
                        </p>
                      </div>
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Quick Action Buttons: Copy Email & Download CV */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-accent/30 bg-bg-secondary/80 px-4 py-3 text-xs font-semibold text-text-primary hover:border-accent hover:text-accent transition-all duration-300"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-emerald-400" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4 text-accent" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <a
                href={CV_URL}
                download={CV_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/15 px-4 py-3 text-xs font-semibold text-accent hover:bg-accent hover:text-bg-primary transition-all duration-300"
              >
                <Download className="size-4" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="glass-card rounded-[2rem] border-2 border-accent/30 p-6 sm:p-8 lg:p-10 lg:col-span-7 shadow-2xl"
          >
            <div className="mb-6 space-y-1">
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-text-muted">
                Share your requirements, project scope, or opportunity details.
              </p>
            </div>

            <form
              onSubmit={onSubmit}
              noValidate
              className="space-y-4"
              aria-describedby={error ? 'form-error' : undefined}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={onChange}
                    className="input-field"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="input-field"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Subject / Reason for Contact
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={onChange}
                  className="input-field"
                  placeholder="Project inquiry, role, or collaboration..."
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={onChange}
                  className="input-field min-h-[120px] resize-y text-sm"
                  placeholder="Describe your project, timeline, or open role..."
                />
              </div>

              {error && (
                <p id="form-error" role="alert" className="text-xs font-semibold text-rose-300">
                  {error}
                </p>
              )}

              {status === 'success' && (
                <div role="status" className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300">
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden />
                  <span>Preparing your email client with the details... You can also email naghamalamatori@gmail.com directly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 mt-2"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Connecting...
                  </>
                ) : (
                  <>
                    Send Message via Email Client
                    <Send className="size-4" aria-hidden />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
