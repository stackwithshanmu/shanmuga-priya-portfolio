import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Palette } from 'lucide-react'

// Navbar button that switches between the two palettes. It takes two clicks:
// the first shows the colours it will switch to, the second switches.
// Un-clicked for 4 seconds (or focus leaves), it resets.
const PALETTES = {
  plum: { name: 'Plum & Marigold', short: 'Plum', colors: ['#1C1233', '#FFB238'] },
  ocean: { name: 'Ocean Navy & Mint', short: 'Ocean', colors: ['#0B1E33', '#5EEAD4'] },
}

export default function PaletteToggle({ palette, onToggle }) {
  const [armed, setArmed] = useState(false)
  const next = PALETTES[palette === 'ocean' ? 'plum' : 'ocean']

  useEffect(() => {
    if (!armed) return
    const t = setTimeout(() => setArmed(false), 4000)
    return () => clearTimeout(t)
  }, [armed])

  const click = () => {
    if (!armed) return setArmed(true)
    setArmed(false)
    onToggle()
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={click}
        onBlur={() => setArmed(false)}
        className={`relative grid h-11 w-11 place-items-center rounded-full border text-ink transition-colors hover:border-gold hover:text-accent ${armed ? 'border-gold' : 'border-line'}`}
        aria-label={armed ? `Click again to switch colours to ${next.name}` : `Switch colours to ${next.name} (click twice)`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {armed ? (
            <motion.span
              key="swatch"
              initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative block h-5 w-5"
            >
              {/* pulsing ring: "click me again" */}
              <span className="absolute -inset-1 animate-ping rounded-full border border-gold/60 motion-reduce:animate-none" aria-hidden="true" />
              <span
                className="block h-5 w-5 rounded-full ring-1 ring-line"
                style={{ background: `linear-gradient(135deg, ${next.colors[0]} 50%, ${next.colors[1]} 50%)` }}
                aria-hidden="true"
              />
            </motion.span>
          ) : (
            <motion.span
              key="icon"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Palette size={18} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* hint under the button after the first click */}
      <AnimatePresence>
        {armed && (
          <motion.span
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink shadow-lg"
            aria-hidden="true"
          >
            Click again for {next.short}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">{armed ? `Click again to switch colours to ${next.name}` : ''}</span>
    </div>
  )
}
