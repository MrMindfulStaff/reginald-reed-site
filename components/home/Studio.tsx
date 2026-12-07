"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CRAFT, FILMS } from "@/lib/site";
import { useWebGLSupport } from "@/lib/useWebGLSupport";
import { useReducedMotion } from "@/lib/useReducedMotion";

const MedallionStage = dynamic(() => import("@/components/three/MedallionStage"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

/** Mounts the 3D stage only once the section is close, so its 12 MB model never loads for people who never scroll here. */
function useNear<T extends HTMLElement>(margin = "600px") {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin, near]);
  return [ref, near] as const;
}

function Film({ f, i }: { f: (typeof FILMS)[number]; i: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = video.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    setPlaying(false);
  };

  // On touch screens there is no hover: play while the card is mostly in view.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (e.intersectionRatio > 0.6 ? play() : stop()), { threshold: [0, 0.6, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={card}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease, delay: (i % 2) * 0.08 }}
      className="group"
      onPointerEnter={(e) => e.pointerType === "mouse" && play()}
      onPointerLeave={(e) => e.pointerType === "mouse" && stop()}
    >
      <div className="relative overflow-hidden rounded-[18px] border border-white/[.07] bg-ink-2">
        <video
          ref={video}
          src={f.teaser}
          poster={f.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${f.title}, a short silent clip`}
          className="aspect-video w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[.2em] text-gold">{f.for}</p>
            <p className="mt-1 font-display text-[clamp(24px,2.2vw,32px)] italic leading-none text-paper">{f.title}</p>
          </div>
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-ink/50 text-[12px] text-paper backdrop-blur transition ${playing ? "opacity-0" : "opacity-100"}`}
            aria-hidden
          >
            ▶
          </span>
        </div>
      </div>
      <p className="mt-3 max-w-[520px] text-[14px] leading-relaxed text-mute">{f.line}</p>
    </motion.div>
  );
}

export default function Studio() {
  // Phones get the still crest: the medallion model is 12 MB, too heavy for a phone connection.
  const webgl = useWebGLSupport(768);
  const reduced = useReducedMotion();
  const [stageRef, near] = useNear<HTMLDivElement>();

  return (
    <section id="studio" className="relative scroll-mt-16 overflow-hidden border-t border-white/[.06] bg-ink-2/40 py-28 md:py-40" aria-labelledby="studio-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_600px_at_20%_20%,rgba(201,164,106,.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:order-2">
            <p className="eyebrow mb-5">03 · The studio</p>
            <h2 id="studio-title" className="font-display text-[clamp(40px,5.4vw,80px)] leading-[0.98] tracking-[-0.015em] text-paper">
              The craft <span className="italic text-gold-grad">is the proof.</span>
            </h2>
            <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-mute">
              This site is part of the portfolio. The knot at the top and the medallion here are rendered live in your browser. The
              films below were written, voiced, scored and cut in our own studio.
            </p>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-white/[.07] bg-white/[.06] sm:grid-cols-2">
              {CRAFT.map((c) => (
                <div key={c.k} className="bg-ink p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[.2em] text-gold">{c.k}</dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-paper/80">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div ref={stageRef} className="relative lg:col-span-6 lg:order-1">
            <div className="relative mx-auto aspect-square w-full max-w-[620px]">
              <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(201,164,106,.16),transparent_65%)]" />
              {webgl && !reduced && near ? (
                <MedallionStage className="absolute inset-0 cursor-grab active:cursor-grabbing" />
              ) : webgl === null ? null : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/images/hr-crest.jpg" alt="The House Reed crest" className="absolute inset-[18%] h-[64%] w-[64%] rounded-full object-cover opacity-90" />
              )}
            </div>
            <p className="mt-2 text-center font-mono text-[10.5px] uppercase tracking-[.25em] text-dim">
              The House Reed medallion · drag to turn it
            </p>
          </div>
        </div>

        <div className="mt-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="font-display text-[clamp(30px,3.2vw,48px)] leading-none text-paper">
              Story films, <span className="italic text-gold-grad">made in-house</span>
            </h3>
            <p className="max-w-[420px] text-[14.5px] leading-relaxed text-mute">
              Every ad we make is a story: someone who wants something, something in the way, and the turn. Hover to play a few
              seconds.
            </p>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {FILMS.map((f, i) => (
              <Film key={f.id} f={f} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
