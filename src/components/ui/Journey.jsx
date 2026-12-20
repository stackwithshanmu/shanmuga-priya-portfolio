import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/**
 * Scroll journey: a dashed gold "road" winds down the page through every
 * section and a paper plane flies along it as you scroll.
 *  - Wide screens (≥1280px): the road weaves between the left and right margins.
 *  - Narrower screens: a straight line on the left edge.
 *  - The part already travelled turns solid; each section heading lights up
 *    when the plane reaches it (sets data-lit on the <section>).
 *  - In Contact the plane loops and lands beside the "Send message" button.
 *  - Not rendered at all for prefers-reduced-motion.
 */
const SECTIONS = ['about', 'skills', 'projects', 'experience', 'education', 'certifications', 'resume', 'contact']
const WIDE = 1280
const CONTENT = 1152 // max-w-6xl
const ANCHOR = 0.55 // the plane sits at 55% of the viewport height

function measurePath(d) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p.setAttribute('d', d)
  return p
}

function JourneyInner({ wrapperRef }) {
  const [geo, setGeo] = useState(null) // { d, w, h, total }
  const pathRef = useRef(null)
  const data = useRef(null) // samples + marks used on every scroll tick
  const len = useMotionValue(0)
  const smooth = useSpring(len, { stiffness: 140, damping: 30, mass: 0.6 })
  const px = useMotionValue(-100)
  const py = useMotionValue(-100)
  const rot = useMotionValue(90)
  const dash = useMotionValue(0)
  const { scrollY } = useScroll()

  /* ---------- build the road from the real section positions ---------- */
  const build = useCallback(() => {
    const wrap = wrapperRef.current
    if (!wrap) return
    const top0 = wrap.getBoundingClientRect().top + window.scrollY
    const W = wrap.clientWidth
    const H = wrap.scrollHeight
    // layout position relative to the wrapper, ignoring transforms
    // (so elements still sliding in are measured where they will end up)
    const rel = (el) => {
      let top = 0
      let left = 0
      let n = el
      while (n && n !== wrap) {
        top += n.offsetTop
        left += n.offsetLeft
        n = n.offsetParent
      }
      return { top, bottom: top + el.offsetHeight, left, right: left + el.offsetWidth }
    }
    const secs = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    const hero = document.getElementById('top')
    if (!secs.length || !hero) return
    const btnEl = document.getElementById('send-btn')
    const contact = rel(secs[secs.length - 1])
    const btn = btnEl ? rel(btnEl) : { right: W * 0.6, top: contact.bottom - 160, bottom: contact.bottom - 120 }
    const by = (btn.top + btn.bottom) / 2
    const wide = W >= WIDE

    let d, loopD = null
    const marks = [] // { el, d } path-so-far up to each section's arrival point

    if (wide) {
      const xL = Math.max(32, (W - CONTENT) / 4)
      const xR = W - xL
      let x = W / 2
      let y = rel(hero).bottom - 70
      d = `M ${x} ${y}`
      secs.forEach((el, i) => {
        const s = rel(el)
        const nx = i % 2 === 0 ? xL : xR
        const ny = s.top + 70
        const k = (ny - y) * 0.55
        d += ` C ${x} ${y + k}, ${nx} ${ny - k}, ${nx} ${ny}`
        marks.push({ el, d })
        x = nx
        y = ny
        if (i < secs.length - 1) {
          y = s.bottom - 70
          d += ` L ${x} ${y}`
        }
      })
      // Contact: fly in level with the button, loop, then land beside it
      const ax = Math.min(btn.right + 150, xR - 60)
      const ay = by - 10
      d += ` L ${x} ${ay - 110} C ${x} ${ay}, ${ax + 90} ${ay}, ${ax} ${ay}`
      loopD = d
      const r = 28
      d += ` a ${r} ${r} 0 1 1 0 ${-2 * r} a ${r} ${r} 0 1 1 0 ${2 * r}`
      const lx = btn.right + 26
      d += ` C ${ax - 50} ${ay}, ${lx + 50} ${by}, ${lx} ${by}`
    } else {
      const x = W < 640 ? 9 : 14
      const startY = rel(secs[0]).top
      d = `M ${x} ${startY}`
      secs.forEach((el) => marks.push({ el, d: `M ${x} ${startY} L ${x} ${rel(el).top + 60}` }))
      d += ` L ${x} ${by}`
    }

    // sample the path once so scroll handling is just a lookup
    const p = measurePath(d)
    const total = p.getTotalLength()
    const loopLen = loopD ? measurePath(loopD).getTotalLength() : total
    const step = 6
    const pts = []
    for (let l = 0; l <= total; l += step) {
      const pt = p.getPointAtLength(l)
      pts.push({ l, x: pt.x, y: pt.y })
    }
    const end = p.getPointAtLength(total)
    pts.push({ l: total, x: end.x, y: end.y })
    const loopIdx = pts.findIndex((q) => q.l >= loopLen)
    data.current = {
      p, total, loopLen, pts, loopIdx: loopIdx < 0 ? pts.length - 1 : loopIdx, top0,
      loopY: pts[loopIdx < 0 ? pts.length - 1 : loopIdx].y,
      marks: marks.map((m) => ({ el: m.el, l: measurePath(m.d).getTotalLength() })),
    }
    setGeo({ d, w: W, h: H, total })
  }, [wrapperRef])

  /* ---------- scroll position -> distance along the road ---------- */
  const update = useCallback(() => {
    const g = data.current
    if (!g) return
    const vh = window.innerHeight
    const sy = window.scrollY
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh)
    let scrollAtLoop = g.loopY + g.top0 - vh * ANCHOR
    scrollAtLoop = Math.min(scrollAtLoop, maxScroll - 160)

    let l
    if (g.loopLen < g.total && sy >= scrollAtLoop) {
      // final stretch: loop + landing play out over the last bit of scrolling
      const t = Math.min(1, (sy - scrollAtLoop) / Math.max(1, maxScroll - scrollAtLoop))
      l = g.loopLen + t * (g.total - g.loopLen)
    } else {
      // follow the point of the road that is at the anchor line of the screen
      const ty = sy + vh * ANCHOR - g.top0
      let lo = 0
      let hi = g.loopIdx
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (g.pts[mid].y < ty) lo = mid + 1
        else hi = mid
      }
      l = Math.min(g.pts[lo].l, g.loopLen)
    }
    len.set(l)
  }, [len])

  // move the plane + solid trail with the smoothed distance
  useMotionValueEvent(smooth, 'change', (l) => {
    const g = data.current
    if (!g) return
    const i = Math.min(g.pts.length - 2, Math.max(0, Math.round(l / 6)))
    const a = g.pts[i]
    const b = g.pts[i + 1]
    px.set(a.x)
    py.set(a.y)
    if (b && (b.x !== a.x || b.y !== a.y)) rot.set((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI)
    dash.set(g.total - l)
    for (const m of g.marks) m.el.dataset.lit = l >= m.l - 4 ? 'true' : 'false'
  })

  useMotionValueEvent(scrollY, 'change', update)

  // (re)build on load, resize and any layout change (fonts, filters, images)
  useEffect(() => {
    let raf = 0
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { build(); update() })
    }
    schedule()
    document.fonts?.ready.then(schedule)
    const ro = new ResizeObserver(schedule)
    if (wrapperRef.current) ro.observe(wrapperRef.current)
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', schedule)
    }
  }, [build, update, wrapperRef])

  // clean up the heading state if the journey is removed
  useEffect(() => () => SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) delete el.dataset.lit }), [])

  if (!geo) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <svg width={geo.w} height={geo.h} className="absolute left-0 top-0">
        {/* road ahead: faint + dashed */}
        <path d={geo.d} fill="none" className="stroke-gold" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 9" strokeLinecap="round" />
        {/* road travelled: solid gold */}
        <motion.path
          ref={pathRef}
          d={geo.d}
          fill="none"
          className="stroke-gold"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${geo.total} ${geo.total}`}
          style={{ strokeDashoffset: dash }}
        />
      </svg>

      {/* the paper plane */}
      <motion.div className="absolute left-0 top-0 will-change-transform" style={{ x: px, y: py }}>
        {/* soft glow (a gradient, not a filter, so it stays cheap on phones) */}
        <span className="absolute -left-6 -top-6 h-12 w-12 rounded-full" style={{ background: 'radial-gradient(closest-side, color-mix(in srgb, var(--color-gold) 45%, transparent), transparent)' }} />
        <motion.div style={{ rotate: rot }} className="relative -ml-3.5 -mt-3.5 h-7 w-7">
          <svg viewBox="0 0 24 24" className="h-7 w-7">
            <path d="M22 12 L2 3 L6.5 12 L2 21 Z" className="fill-gold stroke-plum" strokeWidth="1" strokeLinejoin="round" />
            <path d="M22 12 L6.5 12" className="stroke-plum" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Journey({ wrapperRef }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  return <JourneyInner wrapperRef={wrapperRef} />
}
