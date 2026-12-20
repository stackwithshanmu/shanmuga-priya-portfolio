import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects, projectFilters } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'
import ProjectMockup from './ui/ProjectMockup'
import { getLenis } from '../lib/scroll'

const EASE = [0.22, 1, 0.36, 1]
const MOCKUP_BG = { background: 'radial-gradient(110% 90% at 85% 0%, color-mix(in srgb, var(--color-gold) 32%, transparent), transparent 60%), var(--color-plum)' }

// A link of '#' is treated as "coming soon": shown, but not clickable.
function ProjectLink({ href, children, primary }) {
  if (!href) return null
  const placeholder = href === '#'
  const style = primary
    ? 'bg-gold text-plum hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/30'
    : 'border border-line text-ink hover:border-gold hover:text-accent'
  return (
    <a
      href={href}
      target={placeholder ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-disabled={placeholder || undefined}
      title={placeholder ? 'Link coming soon' : undefined}
      onClick={(e) => { e.stopPropagation(); if (placeholder) e.preventDefault() }}
      className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all ${style}`}
    >
      {children}
    </a>
  )
}

function Media({ project }) {
  return project.image ? (
    <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
  ) : (
    <ProjectMockup variant={project.mockup} />
  )
}

function OngoingBadge() {
  return (
    <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-3 py-1 font-mono text-xs text-accent">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute h-full w-full animate-ping rounded-full bg-gold opacity-70 motion-reduce:animate-none" />
        <span className="relative h-2 w-2 rounded-full bg-gold" />
      </span>
      Ongoing project
    </p>
  )
}

/* ---------- Card ---------- */
function ProjectCard({ project, index, onOpen }) {
  const fromLeft = index % 2 === 0
  const shownTech = project.tech.slice(0, 5)
  const more = project.tech.length - shownTech.length

  return (
    <motion.li
      layout
      // slides in from alternating sides as it scrolls into view
      initial={{ opacity: 0, x: fromLeft ? -90 : 90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.9, ease: EASE }}
      className="list-none"
    >
      <TiltCard max={4}>
        <article
          role="button"
          tabIndex={0}
          aria-haspopup="dialog"
          aria-label={`${project.title}: open details`}
          onClick={() => onOpen(project)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(project) } }}
          className="spotlight group grid cursor-pointer overflow-hidden rounded-[28px] border border-line bg-bg transition-colors duration-500 hover:border-gold/50 lg:grid-cols-[1.05fr_1fr]"
        >
          <div className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px] ${fromLeft ? '' : 'lg:order-2'}`} style={MOCKUP_BG}>
            <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]">
              <Media project={project} />
            </div>
            <div className="absolute bottom-4 left-4 flex gap-2">
              {project.categories.map((c) => (
                <span key={c} className="rounded-full border border-pearl/20 bg-plum/80 px-3 py-1 font-mono text-xs text-pearl backdrop-blur-md">{c}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-9" style={{ transform: 'translateZ(30px)' }}>
            {project.ongoing && <OngoingBadge />}
            <h3 className="text-3xl font-medium text-ink sm:text-[2.1rem]">{project.title}</h3>
            {project.subtitle && <p className="mt-2 font-display text-lg italic text-muted">{project.subtitle}</p>}
            <p className="mt-4 text-muted">{project.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
              {shownTech.map((t) => (
                <li key={t} className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink">{t}</li>
              ))}
              {more > 0 && <li className="rounded-md px-2 py-1 font-mono text-xs text-muted">+{more} more</li>}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
              <span className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-plum transition-transform group-hover:-translate-y-0.5">
                View details <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <ProjectLink href={project.github}><FaGithub size={16} /> GitHub</ProjectLink>
              {project.ongoing && !project.github && (
                <span className="font-mono text-xs text-muted">code coming soon</span>
              )}
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.li>
  )
}

/* ---------- Details modal ---------- */
function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const lenis = getLenis()
    const prev = document.activeElement
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // keep Tab focus inside the dialog
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll('a[href], button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lenis?.start()
      prev?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-plum-deep/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-lenis-prevent
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] border border-line bg-bg shadow-2xl sm:rounded-[28px]"
      >
        <div className="relative aspect-[16/9] overflow-hidden" style={MOCKUP_BG}>
          <Media project={project} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-plum/80 text-pearl backdrop-blur-md transition-colors hover:bg-gold hover:text-plum"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-9">
          {project.ongoing && <OngoingBadge />}
          <div className="flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <span key={c} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{c}</span>
            ))}
          </div>
          <h3 id="project-modal-title" className="mt-4 text-3xl font-medium text-ink sm:text-4xl">{project.title}</h3>
          {project.subtitle && <p className="mt-2 font-display text-lg italic text-muted">{project.subtitle}</p>}
          <p className="mt-5 text-lg text-muted">{project.description}</p>

          <h4 className="mt-8 font-mono text-sm text-accent">{'// highlights'}</h4>
          <ul className="mt-3 space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-ink">
                <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-8 font-mono text-sm text-accent">{'// tech stack'}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink">{t}</li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ProjectLink href={project.github}><FaGithub size={16} /> GitHub</ProjectLink>
            <ProjectLink href={project.live} primary><ExternalLink size={16} /> Live Demo</ProjectLink>
            {project.ongoing && !project.github && !project.live && (
              <p className="font-mono text-sm text-muted">Currently in development: code coming soon</p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------- Section ---------- */
export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const shown = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" className="section bg-surface" aria-labelledby="projects-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="projects-title"
            label="featured work"
            title="Projects I’ve built"
            intro="Full-stack apps and AI tools that solve real problems, from exam papers to invoices. Click a project for the full story."
          />

          <LayoutGroup id="filters">
            <div role="group" aria-label="Filter projects" className="mb-14 flex gap-1 rounded-full border border-line bg-bg p-1 md:mb-18">
              {projectFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`relative h-11 rounded-full px-5 text-sm font-semibold transition-colors ${filter === f ? 'text-plum' : 'text-muted hover:text-ink'}`}
                >
                  {filter === f && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout className="grid gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => <ProjectCard key={p.title} project={p} index={i} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-10 text-center font-mono text-sm text-muted">
          more projects on the way <span className="text-accent">→</span>
        </p>
      </div>

      <AnimatePresence>
        {open && <ProjectModal key="modal" project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}
