"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PRESS, RECORD } from "@/lib/site";

function Counter({ to, decimals = 0, prefix = "", suffix = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let raf = 0;
    const t0 = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const k = Math.min((t - t0) / dur, 1);
      setV(to * (1 - Math.pow(1 - k, 4)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Record() {
  const outlets = Array.from(new Set(PRESS.map((p) => p.outlet)));
  return (
    <section className="relative border-y border-white/[.06] bg-ink-2/60" aria-label="The record">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px overflow-hidden lg:grid-cols-4">
        {RECORD.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="px-5 py-10 md:px-8 md:py-14"
          >
            <div className="font-display text-[clamp(44px,5.6vw,84px)] leading-none text-gold-grad">
              <Counter to={r.value} decimals={r.decimals} prefix={r.prefix} suffix={r.suffix} />
            </div>
            <p className="mt-3 max-w-[260px] text-[13.5px] leading-snug text-mute">{r.label}</p>
          </motion.div>
        ))}
      </div>
      <div className="relative overflow-hidden border-t border-white/[.06] py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="marquee items-center gap-12 pr-12">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-12" aria-hidden={k === 1}>
              <span className="eyebrow whitespace-nowrap text-dim">As covered by</span>
              {outlets.map((o) => (
                <span key={o + k} className="whitespace-nowrap font-display text-[24px] italic text-paper/55">
                  {o}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
