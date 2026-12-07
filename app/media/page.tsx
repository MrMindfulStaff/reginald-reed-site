"use client";

import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { TALKS } from "@/lib/site";

const awards = [
  {
    name: "40 Under 40",
    org: "Milwaukee Business Journal",
    year: "2019",
    description:
      "Recognized as one of Milwaukee's top young leaders making a difference in business and community.",
    url: "https://wtmj.com/news/2019/01/10/mbjs-40-under-40-reginald-reed-jr/",
    color: "text-amber-400",
    borderColor: "border-amber-400/30",
  },
  {
    name: "Power Broker",
    org: "Milwaukee Business Journal",
    year: "2019",
    description: "Named a Power Broker by the Milwaukee Business Journal.",
    url: "",
    color: "",
    borderColor: "",
  },
  {
    name: "Future 50",
    org: "BizTimes Milwaukee / MMAC",
    year: "2019",
    description:
      "Mindful Staffing Solutions named one of the fastest-growing companies in southeastern Wisconsin. 1st-Year Winner.",
    url: "https://biztimes.com/mindful-staffing-solutions-llc/",
    color: "text-emerald-400",
    borderColor: "border-emerald-400/30",
  },
  {
    name: "Wisconsin Job Honor Award",
    org: "America's Job Honor Awards",
    year: "2016",
    description:
      "Honoring Wisconsinites who have overcome significant barriers to employment and built careers that uplift their communities.",
    url: "https://www.jobhonor.org/news-wisconsin",
    color: "text-sky-400",
    borderColor: "border-sky-400/30",
  },
];

const nationalMedia = [
  {
    title: "Milwaukee Program Bypasses Banks To Help People Get Into Homes",
    source: "NPR",
    sourceTag: "National Radio",
    date: "August 2021",
    description:
      "National coverage of the rent-to-own housing program where trainees renovate blighted city-owned homes and families purchase at 60% of market value — bypassing traditional banks entirely.",
    url: "https://www.npr.org/2021/08/19/1029173990/milwaukee-program-bypasses-banks-to-help-people-get-into-homes",
    accent: "bg-red-500",
  },
  {
    title:
      "Buying Power: Milwaukee Entrepreneur Helping Build A Path To Homeownership",
    source: "Wisconsin Public Radio",
    sourceTag: "Public Radio",
    date: "August 2021",
    description:
      "Radio feature on building a path to homeownership on Milwaukee's north side — rehabbing and building homes in the 53206 ZIP code, including new construction, townhomes, and transitional living.",
    url: "https://www.wpr.org/diversity-and-inclusion/buying-power-milwaukee-entrepreneur-helping-build-path-homeownership-citys-north-side",
    accent: "bg-blue-500",
  },
];

const localMedia = [
  {
    title:
      "NNS Spotlight: Reggie Reed Wanted to Help the Community. His Solution Was an Employment Agency.",
    source: "Milwaukee Neighborhood News Service",
    sourceTag: "NNS",
    date: "May 2019",
    description:
      "In-depth profile on growing up in 53206 and creating Mindful Staffing Solutions to connect people to real job opportunities.",
    url: "https://milwaukeenns.org/2019/05/23/nns-spotlight-reggie-reed-wanted-to-help-the-community-his-solution-was-an-employment-agency/",
    accent: "bg-gold",
  },
  {
    title: "Local Entrepreneur Building North Side Homeownership",
    source: "Urban Milwaukee",
    sourceTag: "Urban MKE",
    date: "August 2021",
    description:
      "Coverage of the rent-to-own homeownership model and its impact on Milwaukee's north side neighborhoods.",
    url: "https://urbanmilwaukee.com/2021/08/19/local-entrepreneur-building-north-side-homeownership/",
    accent: "bg-emerald-500",
  },
  {
    title:
      "Reggie Reed Wanted to Help the Community; His Solution Was an Employment Agency",
    source: "OnMilwaukee",
    sourceTag: "OnMKE",
    date: "May 2019",
    description:
      "Syndicated feature reaching broader Milwaukee audiences on the founding story of Mindful Staffing Solutions.",
    url: "https://onmilwaukee.com/articles/nns-reggie-reed-employment-agency",
    accent: "bg-orange-500",
  },
  {
    title: "Milwaukee Staffing, Training Firm Relocating to Park Place",
    source: "BizTimes Milwaukee",
    sourceTag: "BizTimes",
    date: "2020",
    description:
      "Mindful Staffing Solutions signs lease for 32,300 sq ft at Park Place — signaling major growth in workforce training capacity.",
    url: "https://biztimes.com/milwaukee-staffing-training-firm-relocating-to-park-place-office-building/",
    accent: "bg-violet-500",
  },
  {
    title: "Milwaukee Entrepreneur Plans to Launch Tech Company",
    source: "Wisconsin Technology Council / MBJ",
    sourceTag: "WI Tech",
    date: "~2019",
    description:
      "Coverage of the launch of Mindful Measures and the Real Time Resume platform — cloud-based metrics on job skill levels for employers.",
    url: "https://web.archive.org/web/20240714194800/https://wisconsintechnologycouncil.com/milwaukee-business-journal-milwaukee-entrepreneur-plans-to-launch-tech-company/",
    accent: "bg-cyan-500",
  },
  {
    title: '"Mindful Group" quiere cambiar el Mundo',
    source: "Spanish Journal Network",
    sourceTag: "Spanish Journal",
    date: "",
    description:
      "Spanish-language coverage of The Mindful Group's mission — addressing transportation, housing, childcare, and minority business development in underserved communities.",
    url: "https://www.spanishjournal.com/mindful-group-quiere-cambiar-el-mundo/",
    accent: "bg-rose-500",
  },
  {
    title: "Unlocking Potential",
    source: "Metropolitan Milwaukee Association of Commerce",
    sourceTag: "MMAC",
    date: "",
    description:
      "Feature on Mindful Measures and the REIGN platform — built after discovering graduates weren't receiving fair treatment and compensation at their placements.",
    url: "https://www.mmac.org/news/unlocking-potential/",
    accent: "bg-amber-500",
  },
  {
    title: "MBJ's 40 Under 40: Reginald Reed Jr.",
    source: "WTMJ 620 AM / 103.3 FM",
    sourceTag: "WTMJ Radio",
    date: "January 2019",
    description:
      "Radio coverage of the Milwaukee Business Journal's 40 Under 40 recognition — highlighting the Mindful Staffing mission.",
    url: "https://wtmj.com/news/2019/01/10/mbjs-40-under-40-reginald-reed-jr/",
    accent: "bg-sky-500",
  },
];

