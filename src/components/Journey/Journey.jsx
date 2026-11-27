import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Zap,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const EXPERIENCES = [
  {
    id: 'edfapay',
    featured: true,
    company: 'EdfaPay International Fintech',
    logo: '/assets/projects/edfapay-logo.png',
    position: 'Product Coordinator & Scrum Master',
    period: 'September 2025 – October 2026',
    location: 'MENA (KSA, UAE, EG, LB, TN, NG)',
    contributions: [
      'Translated business and partner requirements into product flows, user stories, acceptance criteria, and roadmaps—reducing QA rework and implementation misunderstandings.',
      'Coordinated 10–15 person cross-functional teams across frontend, backend, UI/UX, and QA; stepped in as acting PM for production-readiness sign-offs and team unblocking.',
      'Tracked delivery across 50+ concurrent projects in 6 MENA/African markets via 3 Jira boards (2,100+ tickets), delivering weekly executive progress reports to leadership.',
    ],
  },
  {
    id: 'freelance-restaurant',
    company: 'Independent Restaurant Client Project',
    badge: 'Real-World Client',
    logo: '/assets/projects/basis-logo.png',
    position: 'Full-Stack Developer (Freelance)',
    period: '2026',
    location: 'Client Engagement (Basis)',
    description:
      'Architected and built an Arabic RTL restaurant operations and table ordering application with multi-section ticket routing and LAN thermal printer services.',
    tags: ['Expo / React Native', 'Supabase', 'Node.js Printing', 'Arabic RTL'],
  },
  {
    id: 'mytrixa',
    company: 'Mytrixa',
    logo: '/assets/companies/mytrixa-logo.jpg',
    position: 'Full-Stack Developer (Freelance)',
    period: 'July 2025 – 2026',
    location: 'Remote',
    description:
      'Developed and maintained full-stack web application features and RESTful APIs using React and Node.js across product delivery milestones.',
    tags: ['React.js', 'Node.js', 'REST APIs', 'Database Modeling'],
  },
  {
    id: 'almounkez',
    company: 'Almounkez Company',
    logo: '/assets/companies/almounkez-logo.png',
    position: 'Software Requirements & Full-Stack Projects',
    period: '2025 – Present',
    location: 'Engineering Training',
    description:
      'Contributed to three full-stack software initiatives, authoring formal Software Requirements Specifications (SRS), system architecture diagrams, and API contracts.',
    tags: ['SRS Documentation', 'System Design', 'API Specifications'],
  },
  {
    id: 'syriangeeks',
    company: 'Syrian Geeks',
    logo: '/assets/companies/syriangeeks-logo.png',
    position: 'Backend Development Trainee',
    period: '2024 (3 Months)',
    location: 'Backend Cohort',
    description:
      'Built modular backend services from scratch using Node.js and Express.js with relational database modeling and Swagger API documentation.',
    tags: ['Node.js & Express', 'REST APIs', 'Swagger / OpenAPI'],
  },
]

export default function Journey() {
  const { fadeUp, viewport, viewportLoose } = useScrollAnimation()

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="experience-heading"
    >
      <span id="journey" className="sr-only" aria-hidden />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="experience-heading"
          icon={Briefcase}
          label="Selected Experience"
          title="Professional Journey"
          subtitle="Selected milestones in product management, Agile delivery, and full-stack software execution."
          align="left"
        />
      </motion.div>

      <div className="space-y-6">
        {/* 1. Featured Experience: EdfaPay */}
        {EXPERIENCES.filter((e) => e.featured).map((item) => (
          <motion.article
            key={item.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportLoose}
            className="glass-card relative overflow-hidden rounded-[2rem] border-2 border-accent/40 p-6 sm:p-8 shadow-[0_0_40px_rgba(255,119,169,0.12)]"
          >
            <div className="mesh-orb -right-10 -top-10 size-60 bg-accent/20 pointer-events-none" aria-hidden />

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/10 pb-5 mb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 border border-accent/40 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent">
                    <Sparkles className="size-3" /> Featured Milestone
                  </span>
                  <span className="text-xs font-medium text-rose-gold flex items-center gap-1">
                    <Calendar className="size-3.5" /> {item.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                  {item.position}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 text-sm text-text-secondary">
                  <span className="font-semibold text-accent">{item.company}</span>
                  <span className="text-xs text-text-muted flex items-center gap-1">
                    <MapPin className="size-3 text-accent" /> {item.location}
                  </span>
                </div>
              </div>

              {item.logo && (
                <div className="flex shrink-0 items-center justify-center rounded-2xl bg-white/95 p-2.5 shadow-md w-32 sm:w-36">
                  <img
                    src={item.logo}
                    alt={`${item.company} logo`}
                    className="max-h-8 w-auto object-contain"
                  />
                </div>
              )}
            </div>

            {/* 3 Meaningful Contributions */}
            <ul className="space-y-2.5 text-sm text-text-muted mb-5">
              {item.contributions.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            {/* Compact Additional Responsibilities Badge */}
            {item.expandedTag && (
              <div className="inline-flex items-center gap-2 rounded-xl bg-bg-secondary/80 border border-rose-gold/30 px-3.5 py-2 text-xs font-semibold text-rose-gold">
                <Zap className="size-3.5 shrink-0" />
                <span>{item.expandedTag}</span>
              </div>
            )}
          </motion.article>
        ))}

        {/* 2. Compact Grid for Other Experiences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {EXPERIENCES.filter((e) => !e.featured).map((item) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportLoose}
              className="glass-card group flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-accent/30 hover:-translate-y-0.5 border border-white/10"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-accent">
                        {item.company}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-rose-gold/20 border border-rose-gold/30 px-2 py-0.2 text-[0.65rem] font-bold text-rose-gold">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-text-primary mt-0.5">
                      {item.position}
                    </h3>
                  </div>

                  {item.logo ? (
                    <div className="flex shrink-0 items-center justify-center rounded-xl bg-white/95 p-1.5 shadow-sm w-12 h-12 overflow-hidden">
                      <img
                        src={item.logo}
                        alt={`${item.company} logo`}
                        className="max-h-9 max-w-9 w-auto h-auto object-contain rounded-md"
                        loading="lazy"
                        width={36}
                        height={36}
                      />
                    </div>
                  ) : (
                    <span className="text-xs text-text-muted shrink-0 flex items-center gap-1">
                      <Calendar className="size-3 text-accent" /> {item.period}
                    </span>
                  )}
                </div>

                {item.logo && (
                  <p className="text-xs text-text-muted mb-2 flex items-center gap-1">
                    <Calendar className="size-3 text-accent" /> {item.period} · {item.location}
                  </p>
                )}

                <p className="text-xs sm:text-sm leading-relaxed text-text-muted mb-4">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white/5 px-2 py-0.5 text-[0.7rem] font-medium text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
