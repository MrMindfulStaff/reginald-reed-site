"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { STATIONS } from "@/lib/site";

const N = STATIONS.length;
const SIZE = 560;
const C = SIZE / 2;
const RAD = 214;
const ang = (i: number) => -Math.PI / 2 + (i / N) * Math.PI * 2; // start at the top, clockwise
const pt = (a: number, r = RAD) => [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;

function Ring({ progress, active }: { progress: import("framer-motion").MotionValue<number>; active: number }) {
  const circ = 2 * Math.PI * RAD;
  const dash = useTransform(progress, (p) => `${Math.max(0.001, p) * circ} ${circ}`);
  const cx = useTransform(progress, (p) => pt(-Math.PI / 2 + p * Math.PI * 2)[0]);
  const cy = useTransform(progress, (p) => pt(-Math.PI / 2 + p * Math.PI * 2)[1]);
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-auto w-full max-w-[560px]" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f2dcb0" />
          <stop offset=".5" stopColor="#c9a46a" />
          <stop offset="1" stopColor="#947e61" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffe7b8" stopOpacity="1" />
          <stop offset=".35" stopColor="#e8cf9f" stopOpacity=".55" />
          <stop offset="1" stopColor="#c9a46a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={RAD + 34} fill="none" stroke="rgba(255,255,255,.04)" />
      <circle cx={C} cy={C} r={RAD} fill="none" stroke="rgba(201,164,106,.18)" strokeWidth="1.5" strokeDasharray="2 7" />
      <motion.circle
        cx={C}
        cy={C}
        r={RAD}
        fill="none"
        stroke="url(#lg)"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ strokeDasharray: dash }}
        transform={`rotate(-90 ${C} ${C})`}
      />
      {STATIONS.map((s, i) => {
        const [x, y] = pt(ang(i));
        const [lx, ly] = pt(ang(i), RAD + 46);
        const on = i <= active;
        return (
          <g key={s.id}>
            <circle cx={x} cy={y} r={i === active ? 9 : 6} fill={on ? "#c9a46a" : "#1a1722"} stroke="#c9a46a" strokeOpacity={on ? 1 : 0.45} strokeWidth="1.5" style={{ transition: "all .5s" }} />
            <text
              x={lx}
              y={ly}
              textAnchor={Math.abs(lx - C) < 8 ? "middle" : lx > C ? "start" : "end"}
              dominantBaseline="middle"
              className="font-mono"
              fontSize="12"
              letterSpacing="2.4"
              fill={i === active ? "#e8cf9f" : "rgba(244,239,230,.38)"}
              style={{ transition: "fill .5s" }}
            >
              {s.verb.toUpperCase()}
            </text>
          </g>
        );
      })}
      <motion.circle cx={cx} cy={cy} r="26" fill="url(#glow)" />
      <motion.circle cx={cx} cy={cy} r="4.5" fill="#fff4dc" />
      <text x={C} y={C - 16} textAnchor="middle" className="font-mono" fontSize="11" letterSpacing="3" fill="rgba(201,164,106,.8)">
        {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
      </text>
      <text x={C} y={C + 28} textAnchor="middle" fontSize="54" fontStyle="italic" fill="#f4efe6" style={{ fontFamily: "var(--font-display)" }}>
        {STATIONS[active].verb}
      </text>
    </svg>
  );
}

function Panel({ i }: { i: number }) {
  const s = STATIONS[i];
  return (
    <motion.div
      key={s.id}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <p className="eyebrow mb-5">{s.entity}</p>
      <h3 className="font-display text-[clamp(54px,6.4vw,104px)] italic leading-[0.92] text-paper">{s.verb}.</h3>
      <p className="mt-6 max-w-[470px] text-[clamp(17px,1.45vw,21px)] leading-relaxed text-mute">{s.line}</p>
      {s.proof && (
        <p className="mt-7 inline-flex w-fit items-center gap-3 rounded-full border border-gold/30 bg-gold/[.07] px-4 py-2 text-[13.5px] text-gold-hi">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {s.proof}
        </p>
      )}
      {s.links && (
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {s.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[14px] text-paper underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold">
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function Loop() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useTransform(scrollYProgress, [0, 0.96], [0, 1], { clamp: true });
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, "change", (p) => setActive(Math.min(N - 1, Math.floor(p * N * 0.999))));

  return (
    <section id="loop" aria-labelledby="loop-title" className="relative">
      <div className="mx-auto max-w-[1400px] px-5 pt-28 md:px-8 md:pt-36">
        <p className="eyebrow mb-5">01 · The loop</p>
        <h2 id="loop-title" className="max-w-[900px] font-display text-[clamp(40px,5.4vw,80px)] leading-[0.98] text-paper">
          One program can’t solve poverty. <span className="italic text-gold-grad">So we built the whole loop.</span>
        </h2>
        <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-mute">
          Twenty-three years in the trades taught me that a single program can’t hold. People fall through more than one gap. Each company
          closes one, and each one feeds the next.
        </p>
      </div>

      {/* desktop: pinned ring driven by scroll */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${N * 70 + 60}vh` }}>
        {STATIONS.map((s, i) => (
          <span key={s.id} id={`loop-${s.id}`} className="absolute left-0" style={{ top: `${(i / N) * (N * 70)}vh` }} aria-hidden />
        ))}
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-[1.05fr_1fr] items-center gap-10 px-8">
            <div className="flex justify-center">
              <Ring progress={progress} active={active} />
            </div>
            <div className="relative h-[460px]">
              <AnimatePresence mode="wait">
                <Panel i={active} key={active} />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* phones and tablets: the same loop as a stack */}
      <ol className="mx-auto mt-12 max-w-[760px] space-y-4 px-5 pb-24 lg:hidden">
        {STATIONS.map((s, i) => (
          <motion.li
            key={s.id}
            id={`loop-m-${s.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl border border-white/[.07] bg-ink-2 p-6"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-[44px] italic leading-none text-paper">{s.verb}.</span>
              <span className="font-mono text-[11px] tracking-[.2em] text-gold">
                {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
              </span>
            </div>
            <p className="eyebrow mt-3">{s.entity}</p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-mute">{s.line}</p>
            {s.proof && <p className="mt-4 text-[13.5px] text-gold-hi">● {s.proof}</p>}
            {s.links && (
              <div className="mt-3 flex flex-wrap gap-x-5">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[13.5px] text-paper underline decoration-gold/40 underline-offset-4">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </motion.li>
        ))}
        <li className="pt-2 text-center font-mono text-[11px] uppercase tracking-[.25em] text-gold/80">↺ and the loop closes</li>
      </ol>
    </section>
  );
}
