import { Terminal, Quote, Compass, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const ABOUT_IMG =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'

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
          label="About"
          title="Product Coordination & Delivery"
          subtitle="Consumer marketplaces, Agile leadership, and full-stack execution across MENA."
        />
      </motion.div>

      <motion.div
        className="grid auto-rows-auto grid-cols-1 gap-6 md:grid-cols-12 md:auto-rows-[minmax(280px,auto)]"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.article
          variants={fadeUp}
          className="glass-card group relative overflow-hidden rounded-3xl md:col-span-8"
        >
          <img
            src={ABOUT_IMG}
            alt="Collaborative team reviewing product delivery and marketplace workflows"
            className="h-full min-h-[260px] w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            width={1200}
            height={700}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg-primary via-bg-primary/70 to-transparent p-8 md:p-10">
            <p className="font-display text-xl font-semibold text-accent md:text-2xl">
              Translating business requirements into actionable product flows
            </p>
          </div>
        </motion.article>

        <motion.article
          variants={fadeUp}
          className="glass-card flex flex-col justify-center rounded-3xl p-8 md:col-span-4 md:p-10"
        >
          <Terminal className="mb-4 size-10 text-accent" aria-hidden />
          <h3 className="font-display mb-4 text-2xl font-semibold text-text-primary">
            Focus
          </h3>
          <p className="leading-relaxed text-text-muted">
            Aligning engineering and design teams, driving measurable efficiency in fast-paced
            digital marketplace ecosystems, with deep familiarity across Saudi Arabia, UAE, and
            Egypt. Native Arabic speaker with professional English fluency.
          </p>
        </motion.article>

        <motion.blockquote
          variants={fadeUp}
          className="glass-card relative col-span-full overflow-hidden rounded-3xl px-8 py-12 text-center md:px-16 md:py-16"
        >
          <Compass
            className="pointer-events-none absolute -right-4 top-4 size-40 text-accent opacity-[0.07] md:size-52"
            aria-hidden
          />
          <Quote className="mx-auto mb-6 size-12 text-rose-gold" aria-hidden />
          <p className="mx-auto max-w-4xl font-display text-[clamp(1.35rem,3.5vw,2.75rem)] italic leading-snug text-text-primary">
            &ldquo;Efficiency is not just about moving fast; it&apos;s about moving the{' '}
            <span className="text-accent underline decoration-accent/30 underline-offset-4">
              right way
            </span>
            , every single sprint.&rdquo;
          </p>
        </motion.blockquote>
      </motion.div>
    </section>
  )
}
