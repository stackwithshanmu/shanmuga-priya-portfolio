import { useEffect, useMemo, useRef } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'

// Tiny glowing dots drifting behind the hero; they move out of the mouse's way.
// Desktop only and off for reduced motion (useFinePointer covers both).
// The drift is a CSS animation (index.css); JS only adds the push.
const COUNT = 26
const RADIUS = 150 // px around the mouse that pushes dots away
const PUSH = 60 // furthest a dot is pushed, px

// fixed seed so the layout is the same on every visit
function seeded(n) {
  let s = 7
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: n }, (_, i) => ({
    left: rnd() * 100,
    top: rnd() * 100,
    size: 2 + rnd() * 3,
    dx: `${10 + rnd() * 26}px`,
    dy: `${10 + rnd() * 26}px`,
    dur: `${14 + rnd() * 16}s`,
    delay: `${-rnd() * 20}s`,
    // every third dot uses the second glow colour
    color: i % 3 === 0 ? 'var(--color-orchid)' : 'var(--color-gold)',
  }))
}

export default function Particles() {
  const enabled = useFinePointer()
  const wrap = useRef(null)
  const dots = useRef([])
  const list = useMemo(() => seeded(COUNT), [])

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    let mouse = null

    const update = () => {
      frame = 0
      const box = wrap.current?.getBoundingClientRect()
      if (!box || !mouse) return
      list.forEach((p, i) => {
        const el = dots.current[i]
        if (!el) return
        const x = box.left + (p.left / 100) * box.width
        const y = box.top + (p.top / 100) * box.height
        const dx = x - mouse.x
        const dy = y - mouse.y
        const d = Math.hypot(dx, dy) || 1
        const f = d < RADIUS ? ((RADIUS - d) / RADIUS) * PUSH : 0
        el.style.transform = `translate(${(dx / d) * f}px, ${(dy / d) * f}px)`
      })
    }

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [enabled, list])

  if (!enabled) return null

  return (
    <div ref={wrap} className="absolute inset-0 hidden md:block">
      {list.map((p, i) => (
        <span
          key={i}
          ref={(el) => (dots.current[i] = el)}
          className="particle-push absolute"
          style={{ left: `${p.left}%`, top: `${p.top}%` }}
        >
          <span
            className="particle block rounded-full"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              '--dx': p.dx,
              '--dy': p.dy,
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          />
        </span>
      ))}
    </div>
  )
}
