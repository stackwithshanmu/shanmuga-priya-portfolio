import { useEffect } from 'react'

// One mouse listener for every `.spotlight` card: it tells the card where the
// mouse is (--mx / --my) so its glow (index.css) can follow it.
// Mouse only; skipped for reduced motion.
export function useSpotlight(reduce) {
  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let frame = 0
    let pending = null

    const apply = () => {
      frame = 0
      const { el, x, y } = pending
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${x - r.left}px`)
      el.style.setProperty('--my', `${y - r.top}px`)
    }

    const onMove = (e) => {
      const el = e.target instanceof Element && e.target.closest('.spotlight')
      if (!el) return
      pending = { el, x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(apply)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [reduce])
}
