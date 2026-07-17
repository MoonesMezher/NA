import { useState } from 'react'
import { Mail, Link2, Code2, Loader2, CheckCircle2, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { sendMailto } from '../../utils/emailService'
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../../utils/links'
import SectionHeading from '../SectionHeading'

const CONTACT_LINKS = [
  {
    href: `mailto:${CONTACT_EMAIL}`,
    label: CONTACT_EMAIL,
    Icon: Mail,
    iconClass: 'text-accent',
    hoverClass: 'group-hover:bg-accent/20',
    textHover: 'group-hover:text-accent',
    external: false,
  },
  {
    href: LINKEDIN_URL,
    label: 'linkedin.com/in/nagham-alamatori',
    Icon: Link2,
    iconClass: 'text-rose-gold',
    hoverClass: 'group-hover:bg-rose-gold/20',
    textHover: 'group-hover:text-rose-gold',
    external: true,
  },
  {
    href: GITHUB_URL,
    label: 'github.com/NaghamAlamatori',
    Icon: Code2,
    iconClass: 'text-accent',
    hoverClass: 'group-hover:bg-accent/20',
    textHover: 'group-hover:text-accent',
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
  const [status, setStatus] = useState('idle') // idle | loading | success

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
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
      window.setTimeout(() => setStatus('idle'), 4000)
    }, 400)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-[var(--spacing-section)]"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-secondary/50 to-transparent"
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
            label="Contact"
            title="Let's build the next big thing."
            subtitle="I welcome professional inquiries and collaboration opportunities."
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <motion.ul
            className="space-y-5"
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {CONTACT_LINKS.map((link) => (
              <motion.li key={link.href} variants={fadeUp}>
                <a
                  href={link.href}
                  className="group flex items-center gap-5"
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span
                    className={`glass-card flex size-12 items-center justify-center rounded-full transition-colors ${link.hoverClass}`}
                  >
                    <link.Icon className={`size-5 ${link.iconClass}`} aria-hidden />
                  </span>
                  <span className={`text-lg transition-colors ${link.textHover}`}>
                    {link.label}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="glass-card rounded-[2rem] p-6 md:p-10"
          >
            <form
              onSubmit={onSubmit}
              noValidate
              className="space-y-5"
              aria-describedby={error ? 'form-error' : undefined}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="section-label text-text-muted">
                    Full Name <span className="text-accent">*</span>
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
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="section-label text-text-muted">
                    Email <span className="text-accent">*</span>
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
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="section-label text-text-muted">
                  Subject{' '}
                  <span className="font-normal normal-case tracking-normal opacity-60">
                    (optional)
                  </span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={onChange}
                  className="input-field"
                  placeholder="Project inquiry"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="section-label text-text-muted">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={onChange}
                  className="input-field min-h-[120px] resize-y"
                  placeholder="Tell me about your project..."
                />
              </div>

              {error && (
                <p id="form-error" role="alert" className="text-sm text-red-300">
                  {error}
                </p>
              )}

              {status === 'success' && (
                <p role="status" className="flex items-center gap-2 text-sm text-accent">
                  <CheckCircle2 className="size-4" aria-hidden />
                  Opening your email client…
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="size-5 animate-spin" aria-hidden />
                    Preparing…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="size-5" aria-hidden />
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
