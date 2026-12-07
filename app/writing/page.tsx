"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "@/components/site/PageHero";
import { PERSON, WRITING } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export default function WritingPage() {
  const tags = useMemo(() => ["All", ...Array.from(new Set(WRITING.flatMap((w) => w.tags)))], []);
  const [tag, setTag] = useState("All");
  const list = tag === "All" ? WRITING : WRITING.filter((w) => w.tags.includes(tag));

  return (
    <>
      <PageHero
        eyebrow="Writing"
        title="How the system"
        accent="actually works."
        lede={<p>Essays on workforce, Milwaukee, AI and the economics of building a closed loop. Published on LinkedIn since 2016.</p>}
      />

      <section className="pb-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                aria-pressed={tag === t}
                className={`rounded-full border px-4 py-2 text-[13px] transition ${
                  tag === t ? "border-gold bg-gold text-ink" : "border-white/12 text-paper/80 hover:border-gold/50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <ul className="mt-12 border-t border-white/[.07]">
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((w, i) => (
                <motion.li
                  key={w.href}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease, delay: i * 0.03 }}
                  className="border-b border-white/[.07]"
                >
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[.2em] text-dim md:col-span-2">{w.date}</span>
                    <span className="font-display text-[clamp(24px,2.6vw,38px)] leading-[1.08] text-paper transition group-hover:text-gold-hi md:col-span-7">
                      {w.title}
                    </span>
                    <span className="flex items-center gap-3 text-[13px] text-mute md:col-span-3 md:justify-end">
                      {w.tags.join(" · ")} · {w.read}
                      <span aria-hidden className="text-gold transition group-hover:translate-x-1">
                        ↗
                      </span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <p className="mt-12 text-[14.5px] text-mute">
            New essays go up on{" "}
            <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-hi">
              LinkedIn
            </a>{" "}
            first.
          </p>
        </div>
      </section>
    </>
  );
}
