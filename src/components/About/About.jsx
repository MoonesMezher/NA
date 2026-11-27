import { Sparkles, Briefcase, Code, BrainCircuit, GraduationCap, Globe2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const PILLARS = [
  {
    icon: Briefcase,
    title: 'Product Management',
    accent: 'accent',
    description: 'Product roadmaps, stakeholder alignment, user stories, and Agile sprint delivery.',
    tags: ['Product Roadmaps', 'User Stories & AC', 'Agile / Scrum', 'PRD & SRS'],
  },
  {
    icon: BrainCircuit,
    title: 'AI & Data',
    accent: 'rose-gold',
    description: 'Autonomous AI agents, RAG pipelines, LLM integration, and BI dashboards.',
    tags: ['AI Agents', 'LangChain & n8n', 'RAG Pipelines', 'Power BI & SQL'],
  },
  {
    icon: Code,
    title: 'Software & Technology',
    accent: 'accent',
    description: 'Full-stack application development, RESTful APIs, and hardware integration.',
    tags: ['React & Node.js', 'REST APIs', 'Supabase & SQL', 'Expo & Mobile'],
  },
]

export default function About() {
  const { fadeUp, staggerFast, viewport } = useScrollAnimation()

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="about-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="about-heading"
          icon={Sparkles}
          label="About Me"
          title="Bridging Product, Data & Technology"
          subtitle="Understanding why a product is needed, defining what it should achieve, and leading how it gets shipped."
        />
      </motion.div>

      {/* Concise 50-70 word Narrative */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10 mb-8 border border-accent/20"
      >
        <div className="mesh-orb -right-10 -top-10 size-48 bg-accent/15" aria-hidden />

        <p className="font-display text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-text-primary max-w-4xl">
          I’m a technical Product Manager who knows how software actually gets built. I turn messy, ambiguous goals into clear roadmaps, get stakeholders and engineers pulling in the same direction, and ship products that stick—backed by 50+ MENA fintech deliveries and hands-on experience in full-stack development and data.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-text-muted border-t border-white/5 pt-4">
          <span className="inline-flex items-center gap-1.5 text-accent">
            <GraduationCap className="size-4" /> Dual BSc: IT Engineering (Data Science) · Economics (Accounting)
          </span>
          <span className="text-white/20">•</span>
          <span className="inline-flex items-center gap-1.5 text-rose-gold">
            <Globe2 className="size-4" /> Fluent English & Native Arabic (MENA & Global Teams)
          </span>
        </div>
      </motion.div>

      {/* Three Visual Pillars */}
      <motion.div
        className="grid grid-cols-1 gap-5 md:grid-cols-3"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {PILLARS.map((pillar) => (
          <motion.article
            key={pillar.title}
            variants={fadeUp}
            className={`glass-card group flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(255,119,169,0.12)] border-t-2 ${
              pillar.accent === 'rose-gold' ? 'border-t-rose-gold/40' : 'border-t-accent/40'
            }`}
          >
            <div>
              <div
                className={`mb-4 inline-flex size-11 items-center justify-center rounded-2xl ${
                  pillar.accent === 'rose-gold' ? 'bg-rose-gold/15 text-rose-gold' : 'bg-accent/15 text-accent'
                }`}
              >
                <pillar.icon className="size-5" aria-hidden />
              </div>

              <h3 className="font-display mb-2 text-xl font-bold text-text-primary">
                {pillar.title}
              </h3>

              <p className="text-sm leading-relaxed text-text-muted mb-5">
                {pillar.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-bg-secondary/70 border border-white/5 px-2.5 py-1 text-xs font-medium text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
