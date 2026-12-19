import { motion, useScroll, useSpring } from 'framer-motion'

// Thin coral bar at the very top showing how far the page is scrolled.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-coral"
      style={{ scaleX }}
    />
  )
}
