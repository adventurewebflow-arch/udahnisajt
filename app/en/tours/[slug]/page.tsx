import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAdventureENBySlug, adventuresEN } from "../../../data/adventures-en";
import { getAdventureBySlug } from "../../../data/adventures";
import { formatTourDate, getUpcomingTourDates, isSoldOut } from "../../../data/tour-dates";
import TourSchema from "../../../components/TourSchema";
import InquiryForm from "../../../components/InquiryForm";
import Accordion from "../../../components/Accordion";
import TourGallery from "../../../components/TourGallery";
import { tourHreflang, tourEnSlug, tourEnSlugs, tourSrSlugFromEn } from "@/lib/slugMap";
import { GUIDES, TOUR_GUIDES } from "@/lib/destinationGuides";
import type { Metadata } from "next";

const BASE = "https://www.udahniavanturu.com";

// Re-render once a day so departures that have passed drop off without a deploy.
export const revalidate = 86400;

const DEFAULT_MEETING_POINT_EN = "Foča – the exact location is shared in the tour's WhatsApp group.";
const CANCELLATION_EN = "Free cancellation up to 7 days before the tour. 50% refund from 7 to 3 days before. No refund in the last 3 days. If we cancel because of weather or safety, you get a full refund or a new date.";

function renderBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
      : part
  );
}

function translatePeople(value: string): string {
  if (!value) return value;
  return value.replace(/\bosoba\b/gi, "people").trim();
}

