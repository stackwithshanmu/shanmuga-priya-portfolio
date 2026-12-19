// Shared smooth-scroll helper. App.jsx registers the Lenis instance here;
// if Lenis is off (reduced motion), we fall back to native scrolling.
let lenis = null

export const setLenis = (instance) => { lenis = instance }
export const getLenis = () => lenis

export function scrollToId(id) {
  const target = id === 'top' ? 0 : document.getElementById(id)
  if (target === null) return
  if (lenis) {
    // Lenis already respects the CSS scroll-padding-top (80px, the navbar height)
    lenis.scrollTo(target, { duration: 1.3 })
  } else if (id === 'top') {
    window.scrollTo({ top: 0 })
  } else {
    target.scrollIntoView()
  }
  // move keyboard focus to the section for screen-reader / keyboard users
  if (id !== 'top' && target instanceof HTMLElement) {
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
}
