// Small confetti burst from a point on the screen, no library needed.
// Pieces are plain elements animated with the Web Animations API, coloured
// with the theme variables so they match the current scroll colour.
// Does nothing for reduced motion.
const COLORS = ['var(--color-gold)', 'var(--color-orchid)', 'var(--color-pearl)', 'var(--color-gold-deep)']

export function confettiBurst(x, y, count = 70) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:95;overflow:hidden'
  document.body.appendChild(layer)

  const runs = []
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span')
    const w = 6 + Math.random() * 6
    const round = Math.random() < 0.3
    piece.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${round ? w : w * 0.45}px;` +
      `background:${COLORS[i % COLORS.length]};border-radius:${round ? '50%' : '2px'}`
    layer.appendChild(piece)

    // shoot upward in a fan, then fall
    const angle = (-90 + (Math.random() - 0.5) * 120) * (Math.PI / 180)
    const speed = 160 + Math.random() * 240
    const dx = Math.cos(angle) * speed
    const dy = Math.sin(angle) * speed
    const spin = (Math.random() - 0.5) * 1080
    const fall = 260 + Math.random() * 200
    const duration = 1300 + Math.random() * 900

    runs.push(piece.animate([
      { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.35 },
      { transform: `translate(calc(-50% + ${dx * 1.3}px), calc(-50% + ${dy + fall}px)) rotate(${spin}deg)`, opacity: 0 },
    ], { duration, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' }).finished)
  }

  Promise.allSettled(runs).then(() => layer.remove())
}
