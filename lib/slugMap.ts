/**
 * Central SR <-> EN routing map (single source of truth).
 *
 * Used by:
 *  - the navbar language switcher (correct cross-language URL instead of a naive
 *    prefix swap that 404s when SR and EN slugs differ)
 *  - hreflang generation (alternates.languages) on bilingual pages
 *
 * Tour detail pages share their slug between SR and EN (/ture/<slug> <->
 * /en/tours/<slug>) unless the tour has an English slug in `tourEnSlugs`
 * below. The SR slug stays the tour's id everywhere in the data (tour dates,
 * booking form, calendar); only the public EN URL changes.
 */

import type { Metadata } from "next";

export const SITE_URL = "https://www.udahniavanturu.com";

/** The exact shape Next.js expects for `metadata.alternates.languages`. */
type LanguageAlternates = NonNullable<NonNullable<Metadata["alternates"]>["languages"]>;

export interface SlugPair {
  /** SR blog slug, served at /vodici/<sr> */
  sr: string;
  /** EN blog slug, served at /en/blog/<en> */
  en: string;
}

export interface PathPair {
  /** Full SR path, e.g. "/kako-doci" or "/vodici/zelengora-vodic-planina-bih" */
  sr: string;
  /** Full EN path, e.g. "/en/kako-doci" or "/en/blog/zelengora-mountain-complete-guide" */
  en: string;
}

/** Blog post slug pairs (ids 1–12 in app/data/blog.ts / blog-en.ts). */
export const blogSlugPairs: SlugPair[] = [
  { sr: "trnovacko-jezero-vodic", en: "trnovacko-lake-guide" }, // id 1
  { sr: "uspon-na-maglic-savjeti", en: "maglic-hike-guide" }, // id 2
  { sr: "sta-ponijeti-np-sutjeska", en: "what-to-pack-sutjeska-national-park" }, // id 3
  { sr: "prasuma-perucica-sta-treba-znati", en: "perucica-rainforest-guide" }, // id 4
  { sr: "vodopad-skakavac-perucica-vodic", en: "skakavac-waterfall-guide" }, // id 6
  { sr: "prvomajska-avantura-utisci", en: "may-day-adventure-recap" }, // id 7
  { sr: "visednevne-avanture-bih-crna-gora", en: "multi-day-adventures-bosnia-montenegro" }, // id 9
  { sr: "izlet-iz-sarajeva-sutjeska-maglic", en: "day-trip-sarajevo-maglic-sutjeska" }, // id 10
  { sr: "zelengora-vodic-planina-bih", en: "zelengora-mountain-complete-guide" }, // id 11
  { sr: "perucica-zelengora-rafting-tara-iskustvo", en: "tara-rafting-perucica-rainforest-bosnia" }, // id 12
  { sr: "vranovina-kanjon-tare", en: "tara-canyon-bosnia-vranovina" }, // id 13
  { sr: "planinarenje-bih-najbolji-usponi-sutjeska", en: "hiking-in-bosnia-sutjeska-day-hikes" }, // id 14
];

/** Localized landing pages whose SR and EN paths differ. */
export const landingPathPairs: PathPair[] = [
  { sr: "/sutjeska-nacionalni-park", en: "/en/sutjeska-national-park" },
  { sr: "/partneri", en: "/en/partners" },
  { sr: "/kako-doci", en: "/en/kako-doci" },
  { sr: "/kalendar-2027", en: "/en/calendar-2027" },
];

/**
 * Routes that exist in English only (B2B partner detail pages, aimed at foreign
 * tour operators). They have no SR counterpart, so they are deliberately NOT in
 * `landingPathPairs` — that map also drives the wrong-language redirects in
 * next.config.ts, which would point at a Serbian page that does not exist.
 *
 * Matching is prefix-based, so nested routes such as /en/partners/trnovacko
 * are covered too. A path that has an SR/EN pair (the /en/partners hub itself)
 * is never treated as English-only.
 */
export const enOnlyPaths: string[] = ["/en/partners"];

/**
 * Tours with an English URL slug. Key = SR slug (the tour's id in app/data),
 * value = EN slug served at /en/tours/<value>. Tours not listed here use the
 * SR slug in both languages. The old /en/tours/<sr-slug> URL of every tour
 * listed here 301-redirects to the EN slug (see next.config.ts).
 */
export const tourEnSlugs: Record<string, string> = {
  "trnovacko-jezero": "trnovacko-lake-day-hike",
  "maglic-trnovacko-jezero": "maglic-guided-hike",
  "prasuma-perucica-vodopad-skakavac": "perucica-rainforest-tour",
  "zelengora-jezera-vidikovci": "zelengora-lakes-day-tour",
  "trnovacko-jezero-iz-sarajeva": "trnovacko-lake-day-trip-from-sarajevo",
};

