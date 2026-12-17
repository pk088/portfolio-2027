import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" eyebrow="Professional experience" title="Three years of shipping React." />
        <div className="relative space-y-10">
          <span aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 hidden w-0.5 bg-gradient-to-b from-coral via-sun to-teal md:block" />
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={0.05} className="md:pl-14">
              <article className="relative rounded-[32px] border border-ink/10 bg-white/70 p-7 shadow-[0_30px_60px_-40px_rgba(21,25,43,.5)] sm:p-9">
                <span aria-hidden="true" className="absolute -left-[57px] top-9 hidden h-8 w-8 rounded-full border-[6px] border-paper md:block" style={{ background: e.color }} />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: e.color }}>{e.period}</p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight">{e.role}</h3>
                    <p className="mt-1 text-lg font-medium text-ink/70">{e.company} · {e.place}</p>
                  </div>
                  {i === 0 && <span className="rounded-full bg-ink px-4 py-1.5 font-mono text-xs text-paper">3 years</span>}
                </div>
                <ul className="mt-6 space-y-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-ink/80">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full" style={{ background: e.color }} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                  {e.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
