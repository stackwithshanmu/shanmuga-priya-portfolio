import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { Mail } from 'lucide-react'
import { profile, socials } from '../data/portfolio'
import Magnetic from './ui/Magnetic'
import { scrollToId } from '../lib/scroll'

export default function Footer() {
  const icons = [
    { href: socials.github, label: 'GitHub', Icon: FaGithub },
    { href: socials.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ]
  return (
    <footer className="bg-surface px-5 pb-12 pt-6 sm:px-8">
      <div className="container-x flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-display text-2xl italic text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">© 2026 {profile.name}. Designed &amp; built with React.</p>
        </div>

        <ul className="flex items-center gap-3">
          {icons.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-coral hover:bg-coral hover:text-navy"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>

        <Magnetic>
          <button
            type="button"
            onClick={() => scrollToId('top')}
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-coral hover:text-accent"
          >
            Back to top <ArrowUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </Magnetic>
      </div>
    </footer>
  )
}
