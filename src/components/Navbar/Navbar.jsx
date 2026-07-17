import { useEffect, useRef, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import NaghamLogo from '../NaghamLogo'
import { CV_URL } from '../../utils/links'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const NAV_OFFSET_PX = 88
/** Fallback if AnimatePresence onExitComplete does not fire */
const SCROLL_FALLBACK_MS = 350

function unlockPageScroll() {
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
}

function lockPageScroll() {
  document.documentElement.style.overflow = 'hidden'
  document.body.style.overflow = 'hidden'
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return false
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  return true
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const pendingScrollId = useRef(null)
  const fallbackTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { threshold: 0.35, rootMargin: '-20% 0px -45% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (open) lockPageScroll()
    else unlockPageScroll()
    return unlockPageScroll
  }, [open])

  useEffect(
    () => () => {
      if (fallbackTimer.current != null) window.clearTimeout(fallbackTimer.current)
    },
    [],
  )

  const finishPendingScroll = () => {
    const id = pendingScrollId.current
    if (!id) return
    pendingScrollId.current = null
    if (fallbackTimer.current != null) {
      window.clearTimeout(fallbackTimer.current)
      fallbackTimer.current = null
    }
    unlockPageScroll()
    // Double-rAF: wait for menu unmount layout to settle, then scroll
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        unlockPageScroll()
        if (scrollToSection(id)) {
          window.history.pushState(null, '', `#${id}`)
          setActive(`#${id}`)
        }
      })
    })
  }

  /**
   * Mobile: closing the Framer height menu shifts the fixed header while a
   * same-frame scrollIntoView runs — layout thrash cancels the scroll.
   * Queue the id, close the menu, then scroll after exit (or fallback timeout).
   */
  const handleMobileNavClick = (e, href) => {
    e.preventDefault()
    e.stopPropagation()
    const id = href.startsWith('#') ? href.slice(1) : href
    unlockPageScroll()
    pendingScrollId.current = id
    setOpen(false)
    if (fallbackTimer.current != null) window.clearTimeout(fallbackTimer.current)
    fallbackTimer.current = window.setTimeout(finishPendingScroll, SCROLL_FALLBACK_MS)
  }

  const linkClass = (href) =>
    `relative font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100 ${
      active === href ? 'text-accent after:scale-x-100' : 'text-text-muted'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-accent/15 bg-bg-primary/70 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent backdrop-blur-md'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-[var(--spacing-container)] py-4 md:py-5"
        aria-label="Primary"
      >
        <a href="#top" className="transition-opacity hover:opacity-90">
          <NaghamLogo size="sm" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass(link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-bg-secondary px-5 py-2.5 text-sm font-bold text-accent shadow-lg shadow-accent/10 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(255,119,169,0.35)] sm:inline-flex"
          >
            <Download className="size-4" aria-hidden />
            Download CV
          </a>

          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-text-primary md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence onExitComplete={finishPendingScroll}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative z-50 overflow-hidden border-t border-accent/10 bg-bg-primary/95 backdrop-blur-xl md:hidden"
          >
            <ul className="pointer-events-auto flex flex-col gap-1 px-[var(--spacing-container)] py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`block rounded-lg px-4 py-3 font-medium ${
                      active === link.href ? 'bg-accent/10 text-accent' : 'text-text-secondary'
                    }`}
                    onClick={(e) => handleMobileNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-sm"
                  onClick={() => {
                    unlockPageScroll()
                    setOpen(false)
                  }}
                >
                  <Download className="size-4" aria-hidden />
                  Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
