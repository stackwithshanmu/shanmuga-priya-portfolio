import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Trophy, Plus, ExternalLink, Maximize2, X } from 'lucide-react'
import { certifications } from '../data/portfolio'
import { getLenis } from '../lib/scroll'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'

/** Full-size certificate view. Esc, the close button or a click outside closes it. */
function Lightbox({ cert, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus() } // only one control inside
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lenis?.start()
      opener?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center bg-plum/85 p-4 backdrop-blur-sm sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate`}
      data-lenis-prevent
    >
      <motion.figure
        className="relative"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={cert.image}
          alt={cert.imageAlt || `${cert.title} certificate`}
          className="max-h-[82dvh] w-auto max-w-[92vw] rounded-2xl object-contain shadow-2xl sm:max-w-[min(88vw,1000px)]"
        />
        <figcaption className="mt-3 text-center font-mono text-xs text-pearl/70">
          {cert.title} · {cert.date}
        </figcaption>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute -right-2 -top-2 grid h-11 w-11 place-items-center rounded-full bg-gold text-plum shadow-lg transition-transform hover:scale-110 sm:-right-4 sm:-top-4"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </motion.figure>
    </motion.div>
  )
}

export default function Certifications() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), []) // stable, so the lightbox effect runs once

  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <div className="container-x">
        <SectionHeading id="certifications-title" label="certifications & achievements" title="Milestones so far" />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => {
            const Icon = c.type === 'achievement' ? Trophy : Award
            return (
              <motion.li
                key={c.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard max={5} className="h-full">
                  <article className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-500 hover:border-gold/40">
                    {c.image && (
                      <button
                        type="button"
                        onClick={() => setOpen(c)}
                        className="relative m-3 mb-0 block aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-pearl text-left"
                        aria-label={`View ${c.title} certificate full size`}
                      >
                        <img
                          src={c.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 grid place-items-center bg-plum/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [button:focus-visible>&]:opacity-100">
                          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-plum">
                            <Maximize2 size={15} aria-hidden="true" /> View certificate
                          </span>
                        </span>
                      </button>
                    )}

                    <div className="relative flex flex-1 flex-col p-7 pt-6">
                      <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gold/10 transition-transform duration-700 group-hover:scale-[1.8]" aria-hidden="true" />
                      <div className="relative flex items-center justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold text-plum"><Icon size={20} aria-hidden="true" /></span>
                        <span className="font-mono text-xs text-muted">{c.date}</span>
                      </div>
                      <p className="relative mt-5 font-mono text-xs uppercase tracking-wider text-accent">{c.type}</p>
                      <h3 className="relative mt-2 text-2xl font-medium text-ink">{c.title}</h3>
                      <p className="relative mt-1 text-sm text-muted">{c.issuer}</p>
                      <p className="relative mt-4 text-ink">{c.detail}</p>

                      {c.breakdown && (
                        <dl className="relative mt-4 grid grid-cols-3 gap-2">
                          {c.breakdown.map((b) => (
                            <div key={b.label} className="rounded-xl border border-line bg-bg px-3 py-2">
                              <dt className="font-mono text-[10px] uppercase leading-tight tracking-wide text-muted">{b.label}</dt>
                              <dd className="mt-1 font-display text-lg text-accent">{b.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {c.link && (
                        <a href={c.link} target="_blank" rel="noopener noreferrer" className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent underline-offset-4 hover:underline">
                          Verify online <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </article>
                </TiltCard>
              </motion.li>
            )
          })}

          {/* placeholder for future certificates */}
          <motion.li
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: certifications.length * 0.1 }}
            className="grid min-h-[260px] place-items-center rounded-3xl border border-dashed border-line p-7 text-center"
          >
            <div>
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-dashed border-gold/60 text-accent"><Plus size={20} aria-hidden="true" /></span>
              <p className="mt-4 font-mono text-sm text-muted">more certificates loading…</p>
            </div>
          </motion.li>
        </ul>
      </div>

      <AnimatePresence>{open && <Lightbox cert={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
