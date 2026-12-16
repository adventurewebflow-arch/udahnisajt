"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  type CalEntry,
  type CalKind,
  monthIndex,
  monthName,
  dateBlock,
  spotsLabel,
  bookHref,
} from "@/lib/seasonCalendar";
import { tourPath } from "@/lib/slugMap";

const T = {
  sr: {
    filters: [["all", "Sve"], ["weekend", "Vikend ture"], ["day", "Jednodnevne"], ["multi", "Višednevne"]] as const,
    termin: (n: number) => (n === 1 ? "termin" : "termina"),
    book: "Rezerviši",
    full: "Popunjeno",
    from: "od",
    empty:
      "Za ovu vrstu tura termini za 2027. još nisu objavljeni. Pošalji upit i javljamo ti se prvi, ili izaberi privatnu turu na svoj datum.",
    monthsAria: "Mjeseci",
    filterAria: "Vrsta ture",
    short: ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Avg", "Sep", "Okt", "Nov", "Dec"],
  },
  en: {
    filters: [["all", "All"], ["weekend", "Weekend trips"], ["day", "Day trips"], ["multi", "Multi-day"]] as const,
    termin: (n: number) => (n === 1 ? "departure" : "departures"),
    book: "Book",
    full: "Sold out",
    from: "from",
    empty:
      "2027 dates for this type of tour are not published yet. Send an enquiry and we'll let you know first, or choose a private tour on your own date.",
    monthsAria: "Months",
    filterAria: "Tour type",
    short: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
};

const SEASON = [4, 5, 6, 7, 8, 9]; // May–October

export default function SeasonCalendar({ entries, lang }: { entries: CalEntry[]; lang: "sr" | "en" }) {
  const t = T[lang];
  const [filter, setFilter] = useState<"all" | CalKind>("all");
  const [activeMonth, setActiveMonth] = useState<number | null>(null);

  const rows = useMemo(
    () => entries.filter((e) => filter === "all" || e.kind === filter),
    [entries, filter]
  );
  const byMonth = useMemo(() => {
    const map = new Map<number, CalEntry[]>();
    for (const e of rows) {
      const m = monthIndex(e.start);
      map.set(m, [...(map.get(m) ?? []), e]);
    }
    return map;
  }, [rows]);

  const jump = (m: number) => {
    setActiveMonth(m);
    document.getElementById(`mjesec-${m}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label={t.filterAria}>
        {t.filters.map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
            className={`min-h-10 px-4 rounded-full border text-[15px] font-semibold transition-colors ${
              filter === k
                ? "bg-emerald-500 border-emerald-500 text-white"
                : "bg-slate-900 border-white/10 text-slate-100 hover:border-emerald-500/60"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className="sticky top-20 z-10 bg-slate-950 flex gap-1.5 overflow-x-auto scrollbar-hide py-2.5 border-b border-white/10"
        aria-label={t.monthsAria}
      >
        {SEASON.map((m) => {
          const has = byMonth.has(m);
          return (
            <button
              key={m}
              type="button"
              disabled={!has}
              onClick={() => jump(m)}
              className={`flex-none min-h-10 px-3.5 rounded-lg border text-[15px] font-semibold transition-colors ${
                activeMonth === m ? "border-emerald-500 text-white" : "border-white/10 text-slate-400"
              } ${has ? "hover:text-white" : "opacity-35 cursor-default"}`}
            >
              {t.short[m]}
            </button>
          );
        })}
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-white/15 bg-slate-900 p-6 text-slate-400">{t.empty}</p>
      ) : (
        SEASON.filter((m) => byMonth.has(m)).map((m) => {
          const list = byMonth.get(m)!;
          const name = monthName(m, lang);
          return (
            <section key={m} id={`mjesec-${m}`} className="mt-7 scroll-mt-40">
              <h2 className="mb-3 flex items-baseline gap-2.5 text-[22px] font-bold text-white">
                {name.charAt(0).toUpperCase() + name.slice(1)} 2027
                <span className="text-sm font-medium text-slate-400">
                  {list.length} {t.termin(list.length)}
                </span>
              </h2>
              {list.map((e) => {
                const d = dateBlock(e.start, e.end, lang);
                const low = e.spotsLeft !== undefined && e.spotsLeft <= 3;
                return (
                  <div
                    key={`${e.slug}-${e.start}`}
                    className={`mb-2.5 grid grid-cols-1 gap-2.5 rounded-2xl border border-white/10 bg-slate-900 p-4 sm:grid-cols-[10rem_minmax(0,1fr)_max-content] sm:items-center sm:gap-5 sm:px-5 ${
                      e.soldOut ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2.5 sm:block sm:border-r sm:border-white/10 sm:pr-4">
                      <b className={`block whitespace-nowrap font-bold leading-tight tabular-nums text-white ${d.cross ? "text-[19px]" : "text-[26px]"}`}>
                        {d.big}
                      </b>
                      <span className="block whitespace-nowrap text-sm text-slate-400 sm:mt-0.5">{d.small}</span>
                    </div>
                    <div className="min-w-0">
                      <Link href={tourPath(e.slug, lang)} className="block text-[17px] font-bold leading-snug text-white hover:text-emerald-300">
                        {e.title}
                      </Link>
                      <div className="mt-1 flex flex-wrap gap-x-3.5 gap-y-1 text-sm text-slate-400">
                        <span className="whitespace-nowrap">{e.duration}</span>
                        <span className="whitespace-nowrap">{e.difficulty}</span>
                        <span className="whitespace-nowrap">{e.price}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:grid sm:justify-items-end sm:gap-1.5 sm:text-right">
                      {e.soldOut ? (
                        <span className="whitespace-nowrap rounded-full border border-white/10 px-3 py-1.5 text-sm font-bold text-slate-400">{t.full}</span>
                      ) : (
                        <>
                          {e.spotsLeft !== undefined ? (
                            <span className={`whitespace-nowrap text-sm font-semibold ${low ? "text-amber-400" : "text-emerald-400"}`}>
                              {spotsLabel(e.spotsLeft, lang)}
                            </span>
                          ) : (
                            <span />
                          )}
                          <Link
                            href={bookHref(e.slug, e.start, lang)}
                            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-xl bg-emerald-500 px-5 font-bold text-white transition-colors hover:bg-emerald-400"
                          >
                            {t.book}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })
      )}
    </div>
  );
}
