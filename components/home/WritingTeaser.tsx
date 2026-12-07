"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { WRITING } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export default function WritingTeaser() {
  const [lead, ...rest] = WRITING;
  const more = rest.slice(0, 3);

  return (
    <section id="writing" className="relative scroll-mt-16 border-t border-white/[.06] py-28 md:py-36" aria-labelledby="writing-title">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">05 · Writing</p>
            <h2 id="writing-title" className="font-display text-[clamp(40px,5vw,74px)] leading-[0.98] tracking-[-0.015em] text-paper">
              How the system <span className="italic text-gold-grad">actually works.</span>
            </h2>
          </div>
          <Link href="/writing" className="text-[14.5px] text-gold transition hover:text-gold-hi">
            All writing →
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <motion.a
            href={lead.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, ease }}
            className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] border border-gold/25 bg-[radial-gradient(700px_420px_at_0%_100%,rgba(201,164,106,.16),transparent_65%)] p-7 md:p-10 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[.2em] text-gold">
              <span>Featured essay</span>
              <span className="text-dim">·</span>
              <span className="text-dim">
                {lead.date} · {lead.read}
              </span>
            </div>
            <h3 className="mt-10 font-display text-[clamp(28px,3vw,46px)] leading-[1.04] text-paper transition group-hover:text-gold-hi">
              {lead.title}
            </h3>
            <span className="mt-8 inline-flex items-center gap-2 text-[14px] text-paper/80">
              Read on LinkedIn <span aria-hidden className="transition group-hover:translate-x-1">↗</span>
            </span>
          </motion.a>

          <ul className="flex flex-col divide-y divide-white/[.06] border-y border-white/[.06] lg:col-span-5">
            {more.map((w, i) => (
              <motion.li
                key={w.href}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.07 }}
                className="flex-1"
              >
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col justify-center gap-2 py-6">
                  <span className="font-mono text-[10.5px] uppercase tracking-[.2em] text-dim">
                    {w.date} · {w.tags.join(" · ")}
                  </span>
                  <span className="text-[18px] leading-snug text-paper transition group-hover:text-gold-hi">{w.title}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
