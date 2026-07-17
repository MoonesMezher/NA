import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/** Bloom hold + exit — snappy ~1.6s total before fade starts */
const TOTAL_MS = 1600
const EXIT_MS = 320
/** Hard unlock if exit animation never completes */
const FAILSAFE_MS = 2200

const PETALS = [
  { rotate: -48, x: -52, y: -8, delay: 0.05, scale: 1 },
  { rotate: -12, x: -18, y: -42, delay: 0.1, scale: 0.95 },
  { rotate: 18, x: 22, y: -40, delay: 0.08, scale: 1.05 },
  { rotate: 52, x: 54, y: -6, delay: 0.12, scale: 0.98 },
  { rotate: 28, x: 38, y: 28, delay: 0.15, scale: 0.92 },
  { rotate: -32, x: -36, y: 30, delay: 0.14, scale: 0.94 },
]

function RosePetal({ className, gradId }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="20" y1="0" x2="20" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9BC4" />
          <stop offset="0.45" stopColor="#FF77A9" />
          <stop offset="1" stopColor="#C4186E" />
        </linearGradient>
      </defs>
      <path
        d="M20 2C14 12 4 22 6 36c1.5 10 8 16 14 18 6-2 12.5-8 14-18 2-14-8-24-14-34Z"
        fill={`url(#${gradId})`}
        opacity="0.92"
      />
      <path
        d="M20 8C17 16 12 24 13 34c0.6 6 4 10 7 12 3-2 6.4-6 7-12 1-10-4-18-7-26Z"
        fill="#FFB8D4"
        opacity="0.35"
      />
    </svg>
  )
}

function BloomingRose() {
  return (
    <div className="relative mx-auto h-36 w-36" aria-hidden>
      <motion.div
        className="absolute inset-4 rounded-full bg-accent/25 blur-2xl"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="size-7 rounded-full bg-gradient-to-br from-[#FF9BC4] via-accent to-[#9B1B5C] shadow-[0_0_20px_rgba(255,119,169,0.55)]" />
      </motion.div>

      {PETALS.map((p, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 origin-bottom"
          style={{ marginLeft: -20, marginTop: -48 }}
          initial={{ scale: 0.15, opacity: 0, rotate: 0, x: 0, y: 8 }}
          animate={{
            scale: p.scale,
            opacity: 1,
            rotate: p.rotate,
            x: p.x,
            y: p.y,
          }}
          transition={{
            duration: 0.55,
            delay: p.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <RosePetal
            gradId={`intro-petal-${i}`}
            className="h-14 w-10 drop-shadow-[0_4px_12px_rgba(255,119,169,0.35)]"
          />
        </motion.div>
      ))}
    </div>
  )
}

function unlockScroll() {
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
}

function lockScroll() {
  document.documentElement.style.overflow = 'hidden'
  document.body.style.overflow = 'hidden'
}

export default function IntroAnimation() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const closedRef = useRef(false)

  useEffect(() => {
    // Wait until reduced-motion preference resolves (null → undecided)
    if (prefersReducedMotion === null) return undefined

    if (prefersReducedMotion) {
      unlockScroll()
      return undefined
    }

    closedRef.current = false
    setVisible(true)
    lockScroll()

    const beginExit = () => {
      if (closedRef.current) return
      closedRef.current = true
      setVisible(false)
    }

    // Bloom plays, then overlay fades out via AnimatePresence exit
    const exitTimer = window.setTimeout(beginExit, TOTAL_MS)

    // Never leave the overlay stuck forever
    const failsafe = window.setTimeout(() => {
      beginExit()
      unlockScroll()
    }, FAILSAFE_MS)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(failsafe)
      unlockScroll()
    }
  }, [prefersReducedMotion])

  return (
    <AnimatePresence
      onExitComplete={() => {
        unlockScroll()
      }}
    >
      {visible && (
        <motion.div
          key="nagham-intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1A0B2E]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          role="presentation"
          aria-hidden
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 45% at 50% 42%, rgba(255,119,169,0.18) 0%, transparent 65%), radial-gradient(ellipse 70% 50% at 50% 100%, rgba(46,2,73,0.9) 0%, transparent 55%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
            <BloomingRose />

            <motion.p
              className="font-display text-2xl tracking-wide text-text-primary text-glow sm:text-3xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Nagham Al Amatori
            </motion.p>

            <motion.p
              className="font-body text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.35 }}
            >
              Digital Rose
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
