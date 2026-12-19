import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Download, GraduationCap } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { profile, socials } from '../data/portfolio'
import Magnetic from './ui/Magnetic'
import { scrollToId } from '../lib/scroll'

const EASE = [0.22, 1, 0.36, 1]
const NAME_DELAY = 0.3
const LETTER_STAGGER = 0.045
// typing starts once the name has finished appearing
const TYPE_START = (NAME_DELAY + profile.name.length * LETTER_STAGGER + 0.3) * 1000

/* ---------- Terminal-style typing line ---------- */
function useTyping(words, { type = 70, erase = 35, hold = 1600, startAfter = 0 } = {}) {
  const reduce = useReducedMotion()
  const [started, setStarted] = useState(reduce)
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(reduce ? words[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setStarted(true), startAfter)
    return () => clearTimeout(t)
  }, [reduce, startAfter])

  useEffect(() => {
    if (!started) return
    const word = words[index % words.length]
    if (reduce) {
      // reduced motion: swap whole words, no typing
      const t = setTimeout(() => { setIndex((i) => i + 1); setText(words[(index + 1) % words.length]) }, hold + 800)
      return () => clearTimeout(t)
    }
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold)
    else if (deleting && text === '') { setDeleting(false); setIndex((i) => i + 1) }
    else t = setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? erase : type)
    return () => clearTimeout(t)
  }, [started, text, deleting, index, words, reduce, type, erase, hold])

  return text
}

/* ---------- Name, letter by letter ---------- */
function LetterName({ text }) {
  // keep a trailing initial with the word before it ("Priya S" never splits)
  const words = text.split(' ').reduce((acc, w) => {
    if (w.length <= 2 && acc.length) acc[acc.length - 1] += '\u00A0' + w
    else acc.push(w)
    return acc
  }, [])
  let n = 0
  return (
    <motion.h1
      aria-label={text}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: LETTER_STAGGER, delayChildren: NAME_DELAY } } }}
      className="text-[clamp(3rem,9vw,6.5rem)] font-medium leading-[0.95] tracking-tight text-ink"
    >
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {w.split('').map((ch) => (
            <motion.span
              key={n++}
              className="inline-block"
              variants={{
                hidden: { opacity: 0, y: '0.45em', rotate: 6 },
                show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.5, ease: EASE } },
              }}
            >
              {ch}
            </motion.span>
          ))}
          {wi < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </motion.h1>
  )
}

/* ---------- Moving gradient mesh with mouse parallax ---------- */
function HeroBackground({ mx, my }) {
  const reduce = useReducedMotion()
  const x1 = useTransform(mx, [-1, 1], [-40, 40])
  const y1 = useTransform(my, [-1, 1], [-30, 30])
  const x2 = useTransform(mx, [-1, 1], [30, -30])
  const y2 = useTransform(my, [-1, 1], [25, -25])
  const loop = (dx, dy, d) =>
    reduce ? {} : { animate: { x: [0, dx, -dx / 2, 0], y: [0, -dy, dy / 2, 0] }, transition: { duration: d, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-70" />
      <motion.div style={{ x: x1, y: y1 }} className="absolute -right-[10%] -top-[15%] h-[70vmax] w-[70vmax]">
        <motion.div {...loop(60, 40, 18)} className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle at center, rgb(255 107 91 / 0.30), rgb(255 107 91 / 0.08) 40%, transparent 65%)' }} />
      </motion.div>
      <motion.div style={{ x: x2, y: y2 }} className="absolute -bottom-[25%] -left-[15%] h-[60vmax] w-[60vmax]">
        <motion.div {...loop(-50, 50, 22)} className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle at center, var(--blob), transparent 68%)' }} />
      </motion.div>
      <motion.div style={{ x: x2, y: y1 }} className="absolute left-[30%] top-[20%] h-[35vmax] w-[35vmax]">
        <motion.div {...loop(40, -30, 15)} className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle at center, rgb(255 107 91 / 0.12), transparent 60%)' }} />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  )
}

