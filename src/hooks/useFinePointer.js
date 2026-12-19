import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// true only on devices with a mouse/trackpad AND no reduced-motion preference.
// Used to switch off cursor, tilt and magnetic effects on touch screens.
export function useFinePointer() {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return fine && !reduce
}
