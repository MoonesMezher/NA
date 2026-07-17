import { Download, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { CV_URL, PROFILE_IMG } from '../../utils/links'

const ROLES = [
  { label: 'Product Coordinator', className: 'border-accent/30 bg-accent/15 text-accent' },
  { label: 'Scrum Master', className: 'border-rose-gold/40 bg-rose-gold/15 text-rose-gold' },
  { label: 'Full-Stack', className: 'border-accent/20 bg-bg-secondary/80 text-text-secondary' },
]

export default function Hero() {
  const { fadeUp, staggerContainer, prefersReducedMotion } = useScrollAnimation()

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-7xl items-center px-[var(--spacing-container)] pb-16 pt-28 md:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="mesh-orb -left-20 top-32 size-72 bg-bg-secondary/60 md:size-96" aria-hidden />
      <div className="mesh-orb right-0 top-40 size-64 bg-accent/15 md:size-80" aria-hidden />

      <motion.div
        className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="relative z-10 space-y-8">
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {ROLES.map((role) => (
              <span
                key={role.label}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] ${role.className}`}
              >
                {role.label}
              </span>
            ))}
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display text-[clamp(2.25rem,5.5vw,4rem)] font-bold leading-[1.15] tracking-tight text-text-primary"
          >
            Leading teams with{' '}
            <span className="text-accent text-glow">Scrum logic</span>, designing experiences with
            an <span className="text-accent text-glow">artist&apos;s soul</span>.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-lg text-[clamp(1rem,2vw,1.125rem)] leading-relaxed text-text-muted"
          >
            Product Coordinator & Full-Stack Developer crafting precise growth and elegant logic
            across fintech and digital products.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Download Résumé
              <Download className="size-5" aria-hidden />
            </a>
            <a href="#projects" className="btn-ghost">
              Explore My Work
              <ArrowDown className="size-5" aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="relative mx-auto w-full max-w-md md:max-w-none"
        >
          <div
            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-accent/30 via-bg-secondary/40 to-rose-gold/20 opacity-60 blur-3xl"
            aria-hidden
          />
          <svg
            className="pointer-events-none absolute -inset-4 z-0 text-accent/40 md:-inset-6"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden
          >
            <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 10" />
            <path
              d="M280 120c-20-40-70-50-100-20-10 10-18 28-18 42 0 35 30 55 55 70 28 16 48 35 48 62 0 40-35 65-75 65s-80-30-80-70"
              stroke="currentColor"
              strokeWidth="1.25"
              opacity="0.7"
            />
          </svg>

          <div
            className={`relative aspect-square overflow-hidden border-2 border-accent/25 bg-white shadow-2xl shadow-accent/10 ${
              prefersReducedMotion ? '' : 'animate-[pulse_8s_ease-in-out_infinite]'
            }`}
            style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 70%' }}
          >
            <img
              src={PROFILE_IMG}
              alt="Nagham Al Amatori"
              className="h-full w-full object-cover object-top"
              width={640}
              height={640}
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 via-transparent to-accent/5" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
