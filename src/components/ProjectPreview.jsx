import { ExternalLink } from "lucide-react";

const shots = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

function findShot(slug) {
  const hit = Object.entries(shots).find(
    ([p]) =>
      p
        .split("/")
        .pop()
        .replace(/\.[^.]+$/, "") === slug,
  );
  return hit ? hit[1] : null;
}

export default function ProjectPreview({ project, tall = false }) {
  const { slug, name, color, tint, live } = project;
  const src = findShot(slug);

  return (
    <a
      href={live}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${name} live demo`}
      className="group relative block overflow-hidden rounded-[28px] border border-ink/10 shadow-[0_30px_60px_-30px_rgba(21,25,43,0.45)]"
      style={{ background: `linear-gradient(135deg, ${color}, ${tint})` }}
    >
      <div className={`relative p-4 sm:p-6 ${tall ? "pb-0" : ""}`}>
        <div className="overflow-hidden rounded-2xl bg-paper shadow-xl transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-[1.015]">
          <div className="flex items-center gap-1.5 border-b border-ink/10 bg-white/80 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            <span className="h-2.5 w-2.5 rounded-full bg-sun" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal" />
            <span className="ml-3 truncate rounded-full bg-ink/5 px-3 py-0.5 font-mono text-[11px] text-ink/60">
              {live.replace("https://", "")}
            </span>
          </div>
          {src ? (
            <div className="aspect-[16/10] w-full overflow-hidden bg-white">
              <img
                src={src}
                alt={`${name} application screenshot`}
                loading="lazy"
                className="h-full w-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          ) : (
            <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-cream">
              <div
                className="absolute -left-10 -top-10 h-40 w-40 rounded-full opacity-60 blur-2xl"
                style={{ background: color }}
              />
              <div
                className="absolute -bottom-12 -right-8 h-44 w-44 rounded-full opacity-60 blur-2xl"
                style={{ background: tint }}
              />
              <div className="relative text-center">
                <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {name}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink/60">
                  Live demo
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <span
        className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-ink text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <ExternalLink size={16} />
      </span>
    </a>
  );
}
