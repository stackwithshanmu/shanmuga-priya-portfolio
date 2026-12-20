import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MapPin, Send, LoaderCircle, CircleCheck, ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { profile, socials, contactForm } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Magnetic from './ui/Magnetic'
import { confettiBurst } from '../lib/confetti'

const configured = contactForm.formspreeId && !contactForm.formspreeId.startsWith('YOUR_')

function Field({ id, label, type = 'text', textarea, value, onChange, error }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-xs text-muted">{label}</label>
      <Tag
        id={id}
        name={id}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        value={value}
        onChange={onChange}
        required
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-2xl border bg-bg px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/30 ${error ? 'border-gold' : 'border-line'} ${textarea ? 'resize-y' : ''}`}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-accent">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell me your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) next.message = 'A few more words, please (10+ characters).'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    // confetti from the Send button (read its position now: it is replaced
    // by the thank-you note once the message is sent)
    const btn = document.getElementById('send-btn')?.getBoundingClientRect()
    const celebrate = () => btn && confettiBurst(btn.left + btn.width / 2, btn.top + btn.height / 2)

    // Not set up yet: open the visitor's email app with the message filled in
    if (!configured) {
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
      celebrate()
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + form.name)}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${contactForm.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      celebrate()
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const links = [
    { href: `mailto:${profile.email}`, label: 'Email', value: profile.email, Icon: Mail },
    { href: socials.linkedin, label: 'LinkedIn', value: 'shanmuga-priya-s2609', Icon: FaLinkedinIn, external: true },
    { href: socials.github, label: 'GitHub', value: 'stackwithshanmu', Icon: FaGithub, external: true },
  ]

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20 [&>*]:min-w-0">
        <div>
          <SectionHeading
            id="contact-title"
            label="contact"
            title="Let’s build something together"
            intro="Hiring, collaborating on a project, or just want to say hi? My inbox is always open."
          />
          <ul className="space-y-3">
            {links.map(({ href, label, value, Icon, external }, i) => (
              <Reveal as="li" key={label} delay={i * 0.08}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-gold/50"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-raised text-ink transition-colors group-hover:bg-gold group-hover:text-plum">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-xs text-muted">{label}</span>
                    <span className="block font-medium text-ink [overflow-wrap:anywhere]">{value}</span>
                  </span>
                  <ArrowUpRight size={20} className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                </a>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.25} className="flex items-center gap-3 px-4 pt-2 text-sm text-muted">
              <MapPin size={16} className="text-accent" aria-hidden="true" /> {profile.location}
            </Reveal>
          </ul>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="relative rounded-[28px] border border-line bg-surface p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="grid min-h-[420px] place-items-center text-center"
                  role="status"
                >
                  <div>
                    <CircleCheck size={56} className="mx-auto text-accent" aria-hidden="true" />
                    <h3 className="mt-5 text-3xl font-medium text-ink">Message sent!</h3>
                    <p className="mt-2 text-muted">Thanks for reaching out. I’ll get back to you soon.</p>
                    <button type="button" onClick={() => setStatus('idle')} className="mt-6 h-11 rounded-full border border-line px-5 text-sm font-semibold text-ink hover:border-gold">
                      Send another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                  <Field id="name" label="your name" value={form.name} onChange={update} error={errors.name} />
                  <Field id="email" label="your email" type="email" value={form.email} onChange={update} error={errors.email} />
                  <Field id="message" label="your message" textarea value={form.message} onChange={update} error={errors.message} />

                  {status === 'error' && (
                    <p className="text-sm text-accent" role="alert">
                      Something went wrong. Please email me directly at {profile.email}.
                    </p>
                  )}

                  <Magnetic className="inline-block">
                    <button
                      id="send-btn"
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex h-13 items-center gap-2 rounded-full bg-gold px-8 font-semibold text-plum shadow-lg shadow-gold/25 transition-opacity disabled:opacity-70"
                    >
                      {status === 'sending' ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} />}
                      {status === 'sending' ? 'Sending…' : 'Send message'}
                    </button>
                  </Magnetic>
                  {!configured && (
                    <p className="font-mono text-xs text-muted">This opens your email app with the message filled in.</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
