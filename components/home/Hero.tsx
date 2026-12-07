"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { useWebGLSupport } from "@/lib/useWebGLSupport";
import { useReducedMotion } from "@/lib/useReducedMotion";

const KnotScene = dynamic(() => import("@/components/three/KnotScene"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const webgl = useWebGLSupport(0);
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(1200px_700px_at_72%_45%,rgba(201,164,106,.13),transparent_60%),radial-gradient(900px_600px_at_10%_0%,rgba(35,32,42,.9),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink" />

      {webgl === null ? null : webgl && !reduced ? (
        <KnotScene className="absolute inset-x-0 top-0 -z-10 h-[58svh] lg:inset-0 lg:h-auto" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/knot-hero.webp" alt="" className="absolute left-1/2 top-[8svh] -z-10 w-[min(78vw,420px)] -translate-x-1/2 opacity-90 lg:left-auto lg:right-[6%] lg:top-1/2 lg:w-[min(46vw,620px)] lg:translate-x-0 lg:-translate-y-1/2" />
      )}

      <div className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-14 pt-[52svh] md:px-8 lg:justify-center lg:pb-10 lg:pt-28">
        <div className="max-w-[760px]">
          <motion.p
            className="eyebrow mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
          >
            Founder & CEO · The Mindful Companies · Milwaukee 53206
          </motion.p>
          <h1 id="hero-title" className="font-display text-[clamp(48px,8.2vw,124px)] leading-[0.94] tracking-[-0.02em] text-paper">
            {["Building a", "closed-loop economy", "for working people."].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 1 ? "italic text-gold-grad" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-7 max-w-[560px] text-[clamp(16px,1.35vw,19px)] leading-relaxed text-mute"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.75 }}
          >
            Training, staffing, childcare, real estate, a founders’ community, and the software that runs them.
            Six companies designed as one system, so every dollar and every person keeps moving forward.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.9 }}
          >
            <Link href="#loop" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[14.5px] font-medium text-ink transition hover:bg-gold-hi">
              Walk the loop
              <span className="transition group-hover:translate-y-0.5" aria-hidden>
                ↓
              </span>
            </Link>
            <Link href="#work" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-[14.5px] text-paper transition hover:border-gold/60">
              See the work
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-7 right-5 hidden items-center gap-3 font-mono text-[10.5px] uppercase tracking-[.25em] text-dim md:right-8 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span>Drag the knot</span>
        <span className="h-px w-10 bg-gold/50" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
