import { ArrowUpRight, Github } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ProjectPreview from '../components/ProjectPreview'
import { featured, more } from '../data/projects'

function Featured({ p, i }) {
  const flip = i % 2 === 1
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`} x={flip ? 30 : -30} y={0}>
        <div className={i % 2 === 0 ? 'lg:-rotate-1' : 'lg:rotate-1'}>
          <ProjectPreview project={p} />
        </div>
      </Reveal>
      <Reveal className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`} delay={0.1}>
        <p className="font-display text-7xl font-extrabold leading-none" style={{ color: p.color, opacity: 0.9 }} aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
        <h3 className="mt-2 font-display text-4xl font-extrabold tracking-tight">{p.name}</h3>
        <p className="mt-1 font-medium text-ink/65">{p.tagline}</p>
        <p className="mt-5 leading-relaxed text-ink/80">{p.description}</p>
        <p className="mt-4 text-sm leading-relaxed"><span className="font-mono text-xs uppercase tracking-widest text-ink/50">The problem · </span>{p.problem}</p>
        <ul className="mt-5 space-y-2">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 text-[15px] text-ink/80"><span aria-hidden="true" className="mt-2 h-1.5 w-4 shrink-0 rounded-full" style={{ background: p.color }} />{f}</li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:-translate-y-0.5 hover:shadow-lg">Live Demo <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-[10px] text-sm font-bold transition hover:bg-ink hover:text-paper"><Github size={16} aria-hidden="true" /> Source Code</a>
        </div>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-cream/60 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" eyebrow="Featured projects" title="Applications I designed, built and deployed.">
          Every project below is live. Open the demo, then read the code.
        </SectionHeading>
        <div className="space-y-28">
          {featured.map((p, i) => <Featured key={p.slug} p={p} i={i} />)}
        </div>

        <Reveal className="mt-28">
          <h3 className="mb-6 font-display text-3xl font-extrabold">More builds</h3>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((m) => (
              <li key={m.name} className="group flex flex-col rounded-3xl border border-ink/10 bg-paper p-6 transition hover:-translate-y-1.5 hover:shadow-xl">
                <h4 className="font-display text-xl font-bold">{m.name}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{m.text}</p>
                <div className="mt-5 flex gap-4 text-sm font-bold">
                  <a href={m.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">Live <ArrowUpRight size={14} aria-hidden="true" /></a>
                  <a href={m.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline"><Github size={14} aria-hidden="true" /> Code</a>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
