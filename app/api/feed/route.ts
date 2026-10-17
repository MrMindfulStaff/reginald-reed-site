import { ECOSYSTEM_ENTITIES } from "@/lib/ecosystem";
import { PLANET_MOONS, type MoonContent } from "@/lib/hubMoons";

// Public, read-only feed of what this site says, built from the same data the
// pages render, so it can't drift from the site. Reginald's Command Center
// reads it to keep his Neural Map current. Every item carries a stable slug.

export const dynamic = "force-static";

const SECTIONS: Record<number, string> = {
  1: "overview",
  2: "about",
  3: "ecosystem",
  4: "research",
  5: "media",
  6: "insights",
};

const slug = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function item(m: MoonContent) {
  return {
    slug: slug(m.short),
    title: m.title,
    type: m.type ?? null,
    tagline: m.tagline ?? null,
    description: m.description,
    metric: m.metric ?? null,
    bullets: m.bullets ?? [],
    url: m.url ?? null,
  };
}

export function GET() {
  const body = {
    site: "https://www.housereed.com",
    version: 1,
    ecosystem: ECOSYSTEM_ENTITIES.map((e) => ({
      slug: slug(e.short),
      num: e.num,
      name: e.name,
      short: e.short,
      type: e.type,
      tagline: e.tagline,
      description: e.description,
      metric: e.metric,
      url: e.url ?? null,
      feeds: e.feeds,
      receives: e.receives,
    })),
    sections: Object.fromEntries(
      Object.entries(SECTIONS).map(([idx, name]) => [name, (PLANET_MOONS[Number(idx)] ?? []).map(item)])
    ),
  };
  return Response.json(body, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
