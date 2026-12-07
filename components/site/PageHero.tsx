"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** The opening block every inner page shares: eyebrow, a large serif title with a mask reveal, and a lede. */
export default function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1000px_520px_at_80%_0%,rgba(201,164,106,.12),transparent_60%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/knot.png" alt="" className="pointer-events-none absolute -right-24 top-10 -z-10 w-[420px] rotate-12 opacity-[.05]" />
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <motion.p className="eyebrow mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          {eyebrow}
        </motion.p>
        <h1 className="max-w-[1100px] font-display text-[clamp(46px,7.4vw,112px)] leading-[0.95] tracking-[-0.02em] text-paper">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.1 }}>
              {title}
            </motion.span>
          </span>
          {accent && (
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block italic text-gold-grad" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.22 }}>
                {accent}
              </motion.span>
            </span>
          )}
        </h1>
        {lede && (
          <motion.div
            className="mt-8 max-w-[640px] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-mute"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.45 }}
          >
            {lede}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
