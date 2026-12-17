import { useState } from 'react'
import { Mail, MapPin, Github, Linkedin, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Magnetic from '../components/Magnetic'
import { profile } from '../data/profile'

const field = 'w-full rounded-2xl border border-ink/15 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-ink focus:bg-white'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // No backend needed: opens the visitor's email app with the message pre-filled.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Opportunity for Prajwal from ${f.name}`)
    const body = encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-sun/40 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading index="07" eyebrow="Contact" title="Hiring for a React or Frontend role? Let's talk.">
          I am open to React.js, Frontend and MERN Stack roles for 2027 and happy to schedule an interview.
        </SectionHeading>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <ul className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
                { icon: Linkedin, label: 'LinkedIn', value: 'prajwal-kharat88', href: profile.linkedin },
                { icon: Github, label: 'GitHub', value: 'pk088', href: profile.github },
                { icon: MapPin, label: 'Location', value: profile.location },
              ].map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="glass group flex items-center gap-4 rounded-3xl p-5 transition hover:-translate-y-1">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-paper"><Icon size={20} aria-hidden="true" /></span>
                      <span><span className="block font-mono text-xs uppercase tracking-widest text-ink/55">{label}</span><span className="break-all font-display text-lg font-bold">{value}</span></span>
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-3xl p-5">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-paper"><Icon size={20} aria-hidden="true" /></span>
                      <span><span className="block font-mono text-xs uppercase tracking-widest text-ink/55">{label}</span><span className="font-display text-lg font-bold">{value}</span></span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="rounded-[32px] border border-ink/10 bg-white/60 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-bold">Your name<input required value={f.name} onChange={set('name')} autoComplete="name" className={`${field} mt-2 font-normal`} /></label>
                <label className="block text-sm font-bold">Your email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" className={`${field} mt-2 font-normal`} /></label>
              </div>
              <label className="mt-5 block text-sm font-bold">Message<textarea required rows={5} value={f.message} onChange={set('message')} className={`${field} mt-2 resize-none font-normal`} placeholder="Tell me about the role or team…" /></label>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Magnetic><button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun px-7 py-4 font-bold text-ink shadow-lg transition hover:brightness-105"><Send size={17} aria-hidden="true" /> Send message</button></Magnetic>
                <p className="text-sm text-ink/60">Opens your email app with the message ready to send.</p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
