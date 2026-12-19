import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

// Soft curved divider between two sections. `from` / `to` are the
// background colours ('bg' or 'surface') of the section above / below.
// The wave drifts sideways slightly as it scrolls past.
const COLORS = { bg: 'var(--bg)', surface: 'var(--surface)' }

export default function Wave({ from = 'bg', to = 'surface', flip = false }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], flip ? ['3%', '-3%'] : ['-3%', '3%'])

  return (
    <div ref={ref} aria-hidden="true" className="relative h-14 overflow-hidden md:h-20" style={{ background: COLORS[from] }}>
      <motion.svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-y-0 -left-[5%] h-full w-[110%]"
        style={reduce ? undefined : { x }}
      >
        <path
          d={flip
            ? 'M0 46 C 240 6, 480 6, 720 40 S 1200 78, 1440 34 L1440 80 L0 80 Z'
            : 'M0 34 C 240 78, 480 78, 720 40 S 1200 2, 1440 46 L1440 80 L0 80 Z'}
          fill={COLORS[to]}
        />
      </motion.svg>
    </div>
  )
}