/** EN URL slug of a tour, given its SR slug. */
export function tourEnSlug(srSlug: string): string {
  return tourEnSlugs[srSlug] ?? srSlug;
}

/** SR slug (data id) of a tour, given the slug from an /en/tours/<slug> URL. */
export function tourSrSlugFromEn(enSlug: string): string {
  const hit = Object.entries(tourEnSlugs).find(([, en]) => en === enSlug);
  return hit ? hit[0] : enSlug;
}

/** All full-path pairs (blog detail + landings + tours with an EN slug). */
export const pathPairs: PathPair[] = [
  ...blogSlugPairs.map((p) => ({ sr: `/vodici/${p.sr}`, en: `/en/blog/${p.en}` })),
  ...landingPathPairs,
  ...Object.entries(tourEnSlugs).map(([sr, en]) => ({ sr: `/ture/${sr}`, en: `/en/tours/${en}` })),
];

function normalizePath(pathname: string): string {
  const noHash = pathname.split(/[?#]/)[0] ?? pathname;
  return noHash.replace(/\/+$/, "") || "/";
}

/**
 * Look up the exact SR/EN counterpart for a full pathname.
 * Returns null when the path is not in the map (caller should fall back to
 * the naive prefix swap, which is correct for shared-slug routes).
 */
export function getPathPair(pathname: string): PathPair | null {
  const clean = normalizePath(pathname);
  for (const pair of pathPairs) {
    if (pair.sr === clean || pair.en === clean) return pair;
  }
  return null;
}

/**
 * True for English-only routes. The navbar uses this to hide the SR link
 * instead of falling through to the prefix swap, which would produce a broken
 * Serbian URL.
 */
export function isEnOnlyPath(pathname: string): boolean {
  const clean = normalizePath(pathname);
  if (getPathPair(clean)) return false;
  return enOnlyPaths.some((base) => clean === base || clean.startsWith(`${base}/`));
}

export function getBlogPairBySrSlug(slug: string): SlugPair | undefined {
  return blogSlugPairs.find((p) => p.sr === slug);
}

export function getBlogPairByEnSlug(slug: string): SlugPair | undefined {
  return blogSlugPairs.find((p) => p.en === slug);
}

function buildAlternates(srPath: string, enPath: string): LanguageAlternates {
  return {
    "sr-Latn": `${SITE_URL}${srPath}`,
    en: `${SITE_URL}${enPath}`,
    // x-default points to the EN version (international fallback for unmatched
    // languages).
    "x-default": `${SITE_URL}${enPath}`,
  };
}

/**
 * hreflang alternates for an English-only page: it is its own `en` version and
 * also the `x-default` international fallback. No `sr-Latn` entry is emitted,
 * so no other hreflang pair on the site is affected.
 */
export function enOnlyHreflang(enPath: string): LanguageAlternates {
  return {
    en: `${SITE_URL}${enPath}`,
    "x-default": `${SITE_URL}${enPath}`,
  };
}

/** hreflang alternates for a blog post, given either its SR or EN slug. */
export function blogHreflang(opts: { sr?: string; en?: string }): LanguageAlternates | undefined {
  const pair = opts.sr
    ? getBlogPairBySrSlug(opts.sr)
    : opts.en
      ? getBlogPairByEnSlug(opts.en)
      : undefined;
  if (!pair) return undefined;
  return buildAlternates(`/vodici/${pair.sr}`, `/en/blog/${pair.en}`);
}

/** hreflang alternates for a landing page, given either its SR or EN full path. */
export function landingHreflang(pathname: string): LanguageAlternates | undefined {
  const pair = getPathPair(pathname);
  if (!pair) return undefined;
  return buildAlternates(pair.sr, pair.en);
}

/**
 * hreflang alternates for an explicit SR/EN path pair.
 * Use for fixed bilingual pages such as the homepage ("" <-> "/en") and the
 * tour list ("/ture" <-> "/en/tours"). Paths are relative to SITE_URL; pass ""
 * for the SR homepage so the URL has no trailing slash.
 */
export function pathHreflang(srPath: string, enPath: string): LanguageAlternates {
  return buildAlternates(srPath, enPath);
}

/**
 * hreflang alternates for a tour detail page, given its SR slug:
 * SR /ture/<slug> <-> EN /en/tours/<tourEnSlug(slug)>.
 */
export function tourHreflang(slug: string): LanguageAlternates {
  return buildAlternates(tourPath(slug, "sr"), tourPath(slug, "en"));
}

/**
 * Public path of a tour detail page, given its SR slug (the id used in
 * app/data). The only place that builds tour URLs.
 */
export function tourPath(slug: string, lang: "sr" | "en"): string {
  return lang === "en" ? `/en/tours/${tourEnSlug(slug)}` : `/ture/${slug}`;
}
