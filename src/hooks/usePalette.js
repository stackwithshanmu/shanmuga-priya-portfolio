import { useCallback, useState } from 'react'

// Colour palette: 'plum' (Plum & Marigold, the default) or 'ocean'
// (Ocean Navy & Mint). Stored as data-palette on <html>, which index.css uses
// to fade every colour across, and saved in localStorage like the theme.
// index.html applies a saved choice before first paint.
export function usePalette() {
  const [palette, setPalette] = useState(() =>
    document.documentElement.dataset.palette === 'ocean' ? 'ocean' : 'plum'
  )

  const toggle = useCallback(() => {
    setPalette((prev) => {
      const next = prev === 'ocean' ? 'plum' : 'ocean'
      if (next === 'ocean') document.documentElement.dataset.palette = 'ocean'
      else delete document.documentElement.dataset.palette
      try { localStorage.setItem('palette', next) } catch { /* ignore */ }
      return next
    })
  }, [])

  return { palette, toggle }
}
