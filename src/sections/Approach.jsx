import { Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { strengths, learning } from '../data/profile'

export default function Approach() {
  return (
    <section id="approach" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="05" eyebrow="What I bring" title="Engineering strengths a team can rely on." />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <li className={`h-full rounded-[28px] p-7 ${i % 4 === 1 ? 'bg-ink text-paper' : 'border border-ink/10 bg-white/70'}`}>
                <span aria-hidden="true" className="mb-5 block h-2 w-14 rounded-full" style={{ background: s.color }} />
                <h3 className="font-display text-2xl font-bold leading-tight">{s.title}</h3>
                <p className={`mt-3 leading-relaxed ${i % 4 === 1 ? 'text-paper/75' : 'text-ink/70'}`}>{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20">
          <div className="rounded-[32px] border-2 border-dashed border-ink/25 p-7 sm:p-10">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink/60"><Sparkles size={15} aria-hidden="true" /> Learning and growth · not yet professional experience</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Currently levelling up in modern React.</h3>
            <p className="mt-3 max-w-2xl text-ink/70">The next step in my 2027 plan is moving deeper into the Next.js ecosystem and stricter, safer front-end code.</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {learning.map((l) => <li key={l} className="rounded-full border-2 border-dashed border-teal/70 bg-teal/10 px-4 py-2 text-sm font-bold text-ink">{l}</li>)}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
