import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pathHreflang } from "@/lib/slugMap";
import { socialMetadata } from "@/lib/seo";
import { getSeasonEntries } from "@/lib/seasonCalendar";
import SeasonCalendar from "@/app/components/SeasonCalendar";

const BASE = "https://www.udahniavanturu.com";

export const revalidate = 86400;

const title = "Kalendar sezone 2027 — termini grupnih tura | Udahni Avanturu";
const description =
  "Svi termini grupnih tura za sezonu 2027 na jednom mjestu: kampovanje na Trnovačkom jezeru, Maglić, Zelengora i NP Sutjeska. Izaberi datum i rezerviši.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${BASE}/kalendar-2027`,
    languages: pathHreflang("/kalendar-2027", "/en/calendar-2027"),
  },
  ...socialMetadata({
    title,
    description,
    path: "/kalendar-2027",
    lang: "sr",
    image: "/images/og/og-sutjeska-np.jpg",
    imageAlt: "Planinarka na livadi Zelengore, NP Sutjeska",
  }),
};

function priceOf(text: string): string | null {
  const match = text.replace(/[.,](?=\d{3}(\D|$))/g, "").match(/(\d+)/);
  return match ? match[1] : null;
}

export default function Kalendar2027Page() {
  const entries = getSeasonEntries("sr");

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
          name: "Nacionalni park Sutjeska",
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
              url: `${BASE}/ture/${entry.slug}`,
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
          alt="Planinarka na livadi Zelengore, NP Sutjeska"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-950" />
        <div className="relative z-10 mx-auto w-full max-w-[960px] px-4 pb-10 sm:px-6 lg:px-8">
          <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">Kalendar sezone 2027</h1>
          <p className="max-w-2xl text-lg text-slate-200">
            Svi grupni polasci na jednom mjestu. Izaberi termin i klikni „Rezerviši“: otvara se tura sa već izabranim datumom.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-4 pb-12 pt-6 sm:px-6 lg:px-8">

        <SeasonCalendar entries={entries} lang="sr" />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5">
          <p className="text-slate-300">
            <b className="text-white">Nijedan termin ti ne odgovara?</b> Privatne ture i jednodnevni izleti idu na datum koji ti izabereš.
          </p>
          <Link href="/ture" className="font-bold text-emerald-400 hover:text-emerald-300">
            Pogledaj sve ture →
          </Link>
        </div>
      </section>
    </main>
  );
}
