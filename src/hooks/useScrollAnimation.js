import { useReducedMotion } from 'framer-motion'

/**
 * Shared Framer Motion variants for scroll-triggered fade-in-up animations.
 * Tuned for snappy opacity + y motion; respects prefers-reduced-motion.
 */
export function useScrollAnimation() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const fadeIn = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.07,
        delayChildren: prefersReducedMotion ? 0 : 0.04,
      },
    },
  }

  /** Slightly tighter stagger for dense grids (skills, contact links). */
  const staggerFast = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.05,
        delayChildren: prefersReducedMotion ? 0 : 0.02,
      },
    },
  }

  const viewport = { once: true, amount: 0.2, margin: '0px 0px -48px 0px' }

  /** Looser trigger for tall cards so they animate as they enter. */
  const viewportLoose = { once: true, amount: 0.15, margin: '0px 0px -32px 0px' }

  return {
    fadeUp,
    fadeIn,
    staggerContainer,
    staggerFast,
    viewport,
    viewportLoose,
    prefersReducedMotion,
  }
}
