import { CheckCircle2, Zap, Route } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const JOURNEY = [
  {
    period: '2022 — Present',
    title: 'Lead Product Coordinator at EDFAPAY',
    accent: 'accent',
    Icon: CheckCircle2,
    points: [
      <>
        Engineered a scrum-based workflow resulting in{' '}
        <strong className="text-text-primary">40-50% efficiency boost</strong> across distributed
        teams.
      </>,
      <>
        Managed the lifecycle of <strong className="text-text-primary">600+ Jira tickets</strong>{' '}
        from discovery to production deployment.
      </>,
    ],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Data visualization and project management dashboards representing product coordination',
  },
  {
    period: '2020 — 2022',
    title: 'Full-Stack Solution Architect',
    accent: 'rose-gold',
    Icon: Zap,
    reverse: true,
    points: [
      <>
        Delivered <strong className="text-text-primary">50+ specialized projects</strong> using
        React, Node.js, and cloud infrastructures.
      </>,
      <>Reduced server-side latency by 30% through optimized microservices architecture.</>,
    ],
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Developer workstation with keyboard and illuminated code on screen',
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
          subtitle="Proven track record at high-scale financial entities like EDFAPAY."
          align="center"
        />
      </motion.div>

      <div className="relative space-y-20 md:space-y-24">
        <div
          className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-accent/40 via-rose-gold/30 to-transparent md:block"
          aria-hidden
        />

        {JOURNEY.map((item) => (
          <motion.article
            key={item.title}
            className={`flex flex-col items-center gap-8 md:gap-12 ${
              item.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
            }`}
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={viewportLoose}
          >
            <motion.div
              variants={fadeUp}
              className={`glass-card relative z-10 w-full rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-2 md:w-1/2 md:p-10 ${
                item.reverse ? 'md:-ml-10' : 'md:-mr-10'
              }`}
            >
              <p
                className={`section-label mb-4 ${
                  item.accent === 'rose-gold' ? 'text-rose-gold' : ''
                }`}
              >
                {item.period}
              </p>
              <h3 className="font-display mb-6 text-2xl font-semibold text-text-primary md:text-[1.75rem]">
                {item.title}
              </h3>
              <ul className="space-y-4 text-text-muted">
                {item.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <item.Icon
                      className={`mt-0.5 size-5 shrink-0 ${
                        item.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                      }`}
                      aria-hidden
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="glass-card h-56 w-full overflow-hidden rounded-3xl md:h-[380px] md:w-1/2"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                className="h-full w-full object-cover opacity-50 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                loading="lazy"
                width={1000}
                height={700}
              />
            </motion.div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
