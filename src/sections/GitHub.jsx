import { Github, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { profile } from '../data/profile'
import { featured } from '../data/projects'

export default function GitHub() {
  const repos = featured.slice(0, 4)
  return (
    <section id="github" className="relative bg-ink px-5 py-24 text-paper sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-3xl">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-paper/60"><span className="rounded-full bg-sun px-2.5 py-1 text-ink">06</span> Open source &amp; code</p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">Read the code behind the demos.</h2>
          <p className="mt-5 text-lg text-paper/70">All my projects live on GitHub with their source, so you can see how I structure components, state and API calls.</p>
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {repos.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.07}>
              <li>
                <a href={r.repo} target="_blank" rel="noreferrer" className="group flex h-full flex-col rounded-3xl border border-paper/15 bg-paper/5 p-6 transition hover:-translate-y-1.5 hover:border-sun hover:bg-paper/10">
                  <Github size={22} aria-hidden="true" className="text-sun" />
                  <h3 className="mt-5 font-display text-xl font-bold">{r.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-paper/65">{r.tagline}</p>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs text-sun">{r.tech[0]} <ArrowUpRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sun px-7 py-4 font-bold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgba(255,184,28,.6)]">
            <Github size={18} aria-hidden="true" /> Explore all repositories
          </a>
        </Reveal>
      </div>
    </section>
  )
}
