import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { NAV, profile } from '../data/profile'
import Monogram from './Monogram'

export default function Footer() {
  return (
    <footer className="bg-ink px-5 pb-10 pt-16 text-paper sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-3"><Monogram size={44} /><span className="font-display text-2xl font-extrabold">Prajwal Kharat</span></div>
            <p className="mt-4 text-paper/65">React.js Developer / Frontend Engineer building fast, accessible and SEO-friendly web apps.</p>
          </div>
          <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-10 gap-y-3 font-medium">
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="text-paper/75 transition hover:text-sun">{n.label}</a></li>)}
          </ul></nav>
          <div className="flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-paper/20 transition hover:border-sun hover:text-sun"><Github size={19} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-paper/20 transition hover:border-sun hover:text-sun"><Linkedin size={19} /></a>
            <a href="#home" aria-label="Back to top" className="grid h-11 w-11 place-items-center rounded-full bg-sun text-ink transition hover:-translate-y-1"><ArrowUp size={19} /></a>
          </div>
        </div>
        <p className="mt-14 border-t border-paper/15 pt-6 text-sm text-paper/55">© 2027 Prajwal Kharat. Designed and built with React, Vite, Tailwind CSS and Framer Motion.</p>
      </div>
    </footer>
  )
}
