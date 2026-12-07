"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PERSON } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

const WAYS = [
  { k: "Build", v: "A platform, AI staff, a website or a film for your business, through Mindful Measures." },
  { k: "Speak", v: "Systems design, workforce, and AI as human infrastructure, for your event or team." },
  { k: "Partner", v: "Employers, funders and cities working on the same gaps we close." },
];

export default function Closing() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44" aria-labelledby="closing-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_50%_100%,rgba(201,164,106,.16),transparent_65%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/knot.png" alt="" className="pointer-events-none absolute left-1/2 top-1/2 w-[640px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.05]" />
      <div className="relative mx-auto max-w-[1100px] px-5 text-center md:px-8">
        <motion.h2
          id="closing-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease }}
          className="font-display text-[clamp(46px,7vw,112px)] leading-[0.95] tracking-[-0.02em] text-paper"
        >
          Let’s close <span className="italic text-gold-grad">a loop together.</span>
        </motion.h2>
        <div className="mx-auto mt-14 grid max-w-[980px] gap-px overflow-hidden rounded-[20px] border border-white/[.07] bg-white/[.06] text-left md:grid-cols-3">
          {WAYS.map((w) => (
            <div key={w.k} className="bg-ink p-6">
              <p className="font-display text-[26px] italic leading-none text-gold-hi">{w.k}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-mute">{w.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="rounded-full bg-gold px-7 py-3.5 text-[15px] font-medium text-ink transition hover:bg-gold-hi">
            Send me a message
          </Link>
          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-7 py-3.5 text-[15px] text-paper transition hover:border-gold/60"
          >
            Connect on LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
