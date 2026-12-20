import { skillGroups } from '../../data/portfolio'
import { getIcon } from './icons'

// Slowly scrolling ribbon of every skill, between the hero and About.
// Pauses on hover; stands still for reduced motion (index.css).
const skills = skillGroups.flatMap((g) => g.skills)

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Tech stack"}>
      {skills.map((s) => {
        const Icon = getIcon(s.icon)
        return (
          <li key={s.name} className="flex items-center gap-2.5 px-6 font-mono text-sm whitespace-nowrap text-muted transition-colors hover:text-accent">
            {Icon && <Icon size={18} className="text-accent" aria-hidden="true" />}
            {s.name}
            <span className="ml-6 h-1.5 w-1.5 rounded-full bg-gold/60" aria-hidden="true" />
          </li>
        )
      })}
    </ul>
  )
}

export default function TechMarquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-bg py-5">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
