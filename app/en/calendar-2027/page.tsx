import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pathHreflang, tourPath } from "@/lib/slugMap";
import { socialMetadata } from "@/lib/seo";
import { getSeasonEntries } from "@/lib/seasonCalendar";
import SeasonCalendar from "@/app/components/SeasonCalendar";

const BASE = "https://www.udahniavanturu.com";

export const revalidate = 86400;

const title = "Season Calendar 2027 — Group Tour Dates | Udahni Avanturu";
const description =
  "All 2027 group departures in one place: camping at Trnovačko Lake, Maglić, Zelengora and Sutjeska National Park. Pick a date and book.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${BASE}/en/calendar-2027`,
    languages: pathHreflang("/kalendar-2027", "/en/calendar-2027"),
  },
  ...socialMetadata({
    title,
    description,
    path: "/en/calendar-2027",
    lang: "en",
    image: "/images/og/og-sutjeska-np.jpg",
    imageAlt: "Hiker on a Zelengora meadow, Sutjeska National Park",
  }),
};

function priceOf(text: string): string | null {
  const match = text.replace(/[.,](?=\d{3}(\D|$))/g, "").match(/(\d+)/);
  return match ? match[1] : null;
}

export default function Calendar2027Page() {
  const entries = getSeasonEntries("en");

  const events = entries
    .filter((entry) => !entry.soldOut)
    .map((entry) => {
      const price = priceOf(entry.price);
      return {
        "@context": "https://schema.org",
        "@type": "Event",
        name: entry.title,
        startDate: entry.start,
        endDate: entry.end,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: "Sutjeska National Park",
          address: { "@type": "PostalAddress", addressLocality: "Foča", addressCountry: "BA" },
        },
        image: entry.image ? `${BASE}${entry.image}` : undefined,
        description: `${entry.title} — ${entry.duration}`,
        organizer: {
          "@type": "TravelAgency",
          "@id": `${BASE}/#organization`,
          name: "Udahni Avanturu",
          url: BASE,
        },
        offers: price
          ? {
              "@type": "Offer",
              price,
              priceCurrency: "EUR",
              availability: "https://schema.org/InStock",
              url: `${BASE}${tourPath(entry.slug, "en")}`,
            }
          : undefined,
      };
    });

  return (
    <main className="min-h-screen bg-slate-950 pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(events) }} />
      <section className="relative flex h-[42vh] min-h-[320px] items-end">
        <Image
          src="/images/tours/gallery/zelengora-djevojka-u-planini.webp"
          alt="Hiker on a Zelengora meadow, Sutjeska National Park"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-950" />
        <div className="relative z-10 mx-auto w-full max-w-[960px] px-4 pb-10 sm:px-6 lg:px-8">
          <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">Season Calendar 2027</h1>
          <p className="max-w-2xl text-lg text-slate-200">
            Every group departure in one place. Pick a date and click “Book”: the tour opens with that date already selected.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-4 pb-12 pt-6 sm:px-6 lg:px-8">

        <SeasonCalendar entries={entries} lang="en" />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5">
          <p className="text-slate-300">
            <b className="text-white">None of the dates work for you?</b> Private tours and day trips run on the date you choose.
          </p>
          <Link href="/en/tours" className="font-bold text-emerald-400 hover:text-emerald-300">
            See all tours →
          </Link>
        </div>
      </section>
    </main>
  );
}
