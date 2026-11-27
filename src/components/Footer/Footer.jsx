import { Mail, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import NaghamLogo from '../NaghamLogo'
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  CODEFORCES_URL,
  CV_URL,
  CV_FILENAME,
} from '../../utils/links'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { LinkedInIcon, GitHubIcon, CodeforcesIcon } from '../SocialIcons'

export default function Footer() {
  const year = new Date().getFullYear()
  const { fadeIn, viewport } = useScrollAnimation()

  return (
    <footer className="border-t border-accent/15 bg-bg-primary/90 backdrop-blur-xl">
      <motion.div
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-[var(--spacing-container)] py-12 md:flex-row"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {/* Brand & Positioning */}
        <div className="flex shrink-0 flex-col items-center md:items-start gap-2">
          <a href="#top" className="transition-opacity hover:opacity-90 focus-visible:outline-accent">
            <NaghamLogo size="sm" />
          </a>
          <p className="text-xs text-text-muted max-w-[240px] text-center md:text-left">
            Product Management | AI Solutions | Data & Technology
          </p>
        </div>

        {/* Quick Nav Anchors: Balanced 2-row grid on desktop */}
        <nav
          aria-label="Footer Navigation"
          className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2.5 text-center text-xs font-medium text-text-muted"
        >
          <a href="#about" className="hover:text-accent transition-colors whitespace-nowrap">About</a>
          <a href="#experience" className="hover:text-accent transition-colors whitespace-nowrap">Experience</a>
          <a href="#methodology" className="hover:text-accent transition-colors whitespace-nowrap">Methodology</a>
          <a href="#projects" className="hover:text-accent transition-colors whitespace-nowrap">Projects</a>
          <a href="#skills" className="hover:text-accent transition-colors whitespace-nowrap">Skills</a>
          <a href="#achievements" className="hover:text-accent transition-colors whitespace-nowrap">Achievements</a>
          <a href="#certificates" className="hover:text-accent transition-colors whitespace-nowrap">Certificates</a>
          <a href="#contact" className="hover:text-accent transition-colors whitespace-nowrap">Contact</a>
        </nav>

        {/* CV Download & Social Links */}
        <div className="flex shrink-0 items-center gap-4">
          <a
            href={CV_URL}
            download={CV_FILENAME}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/30 bg-bg-secondary px-4 py-1.5 text-xs font-semibold text-accent hover:border-accent hover:bg-accent hover:text-bg-primary transition-all duration-300"
          >
            <Download className="size-3.5 shrink-0" />
            Download CV
          </a>

          <div className="flex items-center gap-2">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent"
              aria-label="GitHub Profile"
            >
              <GitHubIcon className="size-4" />
            </a>
            <a
              href={CODEFORCES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent"
              aria-label="Codeforces Profile"
            >
              <CodeforcesIcon className="size-4" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent"
              aria-label="Email Nagham"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </motion.div>

      <div className="border-t border-white/5 py-4 text-center text-[0.75rem] text-text-muted/60">
        © {year} Nagham Al Amatori. All rights reserved. Built with precision, elegance & performance.
      </div>
    </footer>
  )
}
