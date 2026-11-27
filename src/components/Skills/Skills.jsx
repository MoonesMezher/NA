import {
  FileText,
  BarChart3,
  Users,
  Code2,
  Database,
  Cpu,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const SKILL_CATEGORIES = [
  {
    id: 'product',
    title: 'Product & Project Management',
    icon: Users,
    accent: 'accent',
    skills: [
      'Agile Methodology',
      'Scrum Framework',
      'Jira (Sprint & Backlog)',
      'Roadmap Planning',
      'QA & Testing Alignment',
      'Release Readiness',
    ],
  },
  {
    id: 'strategy',
    title: 'Product Strategy & Discovery',
    icon: FileText,
    accent: 'rose-gold',
    skills: [
      'Product Requirements (PRD)',
      'User Stories & AC',
      'Stakeholder Alignment',
      'Process Mapping',
      'SRS & Specifications',
    ],
  },
  {
    id: 'data',
    title: 'Data Analytics',
    icon: BarChart3,
    accent: 'accent',
    skills: [
      'Power BI',
      'SQL (PostgreSQL)',
      'Python (Pandas, NumPy)',

    ],
  },
  {
    id: 'software',
    title: 'Software Engineering',
    icon: Code2,
    accent: 'rose-gold',
    skills: [
      'JavaScript (ES6+)',
      'React.js',
      'Node.js & Express',
      'Expo / React Native',
      'Flutter & Dart',
      'REST APIs Architecture',
    ],
  },
  {
    id: 'tools',
    title: 'Databases & Tools',
    icon: Database,
    accent: 'accent',
    skills: [
      'Supabase',
      'MongoDB',
      'Git & GitHub',
      'Postman',
      'Swagger / OpenAPI',
      'Figma',
    ],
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
      <span id="expertise" className="sr-only" aria-hidden />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="skills-heading"
          icon={Cpu}
          label="Skills & Tools"
          title="Core Capabilities & Ecosystem"
          subtitle="Selected technologies, platforms, and methodologies applied across digital products and client engagements."
          align="left"
        />
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-center gap-5"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {SKILL_CATEGORIES.map((cat) => (
          <motion.article
            key={cat.id}
            variants={fadeUp}
            className={`glass-card group flex w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-accent/40 hover:-translate-y-0.5 border-t-2 ${cat.accent === 'rose-gold' ? 'border-t-rose-gold/40' : 'border-t-accent/40'
              }`}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${cat.accent === 'rose-gold' ? 'bg-rose-gold/15 text-rose-gold' : 'bg-accent/15 text-accent'
                    }`}
                >
                  <cat.icon className="size-5" aria-hidden />
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-text-primary">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-bg-secondary/70 border border-white/5 px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors duration-200 group-hover:border-accent/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
