import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X, FileText } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { scrollToId, getLenis } from '../lib/scroll'
import PaletteToggle from './ui/PaletteToggle'

const ids = navLinks.map((l) => l.id)

export default function Navbar({ theme, onToggleTheme, palette, onTogglePalette }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll while the mobile menu is open; close on Escape
  useEffect(() => {
    const lenis = getLenis()
    if (open) { lenis?.stop(); document.body.style.overflow = 'hidden' }
    else { lenis?.start(); document.body.style.overflow = '' }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    // wait a tick so the menu can close before scrolling
    setTimeout(() => scrollToId(id), open ? 250 : 0)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open ? 'border-b border-line bg-bg/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-[72px] items-center gap-4 px-5 sm:px-8">
        {/* Logo */}
        <a href="#top" onClick={(e) => go(e, 'top')} className="group mr-auto flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/70 font-display text-lg font-semibold italic text-ink transition-transform duration-500 group-hover:rotate-[-12deg]">
            {profile.initials}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${active === l.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gold/15 ring-1 ring-gold/40"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Palette switch (two clicks) */}
        <PaletteToggle palette={palette} onToggle={onTogglePalette} />

        {/* Theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-gold hover:text-accent"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Resume */}
        <a
          href="#resume"
          onClick={(e) => go(e, 'resume')}
          className="hidden h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-plum transition-transform hover:-translate-y-0.5 sm:inline-flex"
        >
          <FileText size={16} /> Resume
        </a>

        {/* Hamburger */}
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto bg-bg px-6 pb-10 pt-6 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <motion.ul
              className="flex flex-col"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {navLinks.map((l) => (
                <motion.li key={l.id} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => go(e, l.id)}
                    className={`flex items-baseline justify-between border-b border-line py-4 font-display text-3xl ${active === l.id ? 'text-accent' : 'text-ink'}`}
                  >
                    {l.label}
                    <span className="font-mono text-xs text-muted">#{l.id}</span>
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="pt-8">
                <a
                  href="#resume"
                  onClick={(e) => go(e, 'resume')}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-gold px-6 font-semibold text-plum"
                >
                  <FileText size={18} /> Resume
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
