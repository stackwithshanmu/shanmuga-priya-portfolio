import RevealText from './RevealText'
import Reveal from './Reveal'

// Code-style label + big serif heading + optional intro line.
// The glow behind the label and the coral bar under the heading switch on
// when the paper plane reaches the section (see Journey.jsx / index.css).
export default function SectionHeading({ id, label, title, intro, align = 'left', dark = false }) {
  const center = align === 'center'
  return (
    <div className={`mb-14 md:mb-18 ${center ? 'text-center mx-auto' : ''} max-w-3xl`}>
      <Reveal y={16}>
        <p className={`relative isolate inline-block font-mono text-sm mb-4 ${dark ? 'text-coral' : 'text-accent'}`}>
          <span className="lit-glow pointer-events-none absolute -inset-x-6 -inset-y-3 -z-10" aria-hidden="true" />
          <span aria-hidden="true">{'// '}</span>{label}
        </p>
      </Reveal>
      <RevealText id={id} text={title} className={`text-4xl sm:text-5xl md:text-6xl font-medium ${dark ? 'text-cream' : 'text-ink'}`} />
      <span
        className={`lit-bar mt-5 block h-[3px] w-24 rounded-full bg-coral ${center ? 'mx-auto origin-center' : ''}`}
        style={center ? { transformOrigin: 'center' } : undefined}
        aria-hidden="true"
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-lg max-w-2xl ${dark ? 'text-cream/70' : 'text-muted'} ${center ? 'mx-auto' : ''}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
