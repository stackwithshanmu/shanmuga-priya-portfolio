import { motion } from 'framer-motion'

// "SP" initials draw in, then the whole panel slides up (exit animation
// is triggered by AnimatePresence in App.jsx).
export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-plum-deep"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-5">
        <svg viewBox="0 0 200 120" className="w-44 sm:w-56" aria-hidden="true">
          <text
            x="100" y="92" textAnchor="middle"
            className="draw-text"
            style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontWeight: 600, fontSize: 100 }}
            fill="var(--color-pearl)" stroke="var(--color-gold)" strokeWidth="1.6"
          >
            SP
          </text>
        </svg>
        <motion.div
          className="h-px w-40 origin-left bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        />
        <p className="font-mono text-xs text-pearl/60">loading portfolio…</p>
      </div>
    </motion.div>
  )
}
