import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { setLenis } from './lib/scroll'
import { useTheme } from './hooks/useTheme'
import { usePalette } from './hooks/usePalette'
import { useSpotlight } from './hooks/useSpotlight'

import Preloader from './components/ui/Preloader'
import Cursor from './components/ui/Cursor'
import ScrollProgress from './components/ui/ScrollProgress'
import Journey from './components/ui/Journey'
import Wave from './components/ui/Wave'
import TechMarquee from './components/ui/TechMarquee'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const reduce = useReducedMotion()
  const { theme, toggle } = useTheme()
  const { palette, toggle: togglePalette } = usePalette()
  useSpotlight(reduce)
  const [loading, setLoading] = useState(!reduce)
  const pageRef = useRef(null) // the paper-plane road is drawn over this

  // Preloader: show briefly, then slide away (skipped for reduced motion)
  useEffect(() => {
    if (reduce) { setLoading(false); return }
    const t = setTimeout(() => setLoading(false), 1600)
    return () => clearTimeout(t)
  }, [reduce])

  // Lenis smooth scrolling (off for reduced motion)
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 })
    setLenis(lenis)
    return () => { lenis.destroy(); setLenis(null) }
  }, [reduce])

  return (
    // reducedMotion="user": Framer Motion drops transform animations for
    // visitors who ask their OS for reduced motion
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-semibold focus:text-plum">
        Skip to content
      </a>
      <ScrollProgress />
      <Cursor />
      <Navbar theme={theme} onToggleTheme={toggle} palette={palette} onTogglePalette={togglePalette} />
      {/* Hero mounts after the preloader so its intro animation is seen */}
      <div ref={pageRef} className="relative">
        <main id="main">
          {!loading && <Hero />}
          {loading && <div className="min-h-svh" aria-hidden="true" />}
          <TechMarquee />
          {/* wave dividers: from = colour above, to = colour below */}
          <Wave from="bg" to="surface" />
          <About />
          <Wave from="surface" to="bg" flip />
          <Skills />
          <Wave from="bg" to="surface" />
          <Projects />
          <Wave from="surface" to="bg" flip />
          <Experience />
          <Wave from="bg" to="surface" />
          <Education />
          <Wave from="surface" to="bg" flip />
          <Certifications />
          <Wave from="bg" to="surface" />
          <Resume />
          <Wave from="surface" to="bg" flip />
          <Contact />
          <Wave from="bg" to="surface" />
        </main>
        <Footer />
        {/* scroll journey (off for reduced motion) */}
        {!loading && <Journey wrapperRef={pageRef} />}
      </div>
    </MotionConfig>
  )
}
