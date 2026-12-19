import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Eye, GraduationCap, Briefcase, Sparkles, Award } from 'lucide-react'
import { profile, education, experience, certifications, resumeSummary } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Magnetic from './ui/Magnetic'

/* Download icon whose arrow drops on hover (see .dl-arrow in index.css) */
function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="dl-arrow"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /></g>
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  )
}

/* Drawn page, shown until the real PDF / thumbnail exists */
function DrawnPage() {
  return (
    <div className="flex h-full flex-col p-7">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-navy font-display text-base italic text-cream">{profile.initials}</div>
        <div className="space-y-1.5">
          <div className="h-3 w-32 rounded bg-navy" />
          <div className="h-2 w-20 rounded bg-coral" />
        </div>
      </div>
      {[0, 1, 2, 3].map((b) => (
        <div key={b} className="mt-7 space-y-2">
          <div className="h-2 w-16 rounded bg-navy/70" />
          <div className="h-1.5 w-full rounded bg-navy/15" />
          <div className="h-1.5 w-11/12 rounded bg-navy/15" />
          <div className="h-1.5 w-4/5 rounded bg-navy/15" />
        </div>
      ))}
      <p className="mt-auto text-center font-mono text-[11px] text-navy/50">preview appears when the PDF is added</p>
    </div>
  )
}

/* Paper-sheet preview: PDF on desktop, thumbnail image on phones */
function PaperPreview() {
  const reduce = useReducedMotion()
  const [hasPdf, setHasPdf] = useState(false)
  const [thumbOk, setThumbOk] = useState(true)

  // only embed the PDF if it really exists (otherwise the frame would show a 404 page)
  useEffect(() => {
    let alive = true
    fetch(profile.resume, { method: 'HEAD' })
      .then((r) => alive && setHasPdf(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => {})
    return () => { alive = false }
  }, [])

  return (
    <div className="relative mx-auto w-full max-w-[460px]" style={{ perspective: 1200 }}>
      {/* coral sheet behind */}
      <div className="absolute inset-0 translate-x-4 translate-y-5 rotate-3 rounded-2xl bg-coral/70" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -8 }}
        whileInView={{ opacity: 1, y: 0, rotate: -3 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduce ? undefined : { rotate: 0, y: -12, scale: 1.01 }}
        className="relative aspect-[1/1.414] overflow-hidden rounded-2xl bg-cream shadow-2xl shadow-navy-deep/40 ring-1 ring-navy/10"
      >
        {/* desktop: live PDF */}
        <div className="hidden h-full lg:block">
          {hasPdf ? (
            <iframe
              src={`${profile.resume}#toolbar=0&navpanes=0&view=FitH`}
              title={`${profile.name} résumé preview`}
              loading="lazy"
              className="h-full w-full"
            />
          ) : (
            <DrawnPage />
          )}
        </div>
        {/* phones / tablets: image thumbnail */}
        <div className="h-full lg:hidden">
          {thumbOk && profile.resumeThumb ? (
            <img
              src={profile.resumeThumb}
              alt={`First page of ${profile.name}'s résumé`}
              loading="lazy"
              onError={() => setThumbOk(false)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <DrawnPage />
          )}
        </div>
      </motion.div>
    </div>
  )
}

/* Quick facts next to the preview */
function SummaryCard() {
  const degree = education[0]
  const job = experience[0]
  const nqt = certifications.find((c) => c.title.includes('NQT'))
  const rows = [
    { Icon: GraduationCap, label: 'Degree', value: degree?.degree, extra: degree?.score },
    { Icon: Briefcase, label: 'Internship', value: job ? `${job.role}, ${job.company}` : null, extra: job?.period },
    // first percentage in the certificate detail, e.g. "74.08%"
    { Icon: Award, label: 'TCS NQT', value: nqt ? (nqt.detail.match(/[\d.]+%/) || [nqt.detail])[0] : null, extra: nqt ? `Overall score · ${nqt.date}` : null },
  ].filter((r) => r.value)

  return (
    <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
      <p className="font-mono text-xs text-accent">{'// at a glance'}</p>
      <ul className="mt-5 space-y-5">
        {rows.map(({ Icon, label, value, extra }) => (
          <li key={label} className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral/15 text-accent"><Icon size={20} aria-hidden="true" /></span>
            <div>
              <p className="font-mono text-xs text-muted">{label}</p>
              <p className="font-semibold text-ink">{value}</p>
              {extra && <p className="text-sm text-muted">{extra}</p>}
            </div>
          </li>
        ))}
        <li className="flex gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral/15 text-accent"><Sparkles size={20} aria-hidden="true" /></span>
          <div>
            <p className="font-mono text-xs text-muted">Top skills</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {resumeSummary.topSkills.map((s) => (
                <li key={s} className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink">{s}</li>
              ))}
            </ul>
          </div>
        </li>
      </ul>
    </div>
  )
}

export default function Resume() {
  return (
    <section id="resume" className="section bg-surface" aria-labelledby="resume-title">
      <div className="container-x">
        <SectionHeading
          id="resume-title"
          label="resume"
          title="Everything on one page"
          intro="Skills, projects, internship and education in a single PDF. Preview it here, open it full size or save a copy."
        />

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <PaperPreview />

          <div>
            <Reveal><SummaryCard /></Reveal>
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center gap-2 rounded-full bg-coral px-7 font-semibold text-navy shadow-lg shadow-coral/25">
                  <Eye size={18} /> View Full Resume
                </a>
              </Magnetic>
              <Magnetic>
                <a href={profile.resume} download={profile.resumeFileName} className="group inline-flex h-13 items-center gap-2 rounded-full border border-ink/30 px-7 font-semibold text-ink transition-colors hover:border-coral hover:text-accent">
                  <DownloadIcon /> Download Resume
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
