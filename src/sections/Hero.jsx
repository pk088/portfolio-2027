import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { profile } from "../data/profile";
import Magnetic from "../components/Magnetic";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const word = {
  hidden: { y: "115%" },
  show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const fade = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  { n: "3+", l: "years of React" },
  { n: "9", l: "live projects" },
  { n: "2", l: "engineering teams" },
];

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const cardX = useTransform(smx, [-0.5, 0.5], [-18, 18]);
  const cardY = useTransform(smy, [-0.5, 0.5], [-14, 14]);
  const orbX = useTransform(smx, [-0.5, 0.5], [26, -26]);
  const orbY = useTransform(smy, [-0.5, 0.5], [20, -20]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:pt-36"
    >
      {/* layered background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-[420px] w-[420px] animate-drift rounded-full bg-sun/50 blur-3xl" />
        <div className="absolute right-[-120px] top-40 h-[460px] w-[460px] animate-drift rounded-full bg-sky/25 blur-3xl [animation-delay:-5s]" />
        <div className="absolute bottom-[-140px] left-1/3 h-[380px] w-[380px] animate-drift rounded-full bg-coral/25 blur-3xl [animation-delay:-9s]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(21,25,43,.18) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at 30% 40%, black, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 30% 40%, black, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={fade}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            Open to opportunities in 2027
          </motion.p>

          <h1
            className="font-display font-extrabold leading-[0.92] tracking-[-0.04em]"
            style={{ fontSize: "clamp(3.6rem, 12.5vw, 8.2rem)" }}
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span variants={word} className="inline-block">
                Prajwal
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span
                variants={word}
                className="grad-text inline-block animate-shimmer"
              >
                Kharat
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fade}
            className="mt-6 font-display text-xl font-bold sm:text-2xl"
          >
            {profile.title}
          </motion.p>
          <motion.p
            variants={fade}
            className="mt-4 max-w-xl text-lg leading-relaxed text-ink/75"
          >
            Frontend-focused developer with 3+ years of experience building
            responsive, SEO-friendly web apps. I turn designs into reusable
            React components, wire up fast APIs and ship AI-powered features.
          </motion.p>

          <motion.div
            variants={fade}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-paper shadow-xl transition hover:bg-ink/90"
              >
                Explore My Work <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-[14px] font-bold transition hover:bg-ink hover:text-paper"
              >
                <Download size={18} aria-hidden="true" /> Download Resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={fade}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="glass grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-1"
            >
              <Github size={19} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="glass grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-1"
            >
              <Linkedin size={19} />
            </a>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-ink/65">
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>

          <motion.dl variants={fade} className="mt-12 flex gap-8 sm:gap-12">
            {stats.map((s) => (
              <div key={s.l}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-4xl font-extrabold">
                  {s.n}
                  <span className="block font-body text-sm font-medium text-ink/60">
                    {s.l}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* interactive visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[420px] w-full max-w-[460px] sm:h-[480px]"
          aria-hidden="true"
        >
          <motion.div
            style={{ x: orbX, y: orbY }}
            className="absolute inset-6 rounded-[44%_56%_52%_48%/48%_44%_56%_52%] bg-gradient-to-br from-coral via-sun to-teal opacity-90"
          />
          <motion.div
            style={{ x: orbX, y: orbY }}
            className="absolute right-0 top-2 h-24 w-24 rounded-full border-[10px] border-sky/80"
          />
          <motion.div
            style={{ x: cardX, y: cardY }}
            className="absolute left-0 right-0 top-1/2 -translate-y-1/2 sm:left-2 sm:right-2"
          >
            <div className="glass animate-float-slow rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-coral" />
                <span className="h-3 w-3 rounded-full bg-sun" />
                <span className="h-3 w-3 rounded-full bg-teal" />
                <span className="ml-3 font-mono text-[11px] text-ink/50">
                  developer.js
                </span>
              </div>
              <pre className="overflow-hidden font-mono text-[12.5px] leading-6 sm:text-[13.5px]">
                <code>
                  <span className="text-sky">const</span>{" "}
                  <span className="text-coral">developer</span> = {"{"}
                  {"\n"}
                  {"  "}name:{" "}
                  <span className="text-teal">"Prajwal Kharat"</span>,{"\n"}
                  {"  "}role:{" "}
                  <span className="text-teal">"React.js Developer"</span>,{"\n"}
                  {"  "}experience:{" "}
                  <span className="text-teal">"3+ years"</span>,{"\n"}
                  {"  "}stack: [<span className="text-teal">"React"</span>,{" "}
                  <span className="text-teal">"Redux"</span>,{" "}
                  <span className="text-teal">"Node"</span>],{"\n"}
                  {"  "}openTo: <span className="text-teal">"2027 roles"</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </motion.div>
          <span className="glass absolute -left-1 top-6 animate-float rounded-2xl px-4 py-2 font-mono text-sm font-medium sm:left-[-18px]">
            &lt;React /&gt;
          </span>
          <span className="glass absolute bottom-10 right-0 animate-float-slow rounded-2xl px-4 py-2 font-mono text-sm font-medium [animation-delay:-3s] sm:right-[-10px]">
            useState()
          </span>
          <span className="glass absolute -bottom-5 left-8 animate-float rounded-2xl px-4 py-2 font-mono text-sm font-medium [animation-delay:-2s]">
            REST · SEO
          </span>
        </motion.div>
      </div>
    </section>
  );
}
