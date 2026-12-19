import { motion } from 'framer-motion'
import { MapPin, Mail, Sparkles } from 'lucide-react'
import { about, profile } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import Reveal, { staggerParent, fadeUpChild } from './ui/Reveal'
import CountUp from './ui/CountUp'

export default function About() {
  return (
    <section id="about" className="section bg-surface" aria-labelledby="about-title">
      <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading id="about-title" label="about me" title="A builder who loves solving real problems" />
          <div className="space-y-5 text-lg text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}><p className="max-w-[62ch]">{p}</p></Reveal>
            ))}
          </div>

          {/* Currently learning callout */}
          <Reveal delay={0.2} className="mt-9">
            <div className="flex gap-4 rounded-2xl border border-coral/30 bg-coral/[0.07] p-5">
              <Sparkles className="mt-0.5 shrink-0 text-accent" size={22} aria-hidden="true" />
              <div>
                <p className="font-mono text-xs text-accent">currently_learning()</p>
                <p className="mt-1 text-ink">{about.learning}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-accent" aria-hidden="true" />{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 underline-offset-4 hover:text-ink hover:underline">
              <Mail size={16} className="text-accent" aria-hidden="true" />{profile.email}
            </a>
          </Reveal>
        </div>

        {/* Count-up stats */}
        <motion.ul
          className="grid grid-cols-2 content-center gap-4 sm:gap-5"
          variants={staggerParent(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {about.stats.map((s, i) => (
            <motion.li
              key={s.label}
              variants={fadeUpChild}
              className={`group relative overflow-hidden rounded-3xl border border-line bg-bg p-6 sm:p-8 ${i % 2 === 1 ? 'translate-y-8' : ''}`}
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-coral/10 transition-transform duration-700 group-hover:scale-150" aria-hidden="true" />
              <p className="relative font-display text-5xl font-medium text-accent sm:text-6xl">
                <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ''} />
              </p>
              <p className="relative mt-3 font-mono text-xs uppercase tracking-wider text-muted">{s.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
