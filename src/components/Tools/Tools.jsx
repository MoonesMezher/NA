import {
  Wrench,
  Workflow,
  Code,
  Database,
  BarChart2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const TOOL_GROUPS = [
  {
    category: 'Product & Agile',
    Icon: Workflow,
    accent: 'accent',
    tools: ['Jira', 'Figma', 'Agile Ceremonies', 'Scrum Framework', 'Confluence'],
  },
  {
    category: 'Full-Stack Development',
    Icon: Code,
    accent: 'rose-gold',
    tools: ['React.js', 'Node.js', 'Express.js', 'Expo / React Native', 'Flutter', 'Git & GitHub'],
  },
  {
    category: 'APIs & Data Architecture',
    Icon: Database,
    accent: 'accent',
    tools: ['Postman', 'Swagger / OpenAPI', 'MongoDB', 'SQL / PostgreSQL', 'Supabase'],
  },
  {
    category: 'Analytics & Business Intelligence',
    Icon: BarChart2,
    accent: 'rose-gold',
    tools: ['Power BI', 'Python', 'Pandas', 'NumPy', 'Matplotlib'],
  },
]

export default function Tools() {
  const { fadeUp, staggerFast, viewport } = useScrollAnimation()

  return (
    <section
      id="tools"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[calc(var(--spacing-section)*0.75)]"
      aria-labelledby="tools-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="tools-heading"
          icon={Wrench}
          label="Toolchain"
          title="Professional Ecosystem & Tooling"
          subtitle="The operational and technical toolsets I employ daily to discover, architect, build, and optimize software solutions."
          align="left"
        />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {TOOL_GROUPS.map((group) => (
          <motion.div
            key={group.category}
            variants={fadeUp}
            className={`glass-card rounded-2xl p-5 border-t-2 transition-all duration-300 hover:border-accent/40 ${
              group.accent === 'rose-gold' ? 'border-t-rose-gold/40' : 'border-t-accent/40'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <group.Icon
                className={`size-4 ${
                  group.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                }`}
              />
              <h4 className="font-display text-sm font-bold text-text-primary">
                {group.category}
              </h4>
            </div>

            <ul className="space-y-2">
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="flex items-center gap-2 text-xs font-medium text-text-secondary"
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      group.accent === 'rose-gold' ? 'bg-rose-gold/80' : 'bg-accent/80'
                    }`}
                  />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
