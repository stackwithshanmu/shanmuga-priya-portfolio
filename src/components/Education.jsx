import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'

export default function Education() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="education" className="section bg-surface" aria-labelledby="education-title">
      <div className="container-x">
        <SectionHeading id="education-title" label="education" title="Learning, step by step" align="center" />

        <div ref={ref} className="relative mx-auto max-w-4xl">
          {/* centre line on md+, left line on mobile */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2" aria-hidden="true" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-4 top-0 w-px origin-top bg-coral md:left-1/2" aria-hidden="true" />

          <ol className="space-y-12">
            {education.map((e, i) => {
              const right = i % 2 === 1
              return (
                <li key={e.degree} className="relative grid md:grid-cols-2 md:gap-16">
                  {/* node */}
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: [0, 1.3, 1], opacity: 1 }}
                    viewport={{ once: true, margin: '0px 0px -40% 0px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="absolute left-4 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-coral text-navy ring-8 ring-surface md:left-1/2"
                    aria-hidden="true"
                  >
                    <GraduationCap size={17} />
                  </motion.span>

                  <motion.article
                    initial={{ opacity: 0, x: right ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-12 rounded-3xl border border-line bg-bg p-6 sm:p-8 md:ml-0 ${right ? 'md:col-start-2' : 'md:text-right'}`}
                  >
                    <p className="font-mono text-xs text-accent">{e.period}</p>
                    <h3 className="mt-3 text-2xl font-medium text-ink sm:text-3xl">{e.degree}</h3>
                    <p className="mt-2 text-muted">{e.school}</p>
                    <p className="mt-5 font-display text-3xl font-medium text-accent">{e.score}</p>
                  </motion.article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
