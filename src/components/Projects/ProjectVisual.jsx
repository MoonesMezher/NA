const PROJECT_LOGOS = {
  'bizbasis-restaurant': {
    src: '/assets/projects/restaurant-client-logo.png',
    alt: 'Basis - Restaurant Management & Tablet Ordering System logo',
  },
  'waizer-ai': {
    src: '/assets/projects/waizer-logo.png',
    alt: 'Waizer AI-Powered Amazon Review Analyzer logo',
  },
  'liftly-fitness': {
    src: '/assets/projects/liftly-logo.png',
    alt: 'Liftly Sports & Fitness Platform logo',
  },
}

export default function ProjectVisual({ project }) {
  const logo = PROJECT_LOGOS[project.id]

  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-bg-secondary/90 via-bg-primary/95 to-accent/10 px-6">
      {logo ? (
        <div className="flex items-center justify-center rounded-xl bg-white/95 px-4 py-2 shadow-md transition-transform duration-300 group-hover:scale-105">
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-10 w-auto max-w-[160px] object-contain"
            loading="lazy"
          />
        </div>
      ) : (
        <span className="font-display text-sm font-semibold text-text-muted">
          {project.title}
        </span>
      )}
    </div>
  )
}
