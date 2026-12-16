import Link from "next/link";
import { getAdventureBySlug } from "@/app/data/adventures";
import { getAdventureENBySlug } from "@/app/data/adventures-en";
import { getGuideTours } from "@/lib/guideTours";
import { tourPath } from "@/lib/slugMap";
import WhatsAppTrackedLink from "./WhatsAppTrackedLink";

const PHONE = "38765797200";

const T = {
  sr: {
    kicker: "Vođena tura",
    from: "Polazak iz Foče",
    view: "Pogledaj turu",
    ask: "Pitaj na WhatsApp",
    endTitle: "Ture uz ovaj vodič",
    endLead: "Male grupe, licencirani vodič, polazak iz Foče.",
    msg: (t: string) => `Zdravo, zanima me tura: ${t}`,
  },
  en: {
    kicker: "Guided tour",
    from: "Departs from Foča",
    view: "View tour",
    ask: "Ask on WhatsApp",
    endTitle: "Tours for this guide",
    endLead: "Small groups, licensed guide, departure from Foča.",
    msg: (t: string) => `Hi, I'm interested in this tour: ${t}`,
  },
};

function getTour(slug: string, lang: "sr" | "en") {
  return lang === "en" ? getAdventureENBySlug(slug) : getAdventureBySlug(slug);
}

function waHref(text: string) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}

/** Box under the lead paragraph: the one tour this guide sells. */
export function GuideTourBoxTop({ slug, lang }: { slug: string; lang: "sr" | "en" }) {
  const cfg = getGuideTours(slug, lang);
  const tour = cfg && getTour(cfg.main, lang);
  if (!cfg || !tour) return null;
  const t = T[lang];

  return (
    <aside className="mb-10 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">{t.kicker}</p>
      <h2 className="mt-1 text-xl font-bold leading-snug text-white">{tour.title}</h2>
      <p className="mt-2 text-sm text-gray-300">
        <span className="font-semibold text-white">{tour.price}</span>
        <span className="mx-2 text-gray-500">·</span>
        {tour.duration}
        <span className="mx-2 text-gray-500">·</span>
        {tour.difficulty}
        <span className="mx-2 text-gray-500">·</span>
        {t.from}
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Link
          href={tourPath(tour.slug, lang)}
          className="rounded-lg bg-emerald-500 px-5 py-3 text-center font-medium text-white transition-colors hover:bg-emerald-600"
        >
          {t.view} →
        </Link>
        <WhatsAppTrackedLink
          href={waHref(t.msg(tour.title))}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-center font-medium text-white transition-colors hover:bg-white/10"
        >
          {t.ask}
        </WhatsAppTrackedLink>
      </div>
    </aside>
  );
}

/** Cards at the end of the guide: the main tour plus the related ones. */
export function GuideTourBoxEnd({ slug, lang }: { slug: string; lang: "sr" | "en" }) {
  const cfg = getGuideTours(slug, lang);
  if (!cfg) return null;
  const tours = [cfg.main, ...cfg.more].map((s) => getTour(s, lang)).filter((x) => x !== undefined);
  if (tours.length === 0) return null;
  const t = T[lang];

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-white">{t.endTitle}</h2>
      <p className="mt-1 text-gray-400">{t.endLead}</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tours.map((tour) => (
          <Link
            key={tour.slug}
            href={tourPath(tour.slug, lang)}
            className="group flex flex-col rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-emerald-500/40"
          >
            <h3 className="font-semibold leading-snug text-white group-hover:text-emerald-400">{tour.title}</h3>
            <p className="mt-2 text-sm text-gray-400">
              {tour.duration} · {tour.difficulty}
            </p>
            <p className="mt-auto pt-3 font-bold text-emerald-400">{tour.price}</p>
          </Link>
        ))}
      </div>
      <WhatsAppTrackedLink
        href={waHref(t.msg(tours[0].title))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
      >
        {t.ask}
      </WhatsAppTrackedLink>
    </section>
  );
}
