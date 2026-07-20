import { Users, Code2, ShoppingBag, MessageSquare, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const SKILL_CARDS = [
  {
    title: 'Product & Agile',
    Icon: Users,
    accent: 'accent',
    list: [
      'Scrum',
      'Sprint Planning',
      'Backlog Grooming',
      'Roadmap Planning',
      'Stakeholder Reporting',
      'QA Testing',
      'User Story Writing',
      'Cross-functional Team Coordination',
    ],
    type: 'list',
  },
  {
    title: 'E-Commerce & Marketplaces',
    Icon: ShoppingBag,
    accent: 'rose-gold',
    list: [
      'Consumer product flows',
      'Catalog & listing management',
      'Partner onboarding',
      'Payment & checkout flows',
      'MENA markets (KSA, UAE, EG, LB, TN, NG)',
    ],
    type: 'list',
  },
  {
    title: 'Stack & Systems',
    Icon: Code2,
    accent: 'accent',
    groups: [
      {
        label: 'Frontend',
        tags: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Flutter'],
      },
      {
        label: 'Backend',
        tags: ['Node.js', 'Express.js', 'REST API Design', 'Authentication', 'Swagger'],
      },
      {
        label: 'Data',
        tags: ['MongoDB', 'SQL', 'Database Modeling', 'System Architecture', 'Python', 'Data Scraping'],
      },
      {
        label: 'Tools',
        tags: ['Jira', 'Figma', 'Postman', 'Swagger', 'GitHub', 'Bitbucket'],
      },
    ],
    type: 'groups',
  },
  {
    title: 'Soft Skills & Languages',
    Icon: MessageSquare,
    accent: 'rose-gold',
    list: [
      'Cross-functional Leadership',
      'Stakeholder Communication',
      'Technical-to-Business Translation',
      'Remote Collaboration',
      'Attention to Detail',
      'Adaptability',
      'Arabic (Native)',
      'English (Professional)',
    ],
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
          title="Capabilities"
          subtitle="Product coordination, marketplace delivery, and full-stack systems."
          align="center"
        />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-5"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {SKILL_CARDS.map((card) => (
          <motion.article
            key={card.title}
            variants={fadeUp}
            className={`glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl border-t-2 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(255,119,169,0.1)] md:p-7 ${
              card.accent === 'rose-gold' ? 'border-t-rose-gold/35' : 'border-t-accent/30'
            }`}
          >
            <div
              className={`pointer-events-none absolute -right-10 -top-10 size-36 rounded-full opacity-50 blur-3xl transition-opacity duration-300 group-hover:opacity-80 ${
                card.accent === 'rose-gold' ? 'bg-rose-gold/10' : 'bg-accent/10'
              }`}
              aria-hidden
            />

            <div className="relative mb-5 flex items-center gap-3.5">
              <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                  card.accent === 'rose-gold' ? 'bg-rose-gold/15' : 'bg-accent/15'
                }`}
              >
                <card.Icon
                  className={`size-5 ${
                    card.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                  }`}
                  aria-hidden
                />
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-text-primary md:text-[1.35rem]">
                {card.title}
              </h3>
            </div>

            <div className="relative flex-1">
              {card.type === 'list' && (
                <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                  {card.list.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-text-muted"
                    >
                      <span
                        className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                          card.accent === 'rose-gold' ? 'bg-rose-gold/80' : 'bg-accent/80'
                        }`}
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {card.type === 'groups' && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                  {card.groups.map((group) => (
                    <div key={group.label} className="min-w-0">
                      <p
                        className={`section-label mb-2.5 ${
                          card.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                        }`}
                      >
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/5 bg-bg-secondary/50 px-2.5 py-1 text-xs font-medium leading-snug text-text-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
