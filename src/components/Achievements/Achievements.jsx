import { Trophy, ExternalLink, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'
import { CODEFORCES_URL } from '../../utils/links'

export default function Achievements() {
  const { fadeUp, viewport } = useScrollAnimation()

  return (
    <section
      id="achievements"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="achievements-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="achievements-heading"
          icon={Trophy}
          label="Honors"
          title="Achievements & Problem Solving"
          subtitle="Algorithmic training and rigorous competitive programming foundation."
          align="left"
        />
      </motion.div>

      {/* Single Compact ICPC Card */}
      <motion.article
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="glass-card relative overflow-hidden rounded-[2rem] border-2 border-accent/40 p-6 sm:p-8 max-w-3xl shadow-[0_0_40px_rgba(255,119,169,0.1)]"
      >
        <div className="mesh-orb -right-8 -top-8 size-48 bg-accent/15 pointer-events-none" aria-hidden />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent border border-accent/30">
              <Trophy className="size-5" />
            </div>
            <div>
              <span className="text-[0.7rem] font-bold uppercase tracking-wider text-accent">
                Syrian Virtual University · 2024
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                ICPC Programming Contest Cohort
              </h3>
            </div>
          </div>

          <span className="rounded-full bg-rose-gold/15 border border-rose-gold/30 px-3 py-1 text-xs font-semibold text-rose-gold self-start sm:self-auto">
            Competitive Programming
          </span>
        </div>

        <p className="text-sm leading-relaxed text-text-muted mb-4">
          Selected among ~500 participants for an advanced coaching cohort with official ICPC coaches. Completed one month of intensive training (7–10 hours daily) mastering advanced algorithms, dynamic programming, and graph theory in C++.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/5">
          <div className="flex items-center gap-3 text-xs text-text-secondary">
            <span className="font-semibold text-text-primary">205 Codeforces Problems Solved</span>
            <span className="text-white/20">•</span>
            <span>C++ Algorithms</span>
          </div>

          <a
            href={CODEFORCES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-bg-primary transition-all duration-300"
          >
            <Code2 className="size-3.5" />
            <span>Codeforces Profile (Nagham_Alamatori)</span>
            <ExternalLink className="size-3" />
          </a>
        </div>
      </motion.article>
    </section>
  )
}
