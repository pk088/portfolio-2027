import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, children }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink/60">
        <span className="rounded-full bg-ink px-2.5 py-1 text-paper">{index}</span>
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-ink/70">{children}</p>}
    </Reveal>
  )
}