/* ---------- Photo: rounded 4:5 studio portrait card with glass badges ---------- */
function GlassBadge({ icon, title, subtitle, className, float, mx, my, depth }) {
  const reduce = useReducedMotion()
  // badges drift further than the card (parallax)
  const px = useTransform(mx, [-1, 1], [-depth, depth])
  const py = useTransform(my, [-1, 1], [-depth, depth])
  return (
    <motion.div
      className={`absolute z-10 ${className}`}
      style={reduce ? undefined : { x: px, y: py }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.95, type: 'spring', stiffness: 260, damping: 18 }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 4, delay: float, repeat: Infinity, ease: 'easeInOut' }}
        className="flex max-w-[15.5rem] items-center gap-3 rounded-xl border border-cream/10 bg-[rgba(14,24,48,0.85)] px-3.5 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
      >
        {icon}
        <div className="min-w-0">
          <p className="text-[13px] font-semibold leading-tight text-cream">{title}</p>
          <p className="mt-0.5 text-[11px] leading-tight text-cream/70">{subtitle}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Portrait({ mx, my }) {
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  // gentle 3D tilt, at most 6deg
  const rotateY = useTransform(mx, [-1, 1], [-6, 6])
  const rotateX = useTransform(my, [-1, 1], [6, -6])
  const cx = useTransform(mx, [-1, 1], [-5, 5])
  const cy = useTransform(my, [-1, 1], [-5, 5])

  return (
    <div className="relative mx-auto w-full max-w-[360px] xl:max-w-[420px]" style={{ perspective: 1200 }}>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
      >
        <motion.div
          style={reduce ? undefined : { rotateX, rotateY, x: cx, y: cy, transformStyle: 'preserve-3d' }}
          className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-cream/[0.08] bg-[#FFB4AA] shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
        >
          {!failed ? (
            <img
              src={profile.photoCutout || profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="420"
              height="525"
              fetchPriority="high"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-[center_top]"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-navy-soft to-navy-deep">
              <span className="font-display text-8xl font-semibold italic text-cream/90">{profile.initials}</span>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* top-left: education */}
      <GlassBadge
        className="-left-2 -top-4 sm:-left-10 sm:top-[9%] lg:-left-6 xl:-left-10"
        float={0}
        depth={12}
        mx={mx}
        my={my}
        icon={
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-coral text-navy">
            <GraduationCap size={17} aria-hidden="true" />
          </span>
        }
        title={profile.heroBadge.education}
        subtitle={profile.heroBadge.college}
      />
      {/* bottom-right: availability */}
      <GlassBadge
        className="-right-2 bottom-[8%] sm:-right-10 lg:-right-3 xl:-right-10"
        float={2}
        depth={16}
        mx={mx}
        my={my}
        icon={
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-70 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          </span>
        }
        title="Open to work"
        subtitle="Software Developer & AI Engineer"
      />
    </div>
  )
}

/* ---------- Hero section ---------- */
export default function Hero() {
  const role = useTyping(profile.roles, { startAfter: TYPE_START })
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 20 })
  const smy = useSpring(my, { stiffness: 50, damping: 20 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  const fade = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  })
  const after = TYPE_START / 1000

  return (
    <section
      id="top"
      onMouseMove={onMove}
      className="relative flex min-h-svh items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:pt-24"
      aria-label="Introduction"
    >
      <HeroBackground mx={smx} my={smy} />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div className="order-2 lg:order-1">
          <motion.p {...fade(0.15)} className="mb-3 font-mono text-sm text-accent">{'// hello world, I’m'}</motion.p>

          <LetterName text={profile.name} />

          {/* terminal line */}
          <motion.div
            {...fade(after - 0.4)}
            className="mt-7 inline-flex min-h-[3rem] max-w-full items-center gap-3 rounded-xl border border-line bg-surface/70 px-4 py-2.5 font-mono text-[clamp(1rem,2.2vw,1.35rem)] text-ink backdrop-blur-sm"
          >
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
            </span>
            <span className="text-accent" aria-hidden="true">~$</span>
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true" className="whitespace-nowrap">{role}</span>
            <span aria-hidden="true" className="caret -ml-2 inline-block h-[1.15em] w-[0.6em] bg-coral/80" />
          </motion.div>

          <motion.p {...fade(after - 0.2)} className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</motion.p>

          <motion.div {...fade(after)} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); scrollToId('projects') }}
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-coral px-7 font-semibold text-navy shadow-lg shadow-coral/25 transition-shadow hover:shadow-coral/40"
              >
                View Projects
                <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="inline-flex h-13 items-center gap-2 rounded-full border border-ink/30 px-7 font-semibold text-ink transition-colors hover:border-coral hover:text-accent"
              >
                <Download size={18} /> Download Resume
              </a>
            </Magnetic>
            <div className="flex items-center gap-3">
              {[
                { href: socials.github, label: 'GitHub', Icon: FaGithub },
                { href: socials.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
              ].map(({ href, label, Icon }) => (
                <Magnetic key={label} strength={0.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} profile`}
                    className="grid h-12 w-12 place-items-center rounded-full border border-line text-ink transition-colors hover:border-coral hover:bg-coral hover:text-navy"
                  >
                    <Icon size={19} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <Portrait mx={smx} my={smy} />
        </div>
      </div>

      {/* scroll hint: the paper-plane road starts here */}
      <motion.a
        href="#about"
        onClick={(e) => { e.preventDefault(); scrollToId('about') }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: after + 0.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-muted md:flex"
        aria-label="Scroll to About section"
      >
        scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-line pt-1.5">
          <motion.span
            className="h-2 w-1 rounded-full bg-coral"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  )
}
