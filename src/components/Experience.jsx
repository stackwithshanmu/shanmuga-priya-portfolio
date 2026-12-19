import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { staggerParent, fadeUpChild } from './ui/Reveal'

export default function Experience() {
  const ref = useRef(null)
  // the coral rail "draws" as the section scrolls past
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container-x">
        <SectionHeading id="experience-title" label="experience" title="Where I’ve put it to work" />

        <div ref={ref} className="relative pl-10 sm:pl-14">
          {/* timeline rail */}
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-line sm:left-[23px]" aria-hidden="true" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-[15px] top-0 w-px origin-top bg-coral sm:left-[23px]" aria-hidden="true" />

          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.role + job.company} className="relative">
                {/* node */}
                {/* pops when the filling line reaches it */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: [0, 1.25, 1], opacity: 1 }}
                  viewport={{ once: true, margin: '0px 0px -40% 0px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute -left-10 top-7 grid h-8 w-8 place-items-center rounded-full border border-coral bg-bg text-accent shadow-[0_0_0_6px_var(--bg)] sm:-left-14 sm:h-12 sm:w-12"
                  aria-hidden="true"
                >
                  <Briefcase size={16} />
                </motion.span>

                <motion.article
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-9"
                >
                  <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-coral/10" aria-hidden="true" />
                  <div className="relative flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-3xl font-medium text-ink">{job.role}</h3>
                      <p className="mt-2 text-lg font-semibold text-accent">{job.company}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 font-mono text-xs text-muted sm:items-end">
                      <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5"><Calendar size={13} aria-hidden="true" />{job.period}</span>
                      <span className="inline-flex items-center gap-2 px-3"><MapPin size={13} aria-hidden="true" />{job.location}</span>
                    </div>
                  </div>

                  <motion.ul
                    className="relative mt-7 space-y-3"
                    variants={staggerParent(0.1, 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                  >
                    {job.points.map((p) => (
                      <motion.li key={p} variants={fadeUpChild} className="flex gap-3 text-ink">
                        <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                        {p}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <ul className="relative mt-7 flex flex-wrap gap-2" aria-label="Skills used">
                    {job.tags.map((t) => (
                      <li key={t} className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-ink">{t}</li>
                    ))}
                  </ul>
                </motion.article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
