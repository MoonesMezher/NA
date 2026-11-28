import { Award, Calendar, BadgeCheck, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionHeading from '../SectionHeading'

const CERTIFICATES = [
  {
    id: 'syriangeeks-nodejs',
    title: 'Back-End Development Bootcamp (Node.js)',
    issuer: 'Syrian Geeks',
    logo: '/assets/companies/syriangeeks-logo.png',
    certificateType: 'Certificate of Graduation',
    period: 'Aug 25 – Dec 3, 2024 · 80 Hours',
    issued: 'Issued Dec 31, 2024',
    credentialId: 'SYGK-24-076',
    fileUrl: '/certificates/Syrian_Geeks_NodeJS_Certificate.pdf',
    fileName: 'Syrian_Geeks_NodeJS_Certificate.pdf',
    accent: 'accent',
    description:
      'Completed the 80-hour Back-End Development Bootcamp and submitted a graduation project demonstrating proficiency in building scalable, efficient, and secure server-side systems using Node.js, databases, and API design.',
    tags: ['Node.js', 'API Design', 'Databases', 'Server-Side Systems'],
  },
  {
    id: 'ousos-flutter',
    title: 'Mobile App Development Using Flutter',
    issuer: 'OUSOS — Training & Human Resource Development',
    logo: '/assets/companies/ousos-logo.png',
    certificateType: 'Certificate of Skills Endorsement',
    period: 'Oct 8 – Dec 28, 2023 · 100 Hours',
    issued: 'Skill Level: Very Good (80%)',
    credentialId: 'Swd-SY-17430',
    fileUrl: '/certificates/OUSOS_Flutter_Certificate.pdf',
    fileName: 'OUSOS_Flutter_Certificate.pdf',
    accent: 'rose-gold',
    description:
      'Completed and fulfilled the requirements of the 100-hour Mobile App Development Using Flutter program with a Very Good (80%) rating, covering cross-platform mobile UI and application architecture.',
    tags: ['Flutter', 'Dart', 'Cross-Platform Mobile', '100 Hours'],
  },
]

export default function Certificates() {
  const { fadeUp, staggerFast, viewport } = useScrollAnimation()

  return (
    <section
      id="certificates"
      className="mx-auto max-w-7xl px-[var(--spacing-container)] py-[var(--spacing-section)]"
      aria-labelledby="certificates-heading"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <SectionHeading
          id="certificates-heading"
          icon={Award}
          label="Credentials"
          title="Certificates & Training"
          subtitle="Verified technical bootcamps and specialized engineering programs."
          align="left"
        />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {CERTIFICATES.map((cert) => (
          <motion.article
            key={cert.id}
            variants={fadeUp}
            className={`glass-card group flex flex-col justify-between rounded-[2rem] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 border-t-2 ${cert.accent === 'rose-gold'
              ? 'border-t-rose-gold/50 hover:border-rose-gold/60'
              : 'border-t-accent/50 hover:border-accent/60'
              }`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-4">
                <div className="space-y-1">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider ${cert.accent === 'rose-gold' ? 'text-rose-gold' : 'text-accent'
                      }`}
                  >
                    <BadgeCheck className="size-3.5" aria-hidden />
                    {cert.certificateType}
                  </span>
                  <h3 className="font-display text-xl font-bold text-text-primary">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-text-secondary">
                    {cert.issuer}
                  </p>
                </div>

                {cert.logo && (
                  <div className="flex shrink-0 items-center justify-center rounded-xl bg-white/95 p-1.5 shadow-sm w-12 h-12 overflow-hidden">
                    <img
                      src={cert.logo}
                      alt={`${cert.issuer} logo`}
                      className="max-h-9 max-w-9 w-auto h-auto object-contain rounded-md"
                      loading="lazy"
                      width={36}
                      height={36}
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted mb-3">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="size-3 text-accent" aria-hidden />
                  {cert.period}
                </span>
                <span className="text-white/20">•</span>
                <span className="font-medium text-text-secondary">{cert.issued}</span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-text-muted mb-4">
                {cert.description}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-white/5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2 py-0.5 text-[0.7rem] font-medium text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="text-[0.7rem] font-mono text-text-muted">
                  ID: {cert.credentialId}
                </span>
              </div>

              <div className="pt-1">
                <a
                  href={cert.fileUrl}
                  download={cert.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${cert.accent === 'rose-gold'
                    ? 'border-rose-gold/35 bg-rose-gold/10 text-rose-gold hover:bg-rose-gold hover:text-bg-primary'
                    : 'border-accent/35 bg-accent/10 text-accent hover:bg-accent hover:text-bg-primary'
                    }`}
                >
                  <Download className="size-3.5" aria-hidden />
                  <span>Download Certificate</span>
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <motion.article
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="glass-card mt-5 rounded-2xl px-6 py-4 sm:px-7 sm:py-5"
      >
        <h3 className="font-display text-base sm:text-lg font-bold text-text-primary">
          Competitive Programming – ICPC
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-text-muted">
          Participated in the 2024 Syrian University Programming Competition as part of the Syrian Virtual University team.
        </p>
        <p className="mt-2 text-xs italic text-text-secondary">
          Algorithmic thinking · Analytical problem-solving · Team collaboration
        </p>
      </motion.article>
    </section>
  )
}
