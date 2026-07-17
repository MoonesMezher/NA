import { useEffect, useState } from 'react'
import { Flower2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const SECRET_MESSAGE =
  "Efficiency is not just about moving fast; it's about moving the right way, every single sprint."

export default function EasterEgg() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full border border-accent/30 bg-bg-secondary/80 text-accent shadow-lg shadow-accent/20 backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(255,119,169,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:bottom-8 md:right-8"
        aria-label="Open secret rose message"
        title="A Hidden Rose"
      >
        <Flower2 className="size-6" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="easter-egg-title"
          >
            <button
              type="button"
              className="absolute inset-0 bg-bg-primary/80 backdrop-blur-sm"
              aria-label="Close dialog"
              onClick={() => setOpen(false)}
            />

            <motion.div
              className="glass-card relative z-10 w-full max-w-md rounded-3xl p-8 text-center shadow-2xl"
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 rounded-lg p-2 text-text-muted transition-colors hover:text-accent"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>

              <Flower2 className="mx-auto mb-4 size-12 text-accent" aria-hidden />
              <h2 id="easter-egg-title" className="font-display mb-4 text-2xl font-semibold">
                A Hidden Rose
              </h2>
              <p className="leading-relaxed text-text-muted">
                {SECRET_MESSAGE}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
