import { Download, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { CV_URL, CV_FILENAME, PROFILE_IMG } from '../../utils/links'

const PROFESSIONAL_TAGS = [
  'Product Management',
  'Agile & Scrum Delivery',
  'AI & Full-Stack Execution',
]

export default function Hero() {
  const { fadeUp, staggerContainer, prefersReducedMotion } = useScrollAnimation()

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-[var(--spacing-container)] pb-16 pt-28 md:pt-36"
      aria-labelledby="hero-heading"
    >
      <div className="mesh-orb -left-20 top-28 size-72 bg-bg-secondary/70 md:size-96" aria-hidden />
      <div className="mesh-orb right-0 top-36 size-64 bg-accent/20 md:size-80" aria-hidden />

      <motion.div
        className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Left Column: Text & Actions */}
        <div className="relative z-10 space-y-7 lg:col-span-7">
          {/* Identity Tag & Professional Tags */}
          <motion.div variants={fadeUp} className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 backdrop-blur-md">
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Nagham Al Amatori
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {PROFESSIONAL_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-bg-secondary/70 px-3.5 py-1 text-xs font-medium text-text-secondary transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Primary Headline */}
          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display text-[clamp(2rem,5.5vw,4.25rem)] font-bold leading-[1.14] tracking-tight text-text-primary"
          >
            Product Management,{' '}
            <span className="text-accent text-glow whitespace-nowrap">Agile Delivery</span> & AI Solutions.
          </motion.h1>

          {/* Supporting Description */}
          <motion.div variants={fadeUp} className="max-w-xl">
            <p className="text-[clamp(1.05rem,2vw,1.25rem)] font-normal leading-relaxed text-text-muted">
              I lead cross-functional teams from product strategy to shipped software. Combining MENA fintech project deliveries with hands-on full-stack and AI execution.
            </p>
          </motion.div>

          {/* 3 Call to Action Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={CV_URL}
              download={CV_FILENAME}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Download CV
              <Download className="size-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-4 font-semibold text-text-secondary transition-all duration-300 hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
            >
              Let's Connect
              <Send className="size-4" aria-hidden />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Refined Portrait */}
        <motion.div
          variants={fadeUp}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div
            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-accent/30 via-bg-secondary/50 to-rose-gold/25 opacity-70 blur-3xl"
            aria-hidden
          />
          <svg
            className="pointer-events-none absolute -inset-5 z-0 text-accent/35 md:-inset-7"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden
          >
            <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 10" />
            <path
              d="M280 120c-20-40-70-50-100-20-10 10-18 28-18 42 0 35 30 55 55 70 28 16 48 35 48 62 0 40-35 65-75 65s-80-30-80-70"
              stroke="currentColor"
              strokeWidth="1.25"
              opacity="0.6"
            />
          </svg>

          <div
            className={`relative aspect-square overflow-hidden border-2 border-accent/35 bg-bg-primary/90 shadow-2xl shadow-accent/20 backdrop-blur-sm ${prefersReducedMotion ? '' : 'animate-[pulse_9s_ease-in-out_infinite]'
              }`}
            style={{ borderRadius: '42% 58% 70% 30% / 45% 48% 62% 65%' }}
          >
            <img
              src={PROFILE_IMG}
              alt="Nagham Al Amatori — Product Management, Agile Delivery & AI Solutions"
              className="h-full w-full object-cover object-top brightness-95 contrast-105 transition-transform duration-700 hover:scale-105"
              width={640}
              height={640}
              fetchPriority="high"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 38%, transparent 45%, rgba(19, 8, 28, 0.72) 100%), linear-gradient(to top, rgba(19, 8, 28, 0.75) 0%, transparent 40%)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
