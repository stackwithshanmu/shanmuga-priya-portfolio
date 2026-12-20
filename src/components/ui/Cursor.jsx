import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer } from '../../hooks/useFinePointer'

// Gold dot + trailing ring. The ring grows over links and buttons.
// Only active with a mouse/trackpad and when motion is allowed.
export default function Cursor() {
  const enabled = useFinePointer()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('custom-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHover(!!e.target.closest?.('a, button, [role="button"], input, textarea, label, select'))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {/* soft glow + ring */}
      <motion.div
        className="absolute left-0 top-0 h-9 w-9 -ml-[18px] -mt-[18px] rounded-full border border-gold"
        style={{ x: ringX, y: ringY, boxShadow: '0 0 24px 2px color-mix(in srgb, var(--color-gold) 35%, transparent)' }}
        animate={{ scale: hover ? 1.8 : 1, opacity: visible ? (hover ? 0.9 : 0.6) : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
      {/* dot */}
      <motion.div
        className="absolute left-0 top-0 h-2 w-2 -ml-1 -mt-1 rounded-full bg-gold"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: hover ? 0.5 : 1 }}
      />
    </div>
  )
}
