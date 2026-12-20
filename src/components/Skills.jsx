import { motion } from 'framer-motion'
import { skillGroups, softSkills, currentlyLearning } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import Reveal, { staggerParent, fadeUpChild } from './ui/Reveal'
import { getIcon } from './ui/icons'

function SkillCard({ group, index }) {
  return (
    <motion.article
      // flips in around its top edge, one card after another
      initial={{ opacity: 0, rotateX: -75, y: 30 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000, transformOrigin: 'top center' }}
      className={`spotlight group/card relative rounded-3xl border border-line bg-surface p-6 transition-colors duration-500 hover:border-gold/40 sm:p-7 ${group.wide ? 'md:col-span-2' : ''} ${group.full ? 'md:col-span-2 lg:col-span-3' : ''}`}
    >
      <header className="mb-6 flex items-center justify-between gap-3">
        <h3 className="text-2xl font-medium text-ink">{group.title}</h3>
        <span className="font-mono text-xs text-muted">{String(group.skills.length).padStart(2, '0')}</span>
      </header>
      <motion.ul
        className={`grid grid-cols-2 gap-2.5 ${group.wide ? 'sm:grid-cols-3' : group.full ? 'sm:grid-cols-4' : 'sm:grid-cols-2'}`}
        variants={staggerParent(0.06, 0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {group.skills.map((s) => {
          const Icon = getIcon(s.icon)
          return (
            <motion.li
              key={s.name}
              variants={fadeUpChild}
              tabIndex={0}
              className="group relative flex items-center gap-3 rounded-xl border border-line bg-bg/60 px-3 py-2.5 transition-colors hover:border-gold/60 focus-visible:border-gold/60"
            >
              {/* gold glow (fades in on hover) */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl opacity-0 shadow-[0_0_22px_color-mix(in_srgb,var(--color-gold)_35%,transparent)] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-raised text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-accent">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="relative text-sm font-medium leading-tight text-ink">{s.name}</span>
              {/* small progress bar that fills on hover (to `level`% if set) */}
              <span aria-hidden="true" className="absolute inset-x-3 bottom-1.5 h-[2px] overflow-hidden rounded-full bg-line opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="skill-bar block h-full rounded-full bg-gold" style={{ '--lvl': s.level ? s.level / 100 : 1 }} />
              </span>
            </motion.li>
          )
        })}
      </motion.ul>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-x">
        <SectionHeading id="skills-title"
          label="skills & tools"
          title="The stack I build with"
          intro="From Python back-ends to React front-ends and AI pipelines: the tools I use to take an idea all the way to a working product."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => <SkillCard key={g.title} group={g} index={i} />)}
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* Soft skills as simple pills */}
          <Reveal>
            <h3 className="mb-4 font-mono text-sm text-accent">{'// soft skills'}</h3>
            <motion.ul className="flex flex-wrap gap-2.5" variants={staggerParent(0.06)} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {softSkills.map((s) => (
                <motion.li key={s} variants={fadeUpChild} className="rounded-full border border-line px-4 py-2 text-sm text-ink">
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>

          {/* Currently learning */}
          <Reveal delay={0.1}>
            <h3 className="mb-4 font-mono text-sm text-accent">{'// currently learning'}</h3>
            <motion.ul className="flex flex-wrap gap-2.5" variants={staggerParent(0.06)} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {currentlyLearning.map((s) => {
                const Icon = getIcon(s.icon)
                return (
                  <motion.li key={s.name} variants={fadeUpChild} className="inline-flex items-center gap-2 rounded-full border border-dashed border-gold/60 px-4 py-2 text-sm text-ink">
                    <Icon size={15} className="text-accent" aria-hidden="true" />
                    {s.name}
                    <span className="relative ml-1 flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-gold opacity-70 motion-reduce:animate-none" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-gold" />
                    </span>
                  </motion.li>
                )
              })}
            </motion.ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
