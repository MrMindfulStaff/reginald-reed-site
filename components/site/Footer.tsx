import Link from "next/link";
import Image from "next/image";
import { NAV, PERSON, STATIONS } from "@/lib/site";

// Left out of the footer's company list at his request (7 Dec 2026): Nana's Cozy Corner & Cozy Cruisers (care)
// and Mindful real estate (house). The Loop section on the home page still shows all six stations.
const FOOTER_HIDDEN = ["care", "house"];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[.06] bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-[clamp(28px,3vw,44px)] leading-[1.06] text-paper">
              <span className="whitespace-nowrap">Systems that close the loop</span>
              <br />
              <span className="italic text-gold">for working people.</span>
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm text-gold-hi transition hover:bg-gold hover:text-ink"
            >
              Start a project <span aria-hidden>→</span>
            </Link>
          </div>
          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2 text-[14px] text-mute">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="transition hover:text-paper">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">The companies</p>
            <ul className="space-y-2 text-[14px] text-mute">
              {STATIONS.filter((s) => !FOOTER_HIDDEN.includes(s.id)).map((s) => (
                <li key={s.id}>
                  {s.links?.[0] ? (
                    <a href={s.links[0].href} target="_blank" rel="noopener noreferrer" className="transition hover:text-paper">
                      {s.entity}
                    </a>
                  ) : (
                    <span>{s.entity}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline mt-16" />
        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-[12.5px] text-dim md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Image src="/brand/knot.png" alt="" width={20} height={20} />
            <span>
              © {new Date().getFullYear()} {PERSON.name} · {PERSON.city}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-paper">
              LinkedIn ↗
            </a>
            <span className="font-mono text-[11px] text-gold/60">Designed & built in-house by Mindful Measures</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
