import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/**
 * Shared section marker — icon badge + label for scroll landmarks.
 */
export default function SectionHeading({
  id,
  label,
  title,
  subtitle,
  icon: Icon,
  align = 'left',
  className = '',
}) {
  const { prefersReducedMotion, viewport } = useScrollAnimation()
  const alignClass =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left'

  return (
    <header className={`mb-14 flex flex-col md:mb-20 ${alignClass} ${className}`}>
      {(Icon || label) && (
        <div
          className={`mb-4 flex flex-wrap items-center gap-3 md:mb-5 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          }`}
        >
          {Icon ? (
            <motion.span
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 shadow-[0_0_20px_rgba(255,119,169,0.2)] backdrop-blur-md md:size-11"
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }
              }
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }
              }
              viewport={viewport}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden
            >
              <Icon className="size-4 text-accent md:size-[1.125rem]" strokeWidth={1.75} />
            </motion.span>
          ) : null}
          {label ? <p className="section-label mb-0">{label}</p> : null}
        </div>
      )}
      <h2 id={id} className="section-heading">
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`section-subtitle mt-5 max-w-2xl md:mt-6 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}
