"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { SITES, WORK, type WorkItem } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

// Bento spans on large screens: a wide card, then a row of three, then a wide pair.
const SPAN: Record<string, string> = {
  reign: "lg:col-span-7",
  eis: "lg:col-span-5",
  milele: "lg:col-span-4",
  victoria: "lg:col-span-4",
  curbside: "lg:col-span-4",
  bes: "lg:col-span-5",
};

function Card({ w, i }: { w: WorkItem; i: number }) {
  const ref = useRef<HTMLElement>(null);

  // Gentle 3D tilt plus the cursor spotlight (the .spot class reads --mx/--my).
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 5}deg)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const wide = w.id === "reign" || w.id === "eis" || w.id === "bes";

  return (
    <motion.article
      id={`work-${w.id}`}
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}
      style={{ ["--accent" as string]: w.accent }}
      className={`spot group relative flex scroll-mt-24 flex-col overflow-hidden rounded-[22px] border border-white/[.07] bg-ink-2 transition-[transform,border-color] duration-300 ease-out will-change-transform hover:border-white/15 ${SPAN[w.id] ?? "lg:col-span-4"}`}
    >
      <div className={`relative overflow-hidden ${wide ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        {w.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={w.image}
            alt={`${w.name} screen`}
            loading="lazy"
            className="h-full w-full object-cover object-top opacity-90 transition duration-700 ease-out group-hover:scale-[1.035] group-hover:opacity-100"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(600px 300px at 50% 110%, color-mix(in oklab, var(--accent) 35%, transparent), transparent 70%)" }}
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[.18em] text-paper/80 backdrop-blur">
          {w.kind}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[clamp(28px,2.6vw,38px)] leading-none text-paper">{w.name}</h3>
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: w.accent, boxShadow: `0 0 18px ${w.accent}` }} aria-hidden />
        </div>
        <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-mute">{w.line}</p>
        <ul className="mt-5 space-y-2">
          {w.points.map((p) => (
            <li key={p} className="flex gap-3 text-[13.5px] text-paper/80">
              <span className="mt-[9px] h-px w-3 shrink-0 bg-gold" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          {w.href ? (
            <a
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13.5px] text-gold transition hover:text-gold-hi"
            >
              {w.linkLabel ?? "Visit"}
              <span aria-hidden className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[.18em] text-dim">Built by Mindful Measures</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative scroll-mt-16 py-28 md:py-40" aria-labelledby="work-title">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">02 · The work</p>
            <h2 id="work-title" className="font-display text-[clamp(40px,5.4vw,80px)] leading-[0.98] tracking-[-0.015em] text-paper">
              We built the software to run the loop. <span className="italic text-gold-grad">Now it runs other businesses too.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[16px] leading-relaxed text-mute lg:col-span-5 lg:justify-self-end">
            Mindful Measures is our in-house software company. Every product below started as something one of our own companies
            needed, and every one is designed, engineered and filmed by our team.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {WORK.map((w, i) => (
            <Card key={w.id} w={w} i={i} />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-gold/25 bg-[radial-gradient(700px_380px_at_100%_0%,rgba(201,164,106,.18),transparent_65%)] p-7 md:col-span-2 md:p-10 lg:col-span-7"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/knot.png" alt="" className="pointer-events-none absolute -right-10 -top-10 w-56 rotate-12 opacity-[.08]" />
            <p className="eyebrow">Your turn</p>
            <div>
              <h3 className="mt-8 max-w-[560px] font-display text-[clamp(30px,3.2vw,48px)] leading-[1.02] text-paper">
                Have a system your business is missing?
              </h3>
              <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-mute">
                Platforms, AI staff, websites and the films that sell them. Mindful Measures builds for any business, not only ours.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="rounded-full bg-gold px-6 py-3 text-[14.5px] font-medium text-ink transition hover:bg-gold-hi">
                  Start a project
                </Link>
                <a
                  href="https://mindfulmeasuresinc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-6 py-3 text-[14.5px] text-paper transition hover:border-gold/60"
                >
                  mindfulmeasuresinc.com ↗
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Websites rail */}
        <div className="mt-24">
          <div className="flex items-end justify-between gap-6">
            <h3 className="font-display text-[clamp(26px,2.4vw,36px)] leading-none text-paper">Websites we designed and built</h3>
            <span className="hidden font-mono text-[11px] uppercase tracking-[.2em] text-dim md:block">Scroll →</span>
          </div>
          <div className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 md:scroll-px-8 [scrollbar-width:thin] md:-mx-8 md:px-8" data-lenis-prevent-horizontal>
            {SITES.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-[78vw] shrink-0 snap-start sm:w-[420px]"
              >
                <div className="overflow-hidden rounded-[16px] border border-white/[.07] bg-ink-2">
                  <div className="flex items-center gap-1.5 border-b border-white/[.06] px-3 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="ml-3 truncate font-mono text-[10.5px] text-dim">{s.href.replace(/^https?:\/\//, "")}</span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={`${s.name} website`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[14px]">
                  <span className="text-paper">{s.name}</span>
                  <span className="text-gold opacity-0 transition group-hover:opacity-100" aria-hidden>
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
