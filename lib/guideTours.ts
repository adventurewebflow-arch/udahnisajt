/**
 * Which tours each destination guide sells. One entry per guide, keyed by the
 * SR and EN blog slugs. `main` is shown in the box under the lead paragraph,
 * `main` + `more` are shown as cards at the end of the guide.
 */
export interface GuideTours {
  sr: string;
  en: string;
  main: string;
  more: string[];
}

export const GUIDE_TOURS: GuideTours[] = [
  {
    sr: "trnovacko-jezero-vodic",
    en: "trnovacko-lake-guide",
    main: "trnovacko-jezero",
    more: ["trnovacko-jezero-iz-sarajeva", "maglic-trnovacko-jezero", "kampovanje-trnovacko-jezero-maglic"],
  },
  {
    sr: "uspon-na-maglic-savjeti",
    en: "maglic-hike-guide",
    main: "maglic-trnovacko-jezero",
    more: ["kampovanje-trnovacko-jezero-maglic", "tura-za-malo-jace-ljude-maglic-trnovacko-rafting"],
  },
  {
    sr: "prasuma-perucica-sta-treba-znati",
    en: "perucica-rainforest-guide",
    main: "prasuma-perucica-vodopad-skakavac",
    more: ["hrcavka-perucica-kanjoning-prasuma-skakavac"],
  },
  {
    sr: "vodopad-skakavac-perucica-vodic",
    en: "skakavac-waterfall-guide",
    main: "prasuma-perucica-vodopad-skakavac",
    more: ["hrcavka-perucica-kanjoning-prasuma-skakavac"],
  },
  {
    sr: "izlet-iz-sarajeva-sutjeska-maglic",
    en: "day-trip-sarajevo-maglic-sutjeska",
    main: "trnovacko-jezero-iz-sarajeva",
    more: ["maglic-trnovacko-jezero", "prasuma-perucica-vodopad-skakavac"],
  },
  {
    sr: "zelengora-vodic-planina-bih",
    en: "zelengora-mountain-complete-guide",
    main: "zelengora-jezera-vidikovci",
    more: ["zelengora-uspon-bregoč", "jeep-safari-zelengora", "kampovanje-zelengora-bregoč-jeep-safari"],
  },
  {
    sr: "planinarenje-bih-najbolji-usponi-sutjeska",
    en: "hiking-in-bosnia-sutjeska-day-hikes",
    main: "trnovacko-jezero",
    more: [
      "maglic-trnovacko-jezero",
      "prasuma-perucica-vodopad-skakavac",
      "zelengora-jezera-vidikovci",
      "trnovacko-jezero-iz-sarajeva",
    ],
  },
];

export function getGuideTours(slug: string, lang: "sr" | "en"): GuideTours | undefined {
  return GUIDE_TOURS.find((g) => (lang === "sr" ? g.sr : g.en) === slug);
}
