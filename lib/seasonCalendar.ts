import { tourDates, isUpcoming, isSoldOut } from "@/app/data/tour-dates";
import { adventures } from "@/app/data/adventures";
import { adventuresEN } from "@/app/data/adventures-en";
import { tourPath } from "@/lib/slugMap";

export type CalKind = "weekend" | "day" | "multi";

export interface CalEntry {
  slug: string;
  title: string;
  duration: string;
  difficulty: string;
  price: string;
  image?: string;
  kind: CalKind;
  start: string;
  end: string;
  spotsLeft?: number;
  soldOut: boolean;
}

function kindOf(category: string): CalKind {
  if (category === "day-trip") return "day";
  if (category === "multi-day") return "multi";
  return "weekend";
}

/** Every upcoming group departure, oldest first, with the tour's details in the given language. */
export function getSeasonEntries(lang: "sr" | "en", now?: Date): CalEntry[] {
  const list = lang === "en" ? adventuresEN : adventures;
  const entries: CalEntry[] = [];
  for (const [slug, dates] of Object.entries(tourDates)) {
    const a = list.find((x) => x.slug === slug);
    if (!a) continue;
    for (const d of dates) {
      if (!isUpcoming(d, now)) continue;
      entries.push({
        slug,
        title: a.title,
        duration: a.duration,
        difficulty: a.difficulty,
        price: a.price,
        image: a.image,
        kind: kindOf(a.category),
        start: d.start,
        end: d.end,
        spotsLeft: d.spotsLeft,
        soldOut: isSoldOut(d),
      });
    }
  }
  return entries.sort((x, y) => x.start.localeCompare(y.start));
}

const MONTHS = {
  sr: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const DAYS = {
  sr: ["ned", "pon", "uto", "sri", "čet", "pet", "sub"],
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
};

const parts = (iso: string) => iso.split("-").map(Number) as [number, number, number];
const pad = (n: number) => String(n).padStart(2, "0");
/** Weekday from an ISO date without timezone drift. */
const weekday = (iso: string) => {
  const [y, m, d] = parts(iso);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
};

export function monthIndex(iso: string): number {
  return parts(iso)[1] - 1;
}
export function monthName(i: number, lang: "sr" | "en"): string {
  return MONTHS[lang][i];
}

/** Big numbers + small line, e.g. { big: "04–06.", small: "jun · pet–ned" }. */
const DAY_NAMES = {
  sr: ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

export function dateBlock(start: string, end: string, lang: "sr" | "en") {
  const [, sm, sd] = parts(start);
  const [, em, ed] = parts(end);
  if (start === end) {
    // One-day departure: "27." + "jun · nedjelja"
    return { big: `${pad(sd)}.`, small: `${MONTHS[lang][sm - 1]} · ${DAY_NAMES[lang][weekday(start)]}`, cross: false };
  }
  const days = `${DAYS[lang][weekday(start)]}–${DAYS[lang][weekday(end)]}`;
  if (sm === em) {
    return { big: `${pad(sd)}–${pad(ed)}.`, small: `${MONTHS[lang][sm - 1]} · ${days}`, cross: false };
  }
  return {
    big: `${pad(sd)}.${pad(sm)}.–${pad(ed)}.${pad(em)}.`,
    small: `${MONTHS[lang][sm - 1].slice(0, 3)}/${MONTHS[lang][em - 1].slice(0, 3)} · ${days}`,
    cross: true,
  };
}

/** "Još 8 mjesta", "Još samo 2 mjesta", "1 spot left"… */
export function spotsLabel(n: number, lang: "sr" | "en"): string {
  if (lang === "en") return n <= 3 ? `Only ${n} ${n === 1 ? "spot" : "spots"} left` : `${n} spots left`;
  const word = n % 10 === 1 && n % 100 !== 11 ? "mjesto" : "mjesta";
  return n <= 3 ? `Još samo ${n} ${word}` : `Još ${n} ${word}`;
}

export function bookHref(slug: string, start: string, lang: "sr" | "en"): string {
  return `${tourPath(slug, lang)}?termin=${start}${lang === "en" ? "#contact-form" : "#kontakt-form"}`;
}