function translateGroupDiscounts(value: string): string {
  if (!value) return value;
  return value
    .replace(/\bpopusta\b/gi, "discount")
    .replace(/\bgrupe\b/gi, "groups")
    .replace(/\bgrupa\b/gi, "group")
    .replace(/\bod\s+(\d+\+)\s*/gi, "of $1 ")
    .replace(/\bosoba\b/gi, "people")
    .replace(/za\s+groups\s+of/gi, "for groups of")
    .replace(/\bza\b/gi, "for")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function translateDuration(value: string): string {
  if (!value) return value;
  return value
    .replace(/\bdana\b/g, "days")
    .replace(/\bdan\b/g, "day")
    .replace(/\bnoći\b/g, "nights")
    .replace(/\bnoć\b/g, "night");
}

function formatPriceEN(price: string): string {
  const cleaned = price.replace(/po osobi\.?/i, "").trim();
  if (/per person/i.test(cleaned) || /on request/i.test(cleaned)) return cleaned;
  return `${cleaned} per person`;
}

function translateDifficulty(value: string): string {
  const map: Record<string, string> = {
    Laka: "Easy",
    Srednja: "Medium",
    Teška: "Hard",
  };
  return map[value] ?? value;
}

export async function generateStaticParams() {
  return adventuresEN.map((adventure) => ({
    slug: tourEnSlug(adventure.slug),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const adventure = getAdventureENBySlug(tourSrSlugFromEn(slug));

  if (!adventure) {
    return { title: "Tour not found" };
  }
  // Tours with an EN slug use it in the URL; the others keep the route param
  // as it arrives (slugs with "č" arrive URL-encoded and must stay that way).
  const urlSlug = tourEnSlugs[adventure.slug] ?? slug;

  const seoTitle = adventure.seoTitle ?? `${adventure.title} - Udahni Avanturu`;
  const ogFile = adventure.slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return {
    title: seoTitle,
    description: adventure.shortDescription,
    alternates: {
      canonical: `${BASE}/en/tours/${urlSlug}`,
      languages: tourHreflang(adventure.slug),
    },
    openGraph: {
      title: seoTitle,
      description: adventure.shortDescription,
      url: `${BASE}/en/tours/${urlSlug}`,
      siteName: "Udahni Avanturu",
      type: "website",
      locale: "en_US",
      images: [{ url: `/images/og/tours/${ogFile}.jpg`, width: 1200, height: 630, alt: adventure.imageAlt ?? adventure.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: adventure.shortDescription,
      images: [`/images/og/tours/${ogFile}.jpg`],
    },
  };
}

export default async function TourDetailPageEN({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const adventure = getAdventureENBySlug(tourSrSlugFromEn(slug));

  if (!adventure) {
    notFound();
  }

  const upcomingDates = getUpcomingTourDates(adventure.slug);

  const srAdventure = getAdventureBySlug(adventure.slug);
  const galleryImages = (srAdventure?.images ?? []).map((img, i) => ({
    src: img.src,
    alt: img.altEn ?? `${adventure.title} – photo ${i + 1}`,
  }));

  const itineraryItems =
    adventure.itinerary?.map((d) => ({
      title: d.dayTitle,
      content: (
        <div className="text-gray-300 leading-relaxed space-y-4">
          {(d.description ?? "")
            .split(/\n\s*\n/)
            .map((para, i) => (
              <p key={i}>{renderBold(para.trim())}</p>
            ))}
        </div>
      ),
    })) ?? [];

  const faqItems =
    adventure.faqs?.map((f) => ({
      title: f.q,
      content: <p className="text-gray-300 leading-relaxed whitespace-pre-line">{f.a}</p>,
    })) ?? [];

  return (
    <main className="min-h-screen pt-20">
      <TourSchema adventure={adventure} slug={tourEnSlugs[adventure.slug] ?? slug} lang="en" />
      <section className="relative h-[55vh] min-h-[360px] lg:h-[65vh] lg:min-h-[500px] flex items-end">
        <div className="absolute inset-0">
          {adventure.image ? (
            <Image
              src={adventure.image}
              alt={adventure.imageAlt ?? adventure.title}
              fill
              className="object-cover"
              style={{ objectPosition: adventure.imagePosition ?? "center" }}
              priority
              sizes="100vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pb-10 md:pb-14">
          <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-widest mb-3 font-medium">
            <span>
              {adventure.category === "popular"
                ? "Popular Tours"
                : adventure.category === "premium"
                  ? "Premium"
                  : adventure.category === "multi-day"
                    ? "Multi-day Adventures"
                    : "Day Trips"}
            </span>
            <span>·</span>
            <span>{adventure.duration}</span>
            <span>·</span>
            <span>{adventure.difficulty}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3">
            {adventure.title}
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            {adventure.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-12">
            {/* About */}
            <section>
              <h2 className="text-3xl font-bold mb-6">About the Tour</h2>
              <div className="text-lg text-gray-300 leading-relaxed space-y-4">
                {(adventure.aboutTour ?? adventure.shortDescription)
                  .split(/\n\s*\n/)
                  .map((para, i) => (
                    <p key={i}>{para.trim()}</p>
                  ))}
                {adventure.slug === "prasuma-perucica-vodopad-skakavac" && (
                  <p>
                    Read more about the destination on the{" "}
                    <Link href="/en/blog/perucica-rainforest-guide" className="text-emerald-400 hover:underline">
                      Perućica rainforest and Skakavac waterfall
                    </Link>{" "}
                    page.
                  </p>
                )}
              </div>
            </section>

            {/* Highlights */}
            {adventure.highlights && adventure.highlights.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6">Highlights</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {adventure.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 bg-gray-800 rounded-lg p-4"
                    >
                      <div className="text-emerald-400 mt-1 flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-300">{highlight}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Itinerary */}
            {itineraryItems.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6">Itinerary</h2>
                <Accordion items={itineraryItems} defaultOpenIndex={0} />
              </section>
            )}

            {galleryImages.length > 0 && <TourGallery images={galleryImages} />}

            {/* Included */}
            {adventure.includes && adventure.includes.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6">What&apos;s Included</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {adventure.includes.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="text-emerald-400 mt-0.5 flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Excluded */}
            {adventure.excludes && adventure.excludes.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6">Not Included</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {adventure.excludes.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="text-gray-500 mt-0.5 flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <span className="text-gray-400">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs */}
            {faqItems.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
                <Accordion items={faqItems} />
              </section>
            )}

            {TOUR_GUIDES[adventure.slug] && (
              <section>
                <h2 className="text-3xl font-bold mb-6">Plan your visit</h2>
                <div className="flex flex-col gap-3">
                  {TOUR_GUIDES[adventure.slug].map((key) => (
                    <Link
                      key={key}
                      href={GUIDES[key].en.href}
                      className="inline-flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      {GUIDES[key].en.label} →
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Sticky Details Card */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-2xl font-bold mb-6">Tour Details</h2>

                <div className="space-y-6">
                  {adventure.price && (
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Price</div>
                      <div className="text-2xl font-bold text-emerald-400">
                        {formatPriceEN(adventure.price)}
                      </div>
                    </div>
                  )}

                  {adventure.duration && (
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Duration</div>
                      <div className="text-lg font-semibold text-white">{translateDuration(adventure.duration)}</div>
                    </div>
                  )}

                  {adventure.difficulty && (
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Difficulty</div>
                      <div className="text-lg font-semibold text-white">{translateDifficulty(adventure.difficulty)}</div>
                    </div>
                  )}

                  {adventure.groupSize && (
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Group Size</div>
                      <div className="text-lg font-semibold text-white">{translatePeople(adventure.groupSize)}</div>
                    </div>
                  )}

                  {/* Transport */}
                  {adventure.transport && (
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Transport</div>
                      <div className="text-sm font-medium text-white leading-relaxed">
                        {adventure.transport}
                      </div>
                    </div>
                  )}

                  {adventure.discount && (
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Group Discounts</div>
                      <div className="text-lg font-semibold text-emerald-400">{translateGroupDiscounts(adventure.discount)}</div>
                    </div>
                  )}

                  {upcomingDates.length > 0 && (
                    <div>
                      <div className="text-sm text-gray-400 mb-3">Available Dates</div>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                        {upcomingDates.map((date) => (
                          <div
                            key={date.start}
                            className={`text-sm px-2 py-1 rounded-lg bg-gray-900 ${
                              isSoldOut(date) ? "text-gray-500" : "text-emerald-400 font-medium"
                            }`}
                          >
                            <span className={isSoldOut(date) ? "line-through" : ""}>
                              {formatTourDate(date)}
                            </span>
                            {isSoldOut(date) && (
                              <span className="block text-[11px] font-semibold uppercase tracking-wide text-amber-400">
                                Sold out
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="text-sm text-gray-400 mb-1">Meeting point</div>
                    <div className="text-sm font-medium text-white leading-relaxed">
                      {adventure.meetingPoint ?? DEFAULT_MEETING_POINT_EN}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-400 mb-1">Cancellation</div>
                    <div className="text-sm font-medium text-white leading-relaxed">
                      {CANCELLATION_EN}
                    </div>
                  </div>

                  <div className="border-t border-gray-700 pt-6">
                    <a
                      href="#contact-form"
                      className="w-full block text-center px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors"
                    >
                      Book This Tour
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Form */}
      <section id="contact-form" className="py-12 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <InquiryForm tourTitle={adventure.title} tourSlug={adventure.slug} />
        </div>
      </section>

      {/* Back Link */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/en/tours"
            className="inline-flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Tours
          </Link>
        </div>
      </section>
    </main>
  );
}
