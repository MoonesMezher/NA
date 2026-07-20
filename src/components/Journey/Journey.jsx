import {
  CheckCircle2,
  Code2,
  Route,
  Server,
  Smartphone,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const JOURNEY = [
  {
    period: 'Sep 2025 — Present',
    title: 'Product Coordinator & Scrum Master',
    org: 'EDFAPAY — International Fintech (MENA)',
    accent: 'accent',
    Icon: CheckCircle2,
    points: [
      <>
        Managed 3 Jira boards with <strong className="text-text-primary">600+</strong>,{' '}
        <strong className="text-text-primary">1,000+</strong>, and{' '}
        <strong className="text-text-primary">500+</strong> tickets; structured sprint cycles and
        backlog grooming for two cross-functional teams of 10–15.
      </>,
      <>
        Supported delivery of <strong className="text-text-primary">50+ concurrent international projects</strong>{' '}
        across Saudi Arabia, UAE, Egypt, Lebanon, Tunisia, and Nigeria.
      </>,
      <>
        Improved team delivery efficiency by approximately{' '}
        <strong className="text-text-primary">40–50%</strong> through Agile process refinement;
        translated requirements into user stories and prepared weekly executive reports.
      </>,
    ],
  },
  {
    period: 'Jul 2025 — Present',
    title: 'Full-Stack Developer (Freelance)',
    org: 'Mytrixa',
    accent: 'rose-gold',
    Icon: Code2,
    points: [
      <>
        Develop and maintain full-stack features across multiple product milestones.
      </>,
      <>
        Build with React, Node.js, and REST APIs across frontend and backend delivery.
      </>,
      <>
        Collaborate remotely with product and design stakeholders.
      </>,
    ],
  },
  {
    period: '2024',
    title: 'Backend Development Intern',
    org: 'Syrian Geeks',
    accent: 'accent',
    Icon: Server,
    points: [
      <>
        Built backend systems from scratch using Node.js and Express.js.
      </>,
      <>
        Delivered a graduation project with full-stack implementation and Swagger API documentation.
      </>,
      <>
        Completed database modeling and system architecture for the graduation project.
      </>,
    ],
  },
  {
    period: '2023',
    title: 'Full-Stack Intern',
    org: 'Almounkez Company',
    accent: 'rose-gold',
    Icon: Code2,
    points: [
      <>
        Delivered 3 full-stack projects end-to-end, including full documentation.
      </>,
      <>
        Produced SRS, system design, and API specs for each project.
      </>,
      <>
        Participated in requirement analysis and software design phases.
      </>,
    ],
  },
  {
    period: '2023',
    title: 'Flutter Development Trainee',
    org: 'OUSOS Syria',
    accent: 'accent',
    Icon: Smartphone,
    points: [
      <>
        Built multiple mobile applications as a Flutter development trainee at OUSOS Syria.
      </>,
      <>
        Delivered a final project covering a full course management system in Flutter.
      </>,
      <>
        Completed Flutter trainee projects with a course management system as the capstone deliverable.
      </>,
    ],
  },
]

export default function Journey() {
  const { fadeUp, staggerFast, viewport, viewportLoose } = useScrollAnimation()

  return (
    <section
      id="journey"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="journey-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="journey-heading"
          icon={Route}
          label="Journey"
          title="Professional Journey"
          subtitle="Product coordination, Scrum leadership, and full-stack delivery — newest first."
          align="center"
        />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewportLoose}
      >
        {JOURNEY.map((item) => (
          <motion.article
            key={`${item.title}-${item.org}`}
            variants={fadeUp}
            className={`glass-card flex h-full flex-col rounded-3xl border-t-2 p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7 ${
              item.accent === 'rose-gold' ? 'border-t-rose-gold/30' : 'border-t-accent/25'
            }`}
          >
            <p
              className={`section-label mb-3 ${
                item.accent === 'rose-gold' ? 'text-rose-gold' : ''
              }`}
            >
              {item.period}
            </p>
            <h3 className="font-display mb-1 text-xl font-semibold text-text-primary md:text-[1.35rem]">
              {item.title}
            </h3>
            <p className="mb-5 text-sm font-medium text-accent/90">{item.org}</p>
            <ul className="mt-auto space-y-3 text-text-muted">
              {item.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <item.Icon
                    className={`mt-0.5 size-4 shrink-0 md:size-5 ${
                      item.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                    }`}
                    aria-hidden
                  />
                  <span className="text-sm leading-relaxed md:text-[0.95rem]">{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
