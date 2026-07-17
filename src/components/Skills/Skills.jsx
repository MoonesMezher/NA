import { Users, Code2, Compass, ArrowRight, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const SKILL_CARDS = [
  {
    title: 'Agile & Leadership',
    Icon: Users,
    accent: 'accent',
    items: [
      { label: 'Scrum/Kanban', level: 'Expert' },
      { label: 'Jira & Confluence', level: 'Expert' },
      { label: 'Team Velocity Ops', level: 'Advanced' },
    ],
    type: 'levels',
  },
  {
    title: 'Stack & Systems',
    Icon: Code2,
    accent: 'rose-gold',
    tags: ['React', 'Next.js', 'Node.js', 'TypeScript', 'GraphQL', 'AWS', 'Docker', 'Git'],
    type: 'tags',
  },
  {
    title: 'Product Discovery',
    Icon: Compass,
    accent: 'accent',
    list: ['User Persona Mapping', 'Stakeholder Alignment', 'MVP Scoping'],
    type: 'list',
  },
]

export default function Skills() {
  const { fadeUp, staggerFast, viewport } = useScrollAnimation()

  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="skills-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="skills-heading"
          icon={Cpu}
          label="Skills"
          title="Technical Mastery"
          subtitle="Leadership systems, modern stack fluency, and product discovery."
          align="center"
        />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-3"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {SKILL_CARDS.map((card) => (
          <motion.article
            key={card.title}
            variants={fadeUp}
            className={`glass-card space-y-8 rounded-[2rem] border-t-2 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(255,119,169,0.12)] md:p-10 ${
              card.accent === 'rose-gold' ? 'border-t-rose-gold/30' : 'border-t-accent/25'
            }`}
          >
            <div
              className={`flex size-16 items-center justify-center rounded-2xl ${
                card.accent === 'rose-gold' ? 'bg-rose-gold/15' : 'bg-accent/15'
              }`}
            >
              <card.Icon
                className={`size-8 ${
                  card.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                }`}
                aria-hidden
              />
            </div>

            <div>
              <h3 className="font-display mb-6 text-2xl font-semibold">{card.title}</h3>

              {card.type === 'levels' && (
                <ul className="space-y-4">
                  {card.items.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-3">
                      <span className="text-text-muted">{item.label}</span>
                      <span className="rounded bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                        {item.level}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {card.type === 'tags' && (
                <div className="grid grid-cols-2 gap-3">
                  {card.tags.map((tag) => (
                    <div
                      key={tag}
                      className="rounded-xl bg-bg-secondary/60 px-3 py-3 text-center text-xs font-bold text-rose-gold"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              )}

              {card.type === 'list' && (
                <ul className="space-y-4">
                  {card.list.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-text-muted">
                      <ArrowRight className="size-4 shrink-0 text-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
