import { useCallback, useState } from 'react'

// Dark is the default. The choice is saved in localStorage (wrapped in
// try/catch because storage can be blocked, e.g. in private mode).
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  )

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      try { localStorage.setItem('theme', next) } catch { /* ignore */ }
      return next
    })
  }, [])

  return { theme, toggle }
}
