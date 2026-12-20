import Particles from './ui/Particles'
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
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
      <Particles />
      <motion.div style={{ x: x1, y: y1 }} className="absolute -right-[10%] -top-[15%] h-[70vmax] w-[70vmax]">
        <motion.div {...loop(60, 40, 18)} className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle at center, color-mix(in srgb, var(--color-gold) 30%, transparent), color-mix(in srgb, var(--color-gold) 8%, transparent) 40%, transparent 65%)' }} />
      </motion.div>
      <motion.div style={{ x: x2, y: y2 }} className="absolute -bottom-[25%] -left-[15%] h-[60vmax] w-[60vmax]">
        <motion.div {...loop(-50, 50, 22)} className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle at center, var(--blob), transparent 68%)' }} />
      </motion.div>
      <motion.div style={{ x: x2, y: y1 }} className="absolute left-[30%] top-[20%] h-[35vmax] w-[35vmax]">
        <motion.div {...loop(40, -30, 15)} className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle at center, color-mix(in srgb, var(--color-orchid) 16%, transparent), transparent 60%)' }} />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  )
}

/* ---------- Photo card with twinkling sparkles ---------- */
// 4-pointed star; `cluster` adds two small stars beside it
function Sparkle({ size, cluster }) {
  const star = 'M12 0C12.9 7.1 16.9 11.1 24 12C16.9 12.9 12.9 16.9 12 24C11.1 16.9 7.1 12.9 0 12C7.1 11.1 11.1 7.1 12 0Z'
  return (
    <svg width={size} height={size} viewBox={cluster ? '0 0 40 40' : '0 0 24 24'} fill="currentColor" aria-hidden="true">
      {cluster ? (
        <>
          <path d={star} transform="translate(4 10)" />
          <path d={star} transform="translate(27 2) scale(0.42)" />
          <path d={star} transform="translate(29 28) scale(0.3)" />
        </>
      ) : (
        <path d={star} />
      )}
    </svg>
  )
}

// pearl sparkles vanish on the light background, so they turn deep gold there
const PEARL = 'text-gold-deep dark:text-pearl'
// placed on the card's edges and corners so they never cover the face
const sparkles = [
  { pos: '-left-[5%] -top-[4%]', size: 34, color: 'text-gold', cluster: true, dur: 2.6, delay: 0.2 },
  { pos: '-right-[4%] top-[4%]', size: 22, color: PEARL, dur: 2.2, delay: 1.1, spin: true },
  { pos: '-left-[5%] top-[52%]', size: 18, color: PEARL, dur: 2.9, delay: 0.6 },
  { pos: '-left-[3%] -bottom-[3%]', size: 26, color: 'text-gold', dur: 2.4, delay: 1.6, spin: true },
  { pos: '-right-[5%] bottom-[8%]', size: 30, color: PEARL, cluster: true, dur: 2.8, delay: 0.9 },
  { pos: 'right-[18%] -top-[6%]', size: 14, color: 'text-gold', dur: 2.1, delay: 1.9 },
]

/* The original photo (background changed to white), shown whole in a rounded card */
function Portrait({ mx, my }) {
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  // parallax: sparkles move more than the photo card
  const cardX = useTransform(mx, [-1, 1], [-6, 6])
  const cardY = useTransform(my, [-1, 1], [-5, 5])
  const sparkX = useTransform(mx, [-1, 1], [-16, 16])
  const sparkY = useTransform(my, [-1, 1], [-12, 12])

  return (
    <div className="relative mx-auto w-[min(90vw,100%)] max-w-[420px]">
      <motion.div style={reduce ? undefined : { x: cardX, y: cardY }}>
        <motion.div
          className="relative aspect-[873/1140] overflow-hidden rounded-[32px] border border-line bg-white shadow-[0_30px_60px_-24px_rgba(28,18,51,0.35)] dark:shadow-[0_34px_64px_-24px_rgba(0,0,0,0.65)]"
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        >
          {!failed ? (
            <picture>
              <source srcSet={profile.photoWebp} type="image/webp" />
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="873"
                height="1140"
                fetchPriority="high"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            </picture>
          ) : (
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-plum-soft to-plum-deep">
              <span className="font-display text-8xl font-semibold italic text-pearl/90">{profile.initials}</span>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* sparkles */}
      <motion.div className="pointer-events-none absolute inset-0" style={reduce ? undefined : { x: sparkX, y: sparkY }} aria-hidden="true">
        {sparkles.map((sp, i) => (
          <motion.span
            key={i}
            className={`absolute ${sp.pos} ${sp.color}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 + i * 0.12, type: 'spring', stiffness: 320, damping: 14 }}
          >
            <motion.span
              className="block"
              animate={reduce ? undefined : { scale: [0.8, 1.1, 0.8], opacity: [0.5, 1, 0.5], ...(sp.spin ? { rotate: [0, 360] } : {}) }}
              transition={{
                duration: sp.dur,
                delay: sp.delay,
                repeat: Infinity,
                ease: 'easeInOut',
                ...(sp.spin ? { rotate: { duration: 14, repeat: Infinity, ease: 'linear' } } : {}),
              }}
            >
              <Sparkle size={sp.size} cluster={sp.cluster} />
            </motion.span>
          </motion.span>
        ))}
      </motion.div>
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

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="order-2 lg:order-1">
          <motion.p {...fade(0.15)} className="mb-3 font-mono text-sm text-accent">{'// hello world, I’m'}</motion.p>

          <LetterName text={profile.name} />

          {/* terminal line */}
          <motion.div
            {...fade(after - 0.4)}
            className="mt-7 inline-flex min-h-[3rem] max-w-full items-center gap-3 rounded-xl border border-line bg-surface/70 px-4 py-2.5 font-mono text-[clamp(1rem,2.2vw,1.35rem)] text-ink backdrop-blur-sm"
          >
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
            </span>
            <span className="text-accent" aria-hidden="true">~$</span>
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true" className="whitespace-nowrap">{role}</span>
            <span aria-hidden="true" className="caret -ml-2 inline-block h-[1.15em] w-[0.6em] bg-gold/80" />
          </motion.div>

          <motion.p {...fade(after - 0.2)} className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</motion.p>

          <motion.div {...fade(after)} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); scrollToId('projects') }}
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-gold px-7 font-semibold text-plum shadow-lg shadow-gold/25 transition-shadow hover:shadow-gold/40"
              >
                View Projects
                <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="inline-flex h-13 items-center gap-2 rounded-full border border-ink/30 px-7 font-semibold text-ink transition-colors hover:border-gold hover:text-accent"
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
                    className="grid h-12 w-12 place-items-center rounded-full border border-line text-ink transition-colors hover:border-gold hover:bg-gold hover:text-plum"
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
            className="h-2 w-1 rounded-full bg-gold"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  )
}
