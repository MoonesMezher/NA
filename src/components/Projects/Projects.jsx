import { useRef } from 'react'
import { ArrowUpRight, Layers } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const PROJECTS = [
  {
    id: 'waizer',
    index: '01',
    eyebrow: 'AI · Consumer Marketplace',
    title: 'Waizer – AI Review Summarization',
    description:
      'Full consumer-facing product (web app, mobile app, and browser extension) that scrapes and summarizes Amazon product reviews using AI — directly applicable to consumer marketplace and e-commerce environments. Owned end-to-end product flow: system architecture, data pipeline, AI model integration, testing, and release; functioned simultaneously as PM, developer, and QA.',
    cta: 'Discuss this work',
    href: '#contact',
    image:
      'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Product interface representing AI-powered review summarization',
    reverse: false,
  },
  {
    id: 'liftly',
    index: '02',
    eyebrow: 'E-Commerce · Marketplace',
    title: 'Liftly – Sports & Fitness Platform',
    description:
      'Consumer marketplace with e-commerce functionality (nutrition, clothing, equipment), workout planning, and a full admin dashboard mirroring catalog, seller, and operations management flows found in large-scale digital marketplaces. Delivered end-to-end: product requirements, frontend, backend, database modeling, and admin tooling.',
    cta: 'Discuss this work',
    href: '#contact',
    image:
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Sports and fitness e-commerce product experience',
    reverse: true,
  },
  {
    id: 'job-board',
    index: '03',
    eyebrow: 'Full-Stack Marketplace',
    title: 'Job Board Platform',
    description:
      'Full-stack marketplace platform with SRS documentation, API design, backend development, and frontend integration — end-to-end product delivery from requirements to deployment.',
    cta: 'Discuss this work',
    href: '#contact',
    image:
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Laptop workspace representing a full-stack job board platform',
    reverse: false,
  },
]

function TiltCard({ children, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 22 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 22 })

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

function ProjectMedia({ project }) {
  return (
    <TiltCard className="group relative overflow-hidden rounded-2xl">
      <div className="absolute inset-0 z-10 bg-gradient-to-tr from-bg-primary/40 via-transparent to-accent/10 opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
      <img
        src={project.image}
        alt={project.imageAlt}
        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        loading="lazy"
        width={1200}
        height={750}
      />
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-accent/10" />
    </TiltCard>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="group/card glass-card relative overflow-hidden rounded-[1.75rem] p-5 transition-all duration-500 hover:border-accent/30 hover:shadow-[0_0_48px_rgba(255,119,169,0.1)] md:p-6 lg:p-8">
      <div
        className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-accent/8 blur-3xl opacity-60 transition-opacity duration-500 group-hover/card:opacity-100"
        aria-hidden
      />

      <div className="relative grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
        <div
          className={`md:col-span-7 ${project.reverse ? 'md:order-2' : 'md:order-1'}`}
        >
          <ProjectMedia project={project} />
        </div>

        <div
          className={`flex flex-col justify-center space-y-5 md:col-span-5 ${
            project.reverse ? 'md:order-1' : 'md:order-2'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold tabular-nums text-accent/80">
              {project.index}
            </span>
            <span className="h-px w-8 bg-accent/30" aria-hidden />
            <p className="section-label !tracking-[0.18em]">{project.eyebrow}</p>
          </div>

          <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-[1.15] tracking-tight">
            {project.title}
          </h3>

          <p className="text-base leading-relaxed text-text-muted md:text-[1.05rem]">
            {project.description}
          </p>

          <a
            href={project.href}
            className="group/cta mt-1 inline-flex w-fit items-center gap-2 rounded-xl border border-accent/35 bg-accent/5 px-5 py-2.5 text-sm font-semibold text-accent transition-all duration-300 hover:border-accent/55 hover:bg-accent/12 hover:shadow-[0_0_24px_rgba(255,119,169,0.2)]"
          >
            {project.cta}
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </article>
  )
}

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
          label="Projects"
          title="Featured Work"
          subtitle="Selected products spanning AI review tooling, e-commerce marketplaces, and full-stack platforms."
        />
      </motion.div>

      <div className="mt-2 space-y-6 md:space-y-8">
        {PROJECTS.map((project) => (
          <motion.div
            key={project.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportLoose}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