const communityFeatures = [
  {
    title: "People of Action: Reginald Reed Jr.",
    source: "Rotary Club of Milwaukee",
    date: "August 2022",
    description:
      'Featured as a Rotarian with a "paradigm-shattering formula to lift Milwaukeeans" — from leaving high school in 9th grade to building an ecosystem that reverses poverty.',
    url: "https://www.facebook.com/mkerotary/photos/rotarian-reginald-reed-jr-has-a-paradigm-shattering-formula-to-lift-milwaukeeans/1009414637882819/",
  },
  {
    title: "Construction Entrepreneur from Milwaukee's North Side",
    source: "Milwaukee Journal Sentinel",
    date: "",
    description:
      "Feature on the journey from growing up on Milwaukee's north side to building a construction and workforce development enterprise.",
    url: "https://www.facebook.com/journalsentinel/posts/reginald-reed-an-entrepreneur-in-the-construction-industry-who-grew-up-on-milwau/10159866350578816/",
  },
];

export default function MediaPage() {
  const press = [...nationalMedia, ...localMedia];
  return (
    <>
      <PageHero
        eyebrow="Media"
        title="In the press,"
        accent="and on the stage."
        lede={<p>Recognition, coverage and the talks I give on systems design, workforce and AI as human infrastructure.</p>}
      />

      <section className="pb-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[.22em] text-dim">Recognition</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {awards.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.05}>
                <a
                  href={a.url || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-[20px] border border-white/[.07] bg-ink-2 p-6 transition hover:border-gold/40"
                >
                  <span className="font-mono text-[12px] text-gold">{a.year}</span>
                  <span className="mt-6 font-display text-[32px] leading-[1] text-paper transition group-hover:text-gold-hi">{a.name}</span>
                  <span className="mt-2 text-[13px] text-dim">{a.org}</span>
                  <span className="mt-4 text-[14px] leading-relaxed text-mute">{a.description}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[.06] py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <h2 className="font-display text-[clamp(36px,4.6vw,68px)] leading-[1] text-paper">
              Coverage <span className="italic text-gold-grad">since 2019</span>
            </h2>
          </Reveal>
          <ul className="mt-12 border-t border-white/[.07]">
            {press.map((p, i) => (
              <Reveal key={p.url} delay={Math.min(i, 6) * 0.03}>
                <li className="border-b border-white/[.07]">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group grid gap-3 py-7 md:grid-cols-12 md:gap-8">
                    <span className="md:col-span-3">
                      <span className="block font-display text-[22px] italic leading-none text-gold-hi">{p.source}</span>
                      {p.date && <span className="mt-2 block font-mono text-[11px] uppercase tracking-[.18em] text-dim">{p.date}</span>}
                    </span>
                    <span className="md:col-span-9">
                      <span className="block text-[clamp(18px,1.6vw,22px)] leading-snug text-paper transition group-hover:text-gold-hi">
                        {p.title} <span aria-hidden className="text-gold">↗</span>
                      </span>
                      <span className="mt-2 block max-w-[760px] text-[14.5px] leading-relaxed text-mute">{p.description}</span>
                    </span>
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>

          <p className="mt-16 font-mono text-[11px] uppercase tracking-[.22em] text-dim">In the community</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {communityFeatures.map((c) => (
              <Reveal key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-[20px] border border-white/[.07] p-6 transition hover:border-gold/40">
                  <span className="font-mono text-[11px] uppercase tracking-[.18em] text-gold">
                    {c.source}
                    {c.date && ` · ${c.date}`}
                  </span>
                  <span className="mt-3 block font-display text-[26px] leading-[1.05] text-paper transition group-hover:text-gold-hi">{c.title}</span>
                  <span className="mt-3 block text-[14px] leading-relaxed text-mute">{c.description}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[.06] bg-ink-2/40 py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">Speaking</p>
            <h2 className="font-display text-[clamp(36px,4.6vw,68px)] leading-[1] text-paper">
              Talks for rooms that <span className="italic text-gold-grad">build things.</span>
            </h2>
            <Link href="/contact" className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 text-[14.5px] font-medium text-ink transition hover:bg-gold-hi">
              Book a talk
            </Link>
          </Reveal>
          <ol className="lg:col-span-7">
            {TALKS.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.05}>
                <li className="flex gap-6 border-b border-white/[.07] py-6">
                  <span className="font-mono text-[12px] text-gold">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-[26px] leading-[1.05] text-paper">{t.title}</span>
                    <span className="mt-2 block text-[14.5px] leading-relaxed text-mute">{t.line}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
