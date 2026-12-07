"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RECOGNITION } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Founder() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} id="founder" className="relative scroll-mt-16 py-28 md:py-40" aria-labelledby="founder-title">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease }}
          className="relative lg:col-span-5"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/[.08]">
            <motion.img
              src="/images/reginald-portrait.jpg"
              alt="Reginald Reed Jr. leaning on the back of a leather chair"
              style={{ y }}
              className="absolute inset-0 h-[112%] w-full -translate-y-[6%] object-cover grayscale-[15%]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 -right-3 rounded-2xl border border-gold/30 bg-ink/90 px-5 py-4 backdrop-blur md:-right-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[.2em] text-gold">Milwaukee · 53206</p>
            <p className="mt-1 text-[13.5px] text-paper/85">Founder & CEO · Dad</p>
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">04 · The founder</p>
          <h2 id="founder-title" className="font-display text-[clamp(40px,5vw,74px)] leading-[0.98] tracking-[-0.015em] text-paper">
            No degree. No blueprint. <span className="italic text-gold-grad">A system instead.</span>
          </h2>
          <div className="mt-7 max-w-[620px] space-y-5 text-[16.5px] leading-relaxed text-mute">
            <p>
              I grew up in 53206 and spent twenty-three years in the trades. I watched good people fall through more than one gap at
              a time: no training, then no job, then no childcare, then no way to get there, then no home of their own.
            </p>
            <p>
              Programs close one gap. So I built companies that close them together, and the software that lets them run as one.
              That is the loop.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-[14.5px] text-gold transition hover:text-gold-hi"
          >
            Read the whole story <span aria-hidden>→</span>
          </Link>

          <div className="mt-14">
            <p className="font-mono text-[11px] uppercase tracking-[.22em] text-dim">Recognition</p>
            <ul className="mt-5 divide-y divide-white/[.06] border-y border-white/[.06]">
              {RECOGNITION.map((r, i) => (
                <motion.li
                  key={r.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.7, ease, delay: i * 0.06 }}
                  className="group flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="font-display text-[clamp(22px,2vw,28px)] leading-none text-paper transition group-hover:text-gold-hi">
                    {r.title}
                  </span>
                  <span className="text-right text-[13px] text-mute">
                    {r.by}
                    {r.year && <span className="ml-3 font-mono text-gold">{r.year}</span>}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
