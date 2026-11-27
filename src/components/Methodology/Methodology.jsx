import {
  Compass,
  FileSearch,
  Workflow,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const STAGES = [
  {
    step: '01',
    title: 'Understand',
    icon: Compass,
    accent: 'accent',
    sentence: 'Define core business objectives, identify stakeholders, and clarify the problem context.',
    tag: 'Problem & Scope',
  },
  {
    step: '02',
    title: 'Analyze',
    icon: FileSearch,
    accent: 'rose-gold',
    sentence: 'Elicit requirements, structure user stories with acceptance criteria.',
    tag: 'BRD / SRS & User Stories',
  },
  {
    step: '03',
    title: 'Design',
    icon: Workflow,
    accent: 'accent',
    sentence: 'Map target workflows, specify API contracts, and establish end-to-end data models.',
    tag: 'Process Flows & APIs',
  },
  {
    step: '04',
    title: 'Implement & Validate',
    icon: CheckCircle2,
    accent: 'rose-gold',
    sentence: 'Coordinate sprint execution, verify delivered features, and assess production readiness.',
    tag: 'Agile Delivery & QA',
  },
  {
    step: '05',
    title: 'Measure & Improve',
    icon: TrendingUp,
    accent: 'accent',
    sentence: 'Track operational KPIs, analyze delivery data, and continuously refine business processes.',
    tag: 'KPIs & Continuous Value',
  },
]

export default function Methodology() {
  const { fadeUp, staggerFast, viewport } = useScrollAnimation()

  return (
    <section
      id="methodology"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="methodology-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="methodology-heading"
          icon={Workflow}
          label="Methodology"
          title="How I Approach Business Problems"
          subtitle="A disciplined five-stage framework translating ambiguous challenges into delivered solutions."
          align="left"
        />
      </motion.div>

      {/* 5-Stage Visual Workflow Pipeline */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {STAGES.map((stage) => (
          <motion.div
            key={stage.step}
            variants={fadeUp}
            className={`glass-card group relative flex flex-col justify-between rounded-2xl p-5 border-t-2 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 ${stage.accent === 'rose-gold' ? 'border-t-rose-gold/40' : 'border-t-accent/40'
              }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-xs font-bold tracking-wider text-accent">
                  STAGE {stage.step}
                </span>
                <stage.icon
                  className={`size-4 ${stage.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                    }`}
                />
              </div>

              <h3 className="font-display text-lg font-bold text-text-primary mb-2">
                {stage.title}
              </h3>

              <p className="text-xs leading-relaxed text-text-muted mb-4">
                {stage.sentence}
              </p>
            </div>

            <div className="pt-3 border-t border-white/5">
              <span className="inline-block rounded-md bg-white/5 px-2 py-0.5 text-[0.68rem] font-semibold text-text-secondary">
                {stage.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
