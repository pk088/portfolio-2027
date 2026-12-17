import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { skillGroups } from '../data/profile'

export default function Skills() {
  return (
    <section id="skills" className="relative bg-cream/60 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" eyebrow="Technical skills" title="The toolkit I build with." >
          Grouped by what each tool does for the product, no made-up percentages.
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.08}>
              <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="relative h-full overflow-hidden rounded-[28px] border border-ink/10 bg-paper p-6 shadow-[0_20px_40px_-28px_rgba(21,25,43,.4)]">
                <span aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl" style={{ background: g.color }} />
                <h3 className="relative mb-5 flex items-center gap-3 font-display text-xl font-bold">
                  <span className="h-3 w-8 rounded-full" style={{ background: g.color }} /> {g.title}
                </h3>
                <ul className="relative flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
