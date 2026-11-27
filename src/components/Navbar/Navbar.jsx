import { useEffect, useRef, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import NaghamLogo from '../NaghamLogo'
import { CV_URL, CV_FILENAME } from '../../utils/links'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#methodology', label: 'Methodology' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

const NAV_OFFSET_PX = 88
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
    const sectionIds = ['top', ...NAV_LINKS.map((l) => l.href.slice(1))]

    let rafId = null
    const updateActiveSection = () => {
      rafId = null
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
      if (!sections.length) return

      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 40) {
        const lastId = sections[sections.length - 1].id
        setActive(lastId === 'top' ? '' : `#${lastId}`)
        return
      }

      const triggerY = window.scrollY + Math.min(360, window.innerHeight * 0.45)
      let currentId = sections[0].id
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY
        if (top <= triggerY) {
          currentId = section.id
        } else {
          break
        }
      }

      setActive(currentId === 'top' ? '' : `#${currentId}`)
    }

    const onScroll = () => {
      if (rafId == null) {
        rafId = window.requestAnimationFrame(updateActiveSection)
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId != null) window.cancelAnimationFrame(rafId)
    }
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

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const id = href.startsWith('#') ? href.slice(1) : href
    if (scrollToSection(id)) {
      window.history.pushState(null, '', `#${id}`)
      setActive(`#${id}`)
    }
  }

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
    `relative text-[0.88rem] lg:text-sm font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100 ${
      active === href ? 'text-accent after:scale-x-100 font-semibold' : 'text-text-muted'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-accent/15 bg-bg-primary/80 shadow-lg shadow-black/30 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent backdrop-blur-md'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-[var(--spacing-container)] py-3.5 md:py-4"
        aria-label="Primary"
      >
        <a href="#top" className="transition-opacity hover:opacity-90 focus-visible:outline-accent" onClick={(e) => handleNavClick(e, '#top')}>
          <NaghamLogo size="sm" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 lg:gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={linkClass(link.href)}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={CV_URL}
            download={CV_FILENAME}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-accent/30 bg-bg-secondary/90 px-4 py-2 text-xs font-bold text-accent shadow-lg shadow-accent/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent hover:text-bg-primary hover:shadow-[0_0_24px_rgba(255,119,169,0.35)] sm:inline-flex lg:text-sm"
          >
            <Download className="size-4" aria-hidden />
            Download CV
          </a>

          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-text-primary transition-colors hover:text-accent focus-visible:outline-accent md:hidden"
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
            className="pointer-events-auto relative z-50 overflow-hidden border-t border-accent/15 bg-bg-primary/95 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <ul className="pointer-events-auto flex flex-col gap-1 px-[var(--spacing-container)] py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`block rounded-xl px-4 py-3 font-medium transition-colors ${
                      active === link.href
                        ? 'bg-accent/15 font-semibold text-accent'
                        : 'text-text-secondary hover:bg-white/5 hover:text-accent'
                    }`}
                    onClick={(e) => handleMobileNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href={CV_URL}
                  download={CV_FILENAME}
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
