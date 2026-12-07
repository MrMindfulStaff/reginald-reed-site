import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { RECOGNITION, RECORD, STATIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Reginald Reed Jr. grew up in Milwaukee's 53206, spent twenty-three years in the trades, and built the Mindful Companies: six companies designed as one closed loop for working people.",
};

const ARC = [
  {
    k: "53206",
    t: "Where it starts",
    v: "Born and raised in Milwaukee's 53206, one of the most incarcerated zip codes in America. No degree, no connections, no blueprint.",
  },
  {
    k: "The trades",
    t: "Twenty-three years of building",
    v: "Years on job sites taught me how things are built, and how people fall out of a system that was never built for them.",
  },
  {
    k: "Train",
    t: "The Mindful Group",
    v: "A 501(c)(3) delivering zero-tuition training for careers in healthcare and the building trades. 543+ people trained.",
  },
  {
    k: "Place",
    t: "Mindful Staffing Solutions",
    v: "Training without a job is waste, so we built the pipeline from graduation to paycheck. $65M+ in wages generated.",
  },
  {
    k: "Remove barriers",
    t: "Childcare, transport, homes",
    v: "Nana's Cozy Corner, Cozy Cruisers and our real estate work close the gaps that knock working parents out: care, a ride, a home.",
  },
  {
    k: "Power",
    t: "Mindful Measures",
    v: "Our software company. REIGN, Executive Intelligence, Milele Rose, Victoria, Curbside and the BES platform began as tools for our own companies.",
  },
  {
    k: "Now",
    t: "The loop, for anyone",
    v: "The systems that run our loop now run other businesses. The model is written down so it can be built again beyond Milwaukee.",
  },
];

const ROLES = [
  {
    k: "Systems designer",
    v: "I think in loops, not silos: organizations, economic models and workforce pipelines where the output of one part becomes the input of the next.",
  },
  {
    k: "Builder of AI systems",
    v: "Multi-agent staff, assistants that answer from an organization's own records, and the platforms they live in. Built, not bought.",
  },
  {
    k: "Community builder",
    v: "Coalitions, employer partnerships and the funding mechanisms that turn obligations into investment in the neighborhood.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Reginald Reed Jr."
        title="No degree. No blueprint."
        accent="A better system instead."
        lede={
          <p>
            I didn&apos;t study systems design at a university. I learned it inside a broken system, and decided to build a better
            one. Every company in the loop exists because I watched someone fail, not for lack of effort, but for lack of
            infrastructure.
          </p>
        }
      />

      <section className="pb-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/[.08] lg:sticky lg:top-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/reginald-portrait.jpg" alt="Reginald Reed Jr." className="h-full w-full object-cover grayscale-[15%]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[.2em] text-gold">Founder & CEO · The Mindful Companies</p>
                <p className="mt-1 text-[14px] text-paper/85">Milwaukee, Wisconsin · Dad</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[.22em] text-dim">The arc</p>
            <ol className="relative mt-8 border-l border-gold/25">
              {ARC.map((a, i) => (
                <li key={a.k} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
                  <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-gold shadow-[0_0_16px_rgba(201,164,106,.7)]" />
                  <Reveal delay={i * 0.03}>
                    <p className="font-mono text-[11px] uppercase tracking-[.22em] text-gold">{a.k}</p>
                    <h2 className="mt-2 font-display text-[clamp(28px,2.8vw,40px)] leading-[1.02] text-paper">{a.t}</h2>
                    <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-mute">{a.v}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[.06] bg-ink-2/50">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
          {RECORD.map((r) => (
            <div key={r.label} className="px-5 py-12 md:px-8">
              <p className="font-display text-[clamp(40px,4.6vw,68px)] leading-none text-gold-grad">
                {r.prefix}
                {r.decimals ? r.value.toFixed(r.decimals) : r.value}
                {r.suffix}
              </p>
              <p className="mt-3 max-w-[240px] text-[13.5px] leading-snug text-mute">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <p className="eyebrow mb-5">How I work</p>
            <h2 className="max-w-[900px] font-display text-[clamp(36px,4.6vw,68px)] leading-[1] text-paper">
              Three roles, <span className="italic text-gold-grad">one practice.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-white/[.07] bg-white/[.06] md:grid-cols-3">
            {ROLES.map((r, i) => (
              <Reveal key={r.k} delay={i * 0.06} className="bg-ink p-7 md:p-9">
                <p className="font-display text-[30px] italic leading-none text-gold-hi">{r.k}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-mute">{r.v}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-24 grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <blockquote className="font-display text-[clamp(32px,3.8vw,56px)] leading-[1.08] text-paper">
                <span className="text-gold">“</span>Poverty is a system. You can&apos;t defeat a system with a program.{" "}
                <span className="italic text-gold-grad">You defeat it with a better system.</span>
                <span className="text-gold">”</span>
              </blockquote>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/#loop" className="rounded-full bg-gold px-6 py-3 text-[14.5px] font-medium text-ink transition hover:bg-gold-hi">
                  Walk the loop
                </Link>
                <Link href="/research" className="rounded-full border border-white/15 px-6 py-3 text-[14.5px] text-paper transition hover:border-gold/60">
                  Read the research
                </Link>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.08}>
              <p className="font-mono text-[11px] uppercase tracking-[.22em] text-dim">Recognition</p>
              <ul className="mt-5 divide-y divide-white/[.06] border-y border-white/[.06]">
                {RECOGNITION.map((r) => (
                  <li key={r.title} className="flex items-baseline justify-between gap-6 py-4">
                    <span className="font-display text-[24px] leading-none text-paper">{r.title}</span>
                    <span className="text-right text-[13px] text-mute">
                      {r.by}
                      {r.year && <span className="ml-3 font-mono text-gold">{r.year}</span>}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13.5px] leading-relaxed text-dim">
                The six stations of the loop: {STATIONS.map((s) => s.verb).join(", ")}.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
