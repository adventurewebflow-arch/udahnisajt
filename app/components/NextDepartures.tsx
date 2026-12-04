import Link from "next/link";
import { getSeasonEntries, dateBlock, spotsLabel, bookHref } from "@/lib/seasonCalendar";

const T = {
  sr: {
    heading: "Najbliži polasci",
    lead: "Grupni termini za sezonu 2027. Izaberi datum i pridruži se.",
    all: "Svi termini sezone 2027 →",
    allHref: "/kalendar-2027",
    headingClass: "text-3xl font-bold text-white",
  },
  en: {
    heading: "Next departures",
    lead: "Group departures for the 2027 season. Pick a date and join us.",
    all: "All 2027 dates →",
    allHref: "/en/calendar-2027",
    headingClass: "text-4xl font-bold text-white mb-3",
  },
};

export default function NextDepartures({ lang }: { lang: "sr" | "en" }) {
  const items = getSeasonEntries(lang).filter((e) => !e.soldOut).slice(0, 4);
  if (items.length === 0) return null;
  const t = T[lang];

  return (
    <section className="py-16 md:py-24 relative">
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className={t.headingClass}>{t.heading}</h2>
        <p className="mt-3 mb-8 text-slate-400">{t.lead}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {items.map((e) => {
            const d = dateBlock(e.start, e.end, lang);
            const low = e.spotsLeft !== undefined && e.spotsLeft <= 3;
            return (
              <Link
                key={`${e.slug}-${e.start}`}
                href={bookHref(e.slug, e.start, lang)}
                className="rounded-2xl border border-white/10 bg-slate-900 p-4 grid gap-1.5 hover:border-emerald-500 transition-colors"
              >
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <b className="text-xl text-white whitespace-nowrap">{d.big}</b>
                  <span className="text-sm text-slate-400">{d.small}</span>
                </div>
                <span className="text-sm text-slate-300 leading-snug">{e.title}</span>
                <span className="text-sm text-slate-400">{e.price}</span>
                {e.spotsLeft !== undefined && (
                  <span className={`${low ? "text-amber-400" : "text-emerald-400"} text-sm font-semibold`}>
                    {spotsLabel(e.spotsLeft, lang)}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
        <Link href={t.allHref} className="mt-6 inline-block text-emerald-400 font-semibold hover:text-emerald-300">
          {t.all}
        </Link>
      </div>
    </section>
  );
}
