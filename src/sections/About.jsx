import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { timeline } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="About me" title="Real products, built the careful way." />
        <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6 text-lg leading-relaxed text-ink/80">
            <Reveal>
              <p className="font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                I am a frontend-focused developer who enjoys the full path from a Figma frame to a deployed, fast, findable web app.
              </p>
            </Reveal>
            <Reveal delay={0.05}><p>For over three years I have built React.js applications: translating UI/UX designs into reusable components, integrating and tuning REST APIs, and fixing the problems that only show up in real products. At Codevizor Technologies I added AI features to an existing production application and made it SEO-friendly.</p></Reveal>
            <Reveal delay={0.1}><p>I care about code that the next developer can read, interfaces that work on every screen, and pages that load quickly. That means small reusable components, sensible state management, debounced inputs and memoized renders where they matter.</p></Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-3xl border border-ink/10 bg-white/60 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/55">What makes my approach different</p>
                <p className="mt-3 text-base">I build and ship my own full applications end to end, from the React front end to deployment, so I understand how my components behave in a real product, not just in isolation.</p>
              </div>
            </Reveal>
          </div>

          <ol className="relative space-y-8 border-l-2 border-dashed border-ink/20 pl-8" aria-label="Career timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.year + t.title} delay={i * 0.06} x={20} y={0}>
                <li className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-paper" style={{ background: ['#FF5D3A', '#FFB81C', '#0FA3A3', '#3D7BFF', '#15192B'][i] }} />
                  <p className="font-mono text-xs uppercase tracking-widest text-ink/55">{t.year}</p>
                  <p className="font-display text-xl font-bold leading-snug">{t.title}</p>
                  <p className="mt-1 text-ink/70">{t.note}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
