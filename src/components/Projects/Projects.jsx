import { useRef } from 'react'
import { ArrowUpRight, Layers } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const PROJECTS = [
  {
    id: 'waizer',
    index: '01',
    eyebrow: 'Fintech Solution',
    title: 'Waizer Wealth',
    description:
      'A comprehensive full-stack ecosystem designed for high-net-worth individual portfolio tracking. Implemented secure API gateways and real-time data sync.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'SaaS', 'Fintech'],
    cta: 'View Project',
    href: '#contact',
    image:
      'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Laptop displaying a wealth management financial dashboard interface',
    reverse: false,
    phone: false,
  },
  {
    id: 'liftly',
    index: '02',
    eyebrow: 'Mobile Experience',
    title: 'Liftly Fitness',
    description:
      'Designing and coordinating the launch of a lifestyle habit tracker. Focused on gamified UX patterns and social engagement metrics.',
    tags: ['React Native', 'Firebase', 'Agile', 'Mobile App', 'Fitness'],
    cta: 'Explore Case Study',
    href: '#contact',
    image:
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Mobile fitness tracking application with activity charts',
    reverse: true,
    phone: true,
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
  if (project.phone) {
    return (
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-bg-secondary/60">
        <div
          className="mesh-orb size-40 bg-accent/25 left-1/4 top-1/3"
          aria-hidden
        />
        <div
          className="mesh-orb size-32 bg-rose-gold/20 right-1/4 bottom-1/4"
          aria-hidden
        />
        <TiltCard className="relative z-10 w-[min(42%,180px)]">
          <div className="rounded-[1.75rem] border border-glass-border bg-bg-primary/80 p-2 shadow-[0_0_40px_rgba(255,119,169,0.12)]">
            <div className="mb-2 flex justify-center">
              <span className="h-1 w-10 rounded-full bg-text-muted/30" aria-hidden />
            </div>
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[9/16] w-full rounded-[1.25rem] object-cover"
              loading="lazy"
              width={400}
              height={700}
            />
          </div>
        </TiltCard>
      </div>
    )
  }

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

          <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.tags.map((tag) => (
              <li key={tag}>
                <span className="inline-block rounded-lg border border-accent/15 bg-accent/[0.07] px-3 py-1.5 text-xs font-medium tracking-wide text-text-secondary transition-colors duration-300 group-hover/card:border-accent/25">
                  {tag}
                </span>
              </li>
            ))}
          </ul>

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
          subtitle="Selected product and engineering work across fintech and lifestyle."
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
