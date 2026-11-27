import { Layers, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { GITHUB_URL } from '../../utils/links'
import SectionHeading from '../SectionHeading'

const FEATURED_PROJECTS = [
  {
    id: 'bizbasis-restaurant',
    logo: '/assets/projects/restaurant-client-logo.png',
    logoDarkBg: false,
    title: 'Restaurant Management & Tablet Ordering System',
    role: 'Full-Stack Developer | Freelance Project',
    badge: 'Developed for a real restaurant',
    highlights: 'Expo · React Native · Supabase · JavaScript',
    overview:
      'Designed and developed a complete restaurant management and tablet-based ordering system to digitize restaurant operations, streamline communication between staff and departments, and improve order management.',
    keyFeatures: [
      { label: 'Tablet-Based Ordering', detail: 'Arabic RTL interface for waiters to create and manage customer orders.' },
      { label: 'Section Management', detail: 'Dedicated operational sections, including Hall 1, Hall 2, Bar, Shisha Area, Kitchen, and Warehouse.' },
      { label: 'Order Management', detail: 'Real-time order creation, updates, tracking, and management with support for multiple restaurant sections.' },
      { label: 'Role-Based Access', detail: 'Separate permissions and workflows for administrators, waiters, and accountants.' },
      { label: 'Accounting & Receipts', detail: 'Cashier/accountant workflows for closing orders and printing receipts.' },
      { label: 'Reporting & Analytics', detail: 'Reports by restaurant, section, waiter, cashier, and date, with daily, monthly, weekly, and custom-period reporting.' },
      { label: 'Excel Export', detail: 'Export operational and financial reports.' },
      { label: 'Offline Support', detail: 'Designed offline ordering workflows with synchronization when connectivity is restored.' },
      { label: 'Thermal Printing', detail: 'Integrated network-based thermal printing for restaurant receipts.' },
    ],
    businessValue:
      'Replaced fragmented manual restaurant workflows with a centralized digital system, improving order tracking, operational visibility, staff coordination, and reporting.',
    technologies: ['Expo', 'React Native', 'JavaScript', 'Supabase', 'SQL', 'TCP/IP Thermal Printing'],
  },
  {
    id: 'waizer-ai',
    logo: '/assets/projects/waizer-logo.png',
    logoDarkBg: true,
    title: 'Waizer – AI-Powered Amazon Review Analyzer',
    role: 'AI Application Developer | Independent Project',
    badge: 'AI-powered application',
    highlights: 'React · Expo · JavaScript · LLMs · NLP',
    overview:
      'Developed an AI-powered Amazon product review analysis tool that processes customer reviews and transforms unstructured feedback into concise, actionable product insights. The application allows users to upload review files and uses Large Language Models (LLMs) to identify recurring customer opinions, strengths, and weaknesses.',
    keyFeatures: [
      { label: 'Review Processing', detail: 'Upload and process product review files.' },
      { label: 'AI-Powered Analysis', detail: 'Analyze customer feedback using multiple Large Language Models.' },
      { label: 'Sentiment & Insight Extraction', detail: 'Identify positive and negative customer experiences.' },
      { label: 'Structured Output', detail: 'Generate three key advantages, three disadvantages, and three overall conclusions for each product.' },
      { label: 'Multi-Model Experimentation', detail: 'Tested Kimi, GPT, Gemma, Llama, and Qwen models.' },
      { label: 'Model Fine-Tuning', detail: 'Experimented with fine-tuning to improve analysis quality and output consistency.' },
      { label: 'Structured JSON Output', detail: 'Convert analysis results into structured JSON for further processing and integration.' },
    ],
    businessValue:
      'Automated the process of extracting meaningful insights from large volumes of customer reviews, helping users understand product strengths, weaknesses, and customer sentiment without manually reading every review.',
    technologies: ['React', 'Expo', 'JavaScript', 'CSS', 'LLMs', 'GPT', 'Kimi', 'Gemma', 'Llama', 'Qwen', 'JSON'],
  },
]

const OTHER_PROJECTS = [
  {
    id: 'liftly-fitness',
    title: 'Liftly — Sports & Fitness Platform',
    eyebrow: 'E-Commerce Marketplace',
    role: 'Full-Stack Developer',
    description:
      'Full-stack e-commerce platform for sports nutrition and fitness gear, integrated with a custom workout regimen builder and an administrative operations dashboard.',
    technologies: ['React.js', 'Node.js & Express', 'MongoDB', 'REST APIs', 'JWT Auth'],
  },
  {
    id: 'job-board-platform',
    title: 'TalentMatch — Marketplace Job Board',
    eyebrow: 'Full-Stack Platform',
    role: 'Full-Stack Developer & Requirements Engineer',
    description:
      'Recruitment marketplace engineered from formal Software Requirements Specifications (SRS) through REST API design, Swagger documentation, and full frontend integration.',
    technologies: ['React.js', 'Node.js & Express', 'MongoDB', 'Swagger / OpenAPI', 'SRS Specs'],
  },
  {
    id: 'cheetah-marketplace',
    title: 'Cheetah — Car Marketplace Platform',
    eyebrow: 'Full-Stack Marketplace',
    role: 'Full-Stack Developer',
    description:
      'Car marketplace platform allowing users to browse, search, filter, and communicate about cars for sale. Supports Arabic and English with an orange and black theme, authentication, and user profiles.',
    technologies: ['React.js', 'Supabase', 'Arabic & English', 'Auth & Profiles'],
  },
  {
    id: 'bloom-couples',
    title: 'Bloom — Private Digital Sanctuary for Two',
    eyebrow: 'Full-Stack App',
    role: 'Full-Stack Developer',
    description:
      'A private digital sanctuary for two — a full-stack couples app with a shared calendar, memory scrapbook, love notes, tasks, and focus sessions.',
    technologies: ['Full-Stack', 'Shared Calendar', 'Tasks & Notes', 'Focus Sessions'],
  },
  {
    id: 'nachos-movies',
    title: 'Nachos — Movie Recommendation Platform',
    eyebrow: 'Web Platform',
    role: 'Developer',
    description:
      'A movie recommendation platform built to help users discover and explore films.',
    technologies: ['Movie Recommendations', 'Web Application'],
  },
  {
    id: 'sales-commission-app',
    title: 'SalesCommissionApp',
    eyebrow: 'Android App',
    role: 'Android Developer',
    description:
      'A simple sales commission Android application developed using Java.',
    technologies: ['Java', 'Android'],
  },
]

export default function Projects() {
  const { fadeUp, viewport, viewportLoose } = useScrollAnimation()

  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="projects-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="projects-heading"
          icon={Layers}
          label="Featured Work"
          title="Selected Projects"
          subtitle="Real-world product delivery and hands-on software engineering."
          align="left"
        />
      </motion.div>

      {/* Featured 2 Projects: Detailed Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {FEATURED_PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportLoose}
            className="glass-card group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 p-5 sm:p-7 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_40px_rgba(255,119,169,0.12)]"
          >
            <div className="space-y-5">
              {/* Title, Metadata & Compact Logo */}
              <div className="space-y-2 border-b border-white/10 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                    <span>0{index + 1}</span>
                    <span>•</span>
                    <span>{project.role}</span>
                  </div>
                  <span className="rounded-full bg-rose-gold/15 border border-rose-gold/30 px-2.5 py-0.5 text-[0.68rem] font-semibold text-rose-gold">
                    {project.badge}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-text-primary">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-text-secondary">
                      {project.highlights}
                    </p>
                  </div>

                  {project.logo && (
                    <div
                      className={`flex shrink-0 items-center justify-center rounded-xl p-1.5 shadow-sm overflow-hidden ${project.logoDarkBg
                        ? 'bg-bg-secondary/90 border border-white/15 px-2.5 h-10'
                        : 'bg-white/95 w-11 h-11'
                        }`}
                    >
                      <img
                        src={project.logo}
                        alt={`${project.title} logo`}
                        className={project.logoDarkBg ? 'h-5 w-auto object-contain' : 'h-8 w-8 object-contain rounded-md'}
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Overview */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-accent mb-1.5">
                  Overview
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-text-muted">
                  {project.overview}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-gold mb-2">
                  Key Features
                </h4>
                <ul className="space-y-1.5 text-xs text-text-muted">
                  {project.keyFeatures.map((feat) => (
                    <li key={feat.label} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden />
                      <span className="leading-relaxed">
                        <strong className="text-text-primary font-semibold">{feat.label}:</strong>{' '}
                        {feat.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Business Value */}
              <div className="rounded-2xl border border-accent/20 bg-accent/5 p-3.5">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent mb-1">
                  <Sparkles className="size-3.5" aria-hidden />
                  Business Value
                </h4>
                <p className="text-xs leading-relaxed text-text-secondary">
                  {project.businessValue}
                </p>
              </div>
            </div>

            {/* Bottom Row: Technology Stack */}
            <div className="pt-4 mt-5 border-t border-white/5 space-y-2">
              <span className="block text-[0.7rem] font-bold uppercase tracking-wider text-text-muted">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-bg-secondary/80 border border-white/5 px-2 py-0.5 text-[0.7rem] font-medium text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Other Projects Section */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-12 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-[200px]">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
              Other Projects
            </h3>
            <div className="h-px flex-1 bg-white/10" aria-hidden />
          </div>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-semibold text-accent hover:bg-accent hover:text-bg-primary transition-all duration-300"
          >
            <span>Available on GitHub</span>
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OTHER_PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              variants={fadeUp}
              className="glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-5 sm:p-6 transition-all duration-300 hover:border-accent/30 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-semibold text-accent">{project.eyebrow}</span>
                  {project.period && <span className="text-text-muted">{project.period}</span>}
                </div>
                <h4 className="font-display text-lg font-bold text-text-primary mb-1">
                  {project.title}
                </h4>
                <p className="text-xs font-medium text-rose-gold mb-2.5">
                  {project.role}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-text-muted mb-4">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-2 py-0.5 text-[0.7rem] font-medium text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
