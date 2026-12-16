export interface Adventure {
  id: string;
  slug: string;
  title: string;
  seoTitle?: string;
  category: "popular" | "premium" | "day-trip" | "multi-day";
  location: string;
  shortDescription: string;
  aboutTour: string;
  duration: string;
  difficulty: string;
  price: string;
  groupSize: string;
  transport?: string;
  meetingPoint?: string;
  discount?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  images?: { src: string; alt: string; altEn?: string }[];
  highlights: string[];
  itinerary: { dayTitle: string; description: string }[];
  includes: string[];
  excludes: string[];
  faqs: { q: string; a: string }[];
}

export const adventuresEN: Adventure[] = [
  // POPULAR TOURS
  {
    id: "1",
    slug: "kampovanje-trnovacko-jezero-maglic",
    title: "Camping at Trnovačko Lake with Ascent to Maglić",
    seoTitle: "Trnovačko Lake Camping & Maglić Hike, 3 Days | Udahni Avanturu",
    category: "popular",
    location: "Sutjeska NP / Trnovačko Lake / Maglić",
    imagePosition: "center 75%",
    shortDescription: "An unforgettable adventure combining camping at one of the most beautiful lakes in the region with an ascent to the highest peak of Bosnia and Herzegovina.",
    aboutTour: "Camping at Trnovačko Lake and climbing Maglić is a unique mountain experience that combines the silence of a high-altitude camp, powerful nature, and the authentic way of life of the people of this region. During the tour we visit viewpoints above the Perućica rainforest, pass through traditional katuns where people still live as they did 300–400 years ago, and have breakfast with local hosts — freshly fried doughnuts, warm milk and homemade cream.\n\nFor three days we are without signal and electricity, relying on fire, camp and the mountain around us. Next to the camp there is a small mountain café where we can have a coffee, tea, beer or rakija and slowly end the day. Without rushing, with enough time for nature, conversation and a genuine experience of this place — this is a tour for those who want to feel the mountain, not just pass through it.",
    duration: "3 days / 2 nights",
    difficulty: "Moderate",
    price: "170€ per person",
    groupSize: "6–16 people",
    discount: "15% discount for groups of 4+ people",
    image: "/images/tours/kampovanje-trnovacko/trnovacko-jezero-card.webp",
    imageAlt: "Camping at Trnovačko Lake with ascent to Maglić – Sutjeska NP, Trnovačko Lake",
    highlights: [
      "Trnovačko Lake",
      "Ascent to Maglić",
      "Camping",
      "Panoramic views",
      "Authentic katuns below Volujak",
      "Perućica rainforest viewpoints"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival in Foča and camping at Trnovačko Lake",
        description: "Group meeting is at 12:30 in Foča. We recommend arriving 20–30 minutes early so we have time for introductions, gear check and a short briefing. At 13:00 we depart by off-road vehicles toward Prijevor, the starting point of the hike.\n\nThe drive takes around one and a half hours, after which we begin an easy mountain hike to Trnovačko Lake. The hike takes approximately 1.5 hours at a comfortable pace, adapted to the group, with breaks as needed.\n\nUpon arrival at Trnovačko Lake we set up camp — tents, sleeping bags and the rest of the gear. The remainder of the day is reserved for rest, socialising and getting to know the group, with free time for a walk around the lake and enjoying the surroundings. The evening is spent at camp, in the peace and quiet of the mountain."
      },
      {
        dayTitle: "Day 2 — Ascent to Maglić",
        description: "Early morning wake-up, as agreed with the guide. After breakfast and gear preparation, we set off toward Maglić. The ascent takes around 4 hours, from a starting elevation of approximately 1,520m to the summit at 2,386m above sea level. The terrain is more demanding with steeper sections and a longer climb, but we move at a safe and controlled pace with breaks for rest and hydration. A lunch pack is provided during the ascent.\n\nParticipants who do not wish or are unable to make the summit have the option of staying at Trnovačko Lake and spending the day with lighter activities — walking, resting, swimming in the lake or taking photos. On our return to camp a warm dinner (goulash) awaits, followed by free time to rest by the fire, talk and reflect on the day at Maglić.\n\nOvernight at camp."
      },
      {
        dayTitle: "Day 3 — Katuns, Perućica and return to Foča",
        description: "In the morning we rise early, pack up the camp (tents, sleeping bags and personal belongings) and take a short 15-minute walk to the nearby katuns, where local hosts welcome us.\n\nAt the hosts we have breakfast — freshly fried doughnuts, homemade cream and warm milk, with stories about life on the mountain and the way people have lived here for centuries.\n\nAfter breakfast we return toward Prijevor, where the off-road vehicles are parked. On the way back to Foča we make stops at viewpoints above the Perućica rainforest, with a short pause for photos.\n\nArrival in Foča is in the early afternoon, at the private vehicles, where the tour ends."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "2 nights camping",
      "4 meals during the tour (breakfast, lunch pack, dinner, breakfast)",
      "Basic camping equipment (tents, sleeping bags, mats)",
      "Entry fees for Sutjeska NP and Piva Nature Park",
      "Transport of camping equipment to Trnovačko Lake"
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack)",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Is a special level of fitness required?",
        a: "For the stay and camping at Trnovačko Lake, no particular fitness is required — the approach is moderate and suitable for most participants. The ascent to Maglić, on the other hand, requires good basic fitness, as it involves several hours of uphill and downhill hiking on mountain terrain. The pace is adapted to the group and breaks are taken. Participants who do not wish or are unable to summit can stay at Trnovačko Lake, spending the day walking, swimming, resting and enjoying nature, without any pressure."
      },
      {
        q: "What should I bring?",
        a: "Hiking boots, backpack (min. 40L), water (min. 2L), energy food, clothing for all weather conditions, personal items. We will send a detailed packing list before the tour."
      },
      {
        q: "Will I receive additional information before departure?",
        a: "Yes. All participants will be added to the WhatsApp group for the Trnovačko Lake – Maglić tour a few days before departure. In that group you will receive precise information about the meeting point, schedule, gear list, weather forecast and all important instructions from the guide. We will also share the final details before departure and answer any questions."
      },
      {
        q: "What if the weather is bad?",
        a: "Weather conditions in the mountains can change quickly. The safety of participants is the priority and in the event of bad weather the guide may adjust the activity plan, postpone or delay the ascent to Maglić or offer an alternative route. All changes are communicated clearly and in advance, including via the WhatsApp group."
      }
    ]
  },
  {
    id: "2",
    slug: "kampovanje-zelengora-bregoč-jeep-safari",
    title: "Camping on Zelengora with Bregoč Summit + Jeep Safari",
    seoTitle: "Zelengora Camping, Bregoč Hike & Jeep Safari, 3 Days | Udahni Avanturu",
    category: "popular",
    location: "Sutjeska NP / Zelengora",
    imagePosition: "center 70%",
    shortDescription: "A combined tour that brings together hiking, camping and an adventurous jeep safari through the beautiful Dinaric meadows.",
    aboutTour: "Camping on Zelengora with the Bregoč ascent is conceived as a three-day stay in the heart of the mountain — without rushing and without pressure — where the focus is on nature, movement and a shared experience. This tour combines a jeep safari, hiking and camping beside a lake, with plenty of time for rest, swimming and enjoying the landscapes that Zelengora is known for.",
    duration: "3 days / 2 nights",
    difficulty: "Easy - Moderate",
    price: "160€ per person",
    groupSize: "6–16 people",
    discount: "15% discount for groups of 4+ people",
    image: "/images/tours/zelengora/zelengora-kampovanje-card.webp",
    imageAlt: "Camping on Zelengora with Bregoč summit and Jeep safari – Sutjeska NP, Zelengora",
    highlights: [
      "Orlovačko Lake",
      "Bregoč (highest peak of Zelengora)",
      "Jeep safari to Štirinsko Lake",
      "Camping",
      "Dinaric meadows",
      "Camping equipment provided"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival and camping near Orlovačko Lake",
        description: "Meeting in Foča at around 14:00, from where we travel by off-road vehicles to Zelengora. Parking is arranged (at the location shared in the participants' WhatsApp group), and the first day is spent at a relaxed pace, setting up camp near Orlovačko Lake. The remainder of the day is dedicated to getting to know the terrain, walks to Orlovačko and Jugovo Lake, and relaxed socialising at camp. The first evening is without dinner and reserved for conversation and time by the fire, in the peace of the mountain."
      },
      {
        dayTitle: "Day 2 — Ascent to Bregoč, the highest peak of Zelengora",
        description: "The second day is the centrepiece of the tour. After breakfast we set off on the ascent to Bregoč, the highest peak of Zelengora. The climb takes around three hours and leads over the Kozije Strane ridge, from which wide, open panoramic views open up across the entire Zelengora massif, Maglić, Lebršnik and Volujak.\n\nA lunch pack is provided during the ascent. At the summit and along the route we take breaks for rest and photography, without forcing the pace. The whole day is spent on the mountain, returning to camp in the afternoon. On arrival there is free time for swimming in Orlovačko Lake, rest and relaxation, with dinner and socialising by the fire in the evening."
      },
      {
        dayTitle: "Day 3 — Jeep Safari and return",
        description: "The third day begins with breakfast and packing up camp. This is followed by a jeep safari, carried out in a special open-sided truck with benches, which allows unobstructed views and a genuine experience of driving through the mountain. The safari leads to panoramic points above Kotaričko Lake, after which there is a short hike to Štirinsko Lake. Here we take a break for rest and swimming for those who wish. After the excursion we return to camp, collect the equipment, get into the off-road vehicles and return to Foča, where the tour ends in the early afternoon.\n\nThis tour is designed for everyone who wants to experience Zelengora more slowly and more fully — with lakes, summits, silence and the feeling of truly being in the mountain, not just passing through it."
      }
    ],
    includes: [
      "Guide",
      "Transfer from Foča and return",
      "Jeep safari transfer",
      "2 nights camping",
      "4 meals",
      "Camping equipment",
      "Entry fees"
    ],
    excludes: [
      "Personal equipment",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Is the tour suitable for beginners?",
        a: "The tour is designed for people with moderate fitness. The ascent to Bregoč takes around three hours and is not technically demanding, but does involve longer walking on mountain terrain. The pace is adapted to the group and speed is not forced. If you have doubts about your readiness, feel free to contact us before booking."
      },
      {
        q: "Will I receive additional information before departure?",
        a: "Yes. All participants will be added to the Zelengora tour WhatsApp group a few days before departure. In the group you will receive precise information about the meeting point, schedule, gear list, weather forecast and all additional advice and instructions from the guide. We are also available for any questions before the tour."
      },
      {
        q: "What if the weather is bad?",
        a: "Mountain weather can change quickly. Safety is our priority and the programme is always adapted to conditions on the ground. In the event of bad weather the guide may adjust the order or content of activities, with participants informed in advance, including via the WhatsApp group."
      }
    ]
  },
  {
    id: "3",
    slug: "rafting-tarom-na-nas-nacin",
    title: "Rafting the Tara — Our Way",
    category: "popular",
    location: "Tara River / Foča",
    shortDescription: "A unique rafting adventure through the Tara River canyon with additional activities and unforgettable moments.",
    aboutTour: "This tour takes you through the spectacular Tara River canyon, combining the adrenaline of rafting with nature, great group energy and the feeling of having truly escaped the city.\n\nEverything is organised so that you can simply enjoy: we go in smaller groups, with licensed guides, clear safety rules and safety always first.\n\nThe price includes entry fees and all key organisational costs (rafting equipment, transfer), with no hidden charges. Drinks are not included.",
    duration: "3 days / 2 nights",
    difficulty: "Easy",
    price: "On request",
    groupSize: "6–16 people",
    image: "/images/tours/rafting-tara/rafting-hero-card.webp",
    imageAlt: "Rafting the Tara through the canyon – rapids, river and nature",
    highlights: [
      "25 km of rafting",
      "Swimming and jumps",
      "Lunch on the river",
      "Evening music",
      "Options with hiking/zipline/jeep safari"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival at camp and evening socialising",
        description: "Participants arrive directly at the rafting camp, the exact location and directions for which are provided in advance via the participants' WhatsApp group. Arrival is planned for the afternoon and evening.\n\nOn arrival there is check-in, a short group introduction and dinner. The evening is reserved for relaxed socialising with live music, conversation and getting to know each other, without obligations or rushing. Overnight at camp."
      },
      {
        dayTitle: "Day 2 — Rafting adventure",
        description: "After a restful morning there is breakfast at camp. Then the complete rafting equipment is issued (wetsuits, life jackets, helmets) and a short safety briefing is held by the skippers and guides.\n\nWe then travel by off-road vehicles to the rafting starting point. The descent of the Tara takes the whole day and is organised at a relaxed pace, with stops for rest, swimming and photography. Lunch is organised on the river during the descent itself, which means the day passes without time pressure and without being tied to exact return times to camp.\n\nRafting is a combination of adrenaline, nature and enjoyment of the Tara canyon, with constant accompaniment from experienced skippers.\n\nAfter the descent we return to camp. Following showers and rest there is dinner, and the evening is again reserved for socialising and live music."
      },
      {
        dayTitle: "Day 3 — Breakfast and farewell",
        description: "In the morning we have breakfast at camp. After breakfast there is free time, packing and departure of participants, bringing the rafting arrangement to a close."
      }
    ],
    includes: [
      "Licensed skipper",
      "GoPro recording of the tour",
      "Rafting equipment (boat, paddles, life jacket, helmet)",
      "2 nights accommodation",
      "All meals during the tour",
      "Tourist taxes"
    ],
    excludes: [
      "Personal equipment (swimwear, shorts)",
      "Additional activities (hiking, zipline, jeep safari)",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Do I need rafting experience?",
        a: "No, this tour is suitable for beginners as well. Our guides will brief you on everything you need to know and ensure your safety throughout the tour."
      },
      {
        q: "Will I receive all information before arriving?",
        a: "Yes. All participants will be added to the Tara Rafting WhatsApp group a few days before arrival. In the group you will receive the exact camp location, directions, schedule, packing list and all important information and advice from the guides."
      },
      {
        q: "Where is lunch served during rafting?",
        a: "Lunch is organised on the river, during the descent itself. This is why the rafting day passes in a relaxed way, without rushing and without any obligation to return to camp at a specific time."
      },
      {
        q: "Why is the price 'On request'?",
        a: "The price is on request because it depends on the number of participants and the accommodation structure. Depending on whether more people share one bungalow or a smaller number of people per unit is preferred, the total price may differ. Larger groups and shared accommodation usually allow a lower price per person, while fewer people or a more comfortable arrangement affects the price upward. This way we can offer each team or group the most favourable and realistic option, with no hidden costs."
      }
    ]
  },
  {
    id: "4",
    slug: "porodicni-vikend-tjentiste-zelengora",
    title: "Family Weekend – Tjentište and Zelengora",
    seoTitle: "Family Weekend in Sutjeska NP – Tjentište & Zelengora | Udahni Avanturu",
    category: "popular",
    location: "Tjentište / Zelengora",
    shortDescription: "A specially designed family tour that allows all family members to enjoy nature and learn about their surroundings.",
    aboutTour: "This family tour takes you through Tjentište and Zelengora — educational walks, activities for children and enjoyment of nature for the whole family.\n\nEverything is organised so that you can simply enjoy: we go in smaller groups, with licensed guides, clear safety rules and safety always first.\n\nThe price includes entry fees and all key organisational costs (transfer, camping equipment) — with no hidden charges. Drinks are not included.",
    duration: "3 days / 2 nights",
    difficulty: "Easy",
    price: "On request",
    groupSize: "4–30 people",
    image: "/images/tours/porodicni-vikend-tjentiste-zelengora/porodicni-vikend-zelengora-tjentiste1.webp",
    imageAlt: "Family weekend at Tjentište and Zelengora – nature and walks",
    highlights: [
      "Educational walks",
      "Family relaxation",
      "Tjentište monument",
      "Zelengora lakes"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival and getting to know Tjentište",
        description: "Participants arrive at Tjentište in the afternoon. After check-in there is a relaxed group introduction and a walk through the Valley of Heroes, with a visit to the Sutjeska Battle Monument. The first day's programme is relaxed and family-friendly, without rushing or obligations.\n\nFor those who arrive early, there is the option of using the outdoor swimming pool at Tjentište, which is especially fun for children. The evening is reserved for socialising, rest and getting acquainted in the peaceful natural surroundings."
      },
      {
        dayTitle: "Day 2 — Zelengora and the lakes (easy family day)",
        description: "After breakfast we set off toward Zelengora. The day is designed as a light excursion, without demanding ascents or high elevations. We visit Orlovačko Lake and the surrounding area, with short walks and time in nature.\n\nThe programme is adapted for children — there is plenty of space for play, movement, breaks and time in clean mountain air. We do not go to summits or do demanding tours, but spend the day at a slow pace, walking, taking photos and enjoying the landscapes of Zelengora.\n\nReturn to Tjentište is planned for the afternoon. On return there is rest, free time and dinner. The evening is set aside for relaxation and family socialising."
      },
      {
        dayTitle: "Day 3 — Breakfast and end of the tour",
        description: "In the morning we have breakfast, after which the family weekend officially ends. For those who have time and wish to stay longer, there is the option of additional time at Tjentište, including swimming in the pool and relaxing before the journey home."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Tjentište and return",
      "2 nights",
      "3 meals",
      "All entry fees"
    ],
    excludes: [
      "Personal equipment",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "What ages of children is the tour suitable for?",
        a: "The tour is designed for children aged 4 to 14, but all family members can enjoy it. Activities are adapted for different age groups."
      },
      {
        q: "Is it safe for children?",
        a: "Absolutely. The terrain is easy and safe, and all activities are supervised."
      },
      {
        q: "What does the catering look like during the weekend?",
        a: "The price includes breakfasts and dinners at Tjentište. During the time on Zelengora there is no lunch pack, as the programme is light and adapted for children, and return to Tjentište is planned around dinner time. If the family has special dietary requirements, this is arranged in advance."
      },
      {
        q: "How does the pricing for children work?",
        a: "The price depends on the number of adults and children in the group. Contact us for a detailed offer tailored to your family."
      }
    ]
  },
  {
    id: "vikend-durmitor-01",
    slug: "vikend-na-durmitoru",
    title: "Weekend on Durmitor",
    seoTitle: "Durmitor Weekend – Cabins with Hot Tubs & Guided Hikes | Udahni Avanturu",
    category: "popular",
    location: "Žabljak / Durmitor NP",
    image: "/images/tours/predivan-pogled-sa-vidikovca-na-durmitoru.webp",
    imageAlt: "Weekend on Durmitor – view from a viewpoint over the Durmitor massif",
    imagePosition: "center 60%",
    shortDescription:
      "Your tour, your rules. Cabins with outdoor hot tubs in Žabljak, a licensed guide and activities of your choice — Prutaš, Crvena Greda or Black Lake.",
    aboutTour:
      "There are places where everything slows down. Where the morning smells of pine and mountain air, and the evening ends in the warm water of a hot tub while Durmitor stands in front of you, quiet and immense. Žabljak is one of those places, and we found accommodation that matches it.\n\nThe cabins sit in one of the most beautiful spots in Žabljak. Each has its own kitchen, bathroom and living room. Outside, there are hot tubs looking straight at the Durmitor massif. One of the best views in Žabljak, and we say that without hesitation.\n\nThis tour has no fixed programme — you choose. One night or two, activities of your choice, a schedule that suits you. We organise everything, and the guide is with you as agreed.",
    duration: "1–2 nights / by arrangement",
    difficulty: "Easy - Moderate",
    price: "On request",
    groupSize: "2+ people",
    meetingPoint: "Žabljak – you arrive on your own; the exact location of the cabins is shared in the WhatsApp group.",
    highlights: [
      "Cabins with outdoor hot tubs",
      "View of the Durmitor massif",
      "Ascent of Prutaš (2,393m)",
      "Crvena Greda viewpoint",
      "Black Lake – UNESCO World Heritage",
      "Žabljak town visit",
      "Licensed guide with you on every activity",
      "Programme entirely of your choice"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival and check-in",
        description:
          "Guests arrive in Žabljak and check in to the cabins. Free afternoon to rest, take a first walk around Black Lake or sit in the hot tub facing Durmitor. Dinner and a chat with the guide about the next day — Prutaš, Crvena Greda or Black Lake, you choose."
      },
      {
        dayTitle: "Day 2 — Activity of your choice",
        description:
          "After breakfast the chosen activity begins.\n\n**Option A — Ascent of Prutaš (2,393m):** One of the most beautiful peaks of Durmitor. The climb takes about 3.5 hours, with a panorama that takes your breath away — the Durmitor massif, Black Lake and the wide landscapes of Montenegro and Bosnia.\n\n**Option B — Crvena Greda:** A spectacular viewpoint you won't forget. An easier option, just as impressive.\n\n**Option C — Black Lake:** UNESCO World Heritage, a walk through pine forest to the emerald lake below Međed.\n\n**Option D — Žabljak visit:** The centre of Durmitor, local atmosphere, mountain-town feel.\n\nBack at the cabins: free time, hot tub, rest."
      },
      {
        dayTitle: "Day 3 — Departure (or one more day by arrangement)",
        description:
          "Breakfast and a slow pack-up. For those who want to stay another day, we organise a second activity of your choice. No rush, no pressure — Durmitor isn't going anywhere."
      }
    ],
    includes: [
      "Accommodation in a cabin with an outdoor hot tub",
      "Licensed guide for all activities",
      "Durmitor National Park entry ticket",
      "Programme organised by arrangement"
    ],
    excludes: [
      "Transfer to Žabljak (guests arrive on their own)",
      "Meals by arrangement",
      "Drinks and personal expenses",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "How do I book?",
        a: "Send an enquiry with the number of people and your preferred dates. We send you options — activities, number of nights, meals — and you choose what suits you."
      },
      {
        q: "Do I need hiking experience?",
        a: "Not for Black Lake or the Žabljak visit. For Prutaš and Crvena Greda we recommend good fitness. The guide is always with you."
      },
      {
        q: "How many people can come?",
        a: "Minimum 2 people. The cabins sleep up to 6 — ideal for couples, friends or a small family."
      },
      {
        q: "When can we use the hot tub?",
        a: "The hot tub is available throughout your stay — morning, afternoon and evening. It's best in the evening after an activity, looking out at Durmitor."
      }
    ]
  },
  {
    id: "vikend-divljina-01",
    slug: "vikend-u-divljini",
    title: "Weekend in the Wild",
    seoTitle: "Weekend in Sutjeska NP – Trnovačko Lake or Perućica | Udahni Avanturu",
    category: "popular",
    location: "Sutjeska NP / Tjentište",
    imagePosition: "center 30%",
    image: "/images/tours/vikend-divljina/vikend-u-divljini-hero.webp",
    imageAlt: "Weekend in the Wild – Sutjeska National Park, Tjentište",
    shortDescription:
      "Three days in the heart of Sutjeska NP. Trnovačko Lake, katuns without electricity or signal, Perućica viewpoint and Zelengora. We take care of everything.",
    aboutTour: `A weekend done right.

Three days in the heart of Sutjeska National Park — one of the last untouched natural reserves in Europe. No complicated logistics, no extensive planning. You tell us what you want, we take care of the rest.

Friday is for arrival and first impressions. Tjentište welcomes you with the Valley of Heroes, the Sutjeska river and the largest open-air swimming pool in the Balkans. In the evening, relaxed music and socialising at camp.

Saturday is yours — you choose between two options. Trnovačko Lake, one of the most beautiful high-altitude lakes in the Balkans, heart-shaped on the border of Bosnia and Herzegovina and Montenegro. Or Perućica Rainforest and Skakavac Waterfall — one of only two remaining primeval forests in Europe, and a waterfall dropping 75 metres straight down. Both options are included in the price.

Sunday is for Zelengora — if you want. A relaxed tour to Borić viewpoint and Donje Bare mountain lakes. Those who prefer can have free time and head home whenever they are ready.

Accommodation is also your choice — a bungalow with shared bathroom or a tent (equipment provided). The difference is just €20.`,
    duration: "3 days / 2 nights",
    difficulty: "Easy - Moderate",
    price: "from 150€ per person",
    groupSize: "6–30 people",
    highlights: [
      "Accommodation at Tjentište camp — bungalow or tent",
      "Saturday: Trnovačko Lake OR Perućica Rainforest (your choice)",
      "Sunday: Zelengora — Borić viewpoint and Donje Bare",
      "5 meals (2 breakfasts + 1 dinner) + 2 lunch packs",
      "Off-road vehicle transfers",
      "Sutjeska NP and Piva Nature Park entry fees",
      "Licensed guides",
      "€50 deposit, remainder on arrival",
    ],
    itinerary: [
      {
        dayTitle: "Day 1 (Friday) — Arrival and first impressions",
        description:
          "Arrival at camp at any time. Check-in to bungalow or tent.\n\nFree time to explore Tjentište — the Sutjeska Battle Monument, one of the most impressive monumental sculptures in Europe. The Memorial Complex and Sutjeska NP Museum. A walk along the Sutjeska river, crystal clear water and untouched nature. The largest open-air swimming pool in the Balkans.\n\nIn the evening, relaxed music and socialising at camp.",
      },
      {
        dayTitle: "Day 2 (Saturday) — Hiking | You choose",
        description:
          "Breakfast at the camp restaurant from 07:00 to 08:00. After breakfast we collect lunch packs and depart by off-road vehicles at 08:15.\n\nOPTION A — Heart-shaped Trnovačko Lake\nHiking from Prijevor to Trnovačko Lake — 5 kilometres one way, around 1h 40min walking. One of the most beautiful high-altitude lakes in the Balkans, on the border of Bosnia and Herzegovina and Montenegro. Free time at the lake, viewpoint and an unforgettable view. Lunch packs included. Included in the tour price.\n\nOPTION B — Perućica Rainforest\nOne of only two remaining primeval forests in Europe. We walk to Skakavac Waterfall which falls from a height of 75 metres and return by the same path. This tour is more demanding than Trnovačko Lake. Lunch packs included. Included in the tour price.\n\nEvening: return to camp, dinner and free time.",
      },
      {
        dayTitle: "Day 3 (Sunday) — Zelengora, Borić viewpoint and Donje Bare",
        description:
          "Breakfast at the camp restaurant from 08:00 to 09:00. We depart by off-road vehicles toward Zelengora.\n\nBorić viewpoint — one of the finest viewpoints in Sutjeska NP. From Borić you can see the Sutjeska canyon, Maglić, Volujak, Jahorina and Treskavica. We continue to Donje Bare mountain lakes. For those who want more — ascent to Uglješin vrh (1h30min, panorama in every direction).\n\nLunch packs included. We finish around 15:00 and return to camp. Departure for home.",
      },
    ],
    includes: [
      "2 nights accommodation at Tjentište camp (bungalow or tent of your choice)",
      "3 meals (2 breakfasts + 1 dinner at camp restaurant)",
      "2 lunch packs (Saturday and Sunday)",
      "Off-road vehicle transfers",
      "Licensed guides",
      "Sutjeska NP and Piva Nature Park entry fees",
      "Tent equipment (if tent option selected)",
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack)",
      "Drinks",
      "Costs outside the programme",
    ],
    faqs: [
      {
        q: "Which accommodation should I choose — bungalow or tent?",
        a: "The bungalow (170€) has a shared bathroom at the camp — more comfortable, in a solid structure. The tent (150€) uses our equipment, set up at the camp, with camp toilets. Both options have the same programme and the same meals. If you need a room with a private bathroom, contact us to check availability.",
      },
      {
        q: "Which Saturday activity should I choose — Trnovačko Lake or Perućica?",
        a: "Trnovačko Lake is the easier option — 5km walking one way, around 1h 40min. Suitable for all ages. Perućica is more demanding — a longer tour through the rainforest to Skakavac Waterfall (75m). If you are in good physical shape and have never been in a primeval forest — Perućica is an unforgettable experience. If you are coming with children or prefer a lighter tour — Trnovačko Lake.",
      },
      {
        q: "How do I book?",
        a: "Contact us on WhatsApp +387 65 797 200 or by email at udahniavanturu@gmail.com. Tell us your dates and which accommodation you prefer (bungalow or tent). Booking is confirmed with a €50 deposit per person, the remainder is paid on arrival.",
      },
      {
        q: "Can children join this tour?",
        a: "Yes, the tour is suitable for children accompanied by parents. The programme is flexible — we adapt the pace to the group.",
      },
    ],
  },
  // PREMIUM TOURS
  {
    id: "5",
    slug: "tura-za-malo-jace-ljude-maglic-trnovacko-rafting",
    title: "For the Stronger Ones – Maglić, Trnovačko Lake and Tara Rafting",
    seoTitle: "Maglić, Trnovačko Lake & Tara Rafting Adventure | Udahni Avanturu",
    category: "premium",
    location: "Sutjeska NP / Trnovačko / Maglić / Tara",
    shortDescription: "A demanding combined tour that brings together hiking, camping and rafting for experienced adventurers seeking a real challenge.",
    aboutTour: "This tour is for those who want more than a classic adventure. The combination of Maglić, Trnovačko Lake and Tara rafting is a physically demanding but extraordinarily rich experience, with powerful landscapes, serious ascents and a complete departure from the comfort zone.\n\nThe group is intentionally small — a maximum of 8, possibly up to 15 participants — in order to maintain the quality of the experience, safety and a genuine team spirit. This is not a mass tour. This is an adventure for people who know why they come to the mountains.",
    duration: "3 days / 2 nights",
    difficulty: "Demanding",
    price: "235€ per person",
    groupSize: "max 16",
    image: "/images/tours/premium/top-tura-rafting-tarom-maglic-perucica.webp",
    imageAlt: "Maglić, Trnovačko Lake and Tara rafting – premium nature adventure",
    highlights: [
      "Camping at Prijevor",
      "Ascent to Maglić",
      "Descent to Trnovačko Lake",
      "Tara rafting",
      "Perućica rainforest viewpoints"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival in Foča and camping at Prijevor",
        description: "On the first day we arrive in Foča in the afternoon and continue toward Prijevor, at an elevation of over 1,500 metres. We pitch camp directly below Maglić, in a raw and powerful mountain setting. Together we prepare dinner, rest and sleep under the stars, in the complete silence of the mountain."
      },
      {
        dayTitle: "Day 2 — Ascent to Maglić – Trnovačko Lake",
        description: "The second day is the central and most demanding part of the tour. After breakfast we set off on a circular route toward Maglić, one of the most beautiful and attractive hiking routes in the region. The ascent takes around 2.5 hours and is physically demanding. This tour is not for basic fitness — good physical condition and the will for a serious climb are required.\n\nThe route passes through Sutjeska National Park and Piva Nature Park. From Maglić we continue to the viewpoint above Trnovačko Lake, then descend directly to the shore of the lake. Here we take a longer break for rest and refreshment — coffee, tea, beer or rakija — with lunch packs and time to take in the surroundings.\n\nAfter the rest we return toward Prijevor. In the late afternoon, at sunset, views open up toward Vranjak, Zelengora, Lebršnik, Jahorina and Treskavica. The evening is again spent at camp, with dinner, conversation and reflection on one of the most powerful hiking days you can experience."
      },
      {
        dayTitle: "Day 3 — Tara rafting and end of the adventure",
        description: "On the third day we rise early, pack up camp and set off toward the Tara. On arrival at the rafting camp there is breakfast, issuing of complete rafting equipment and preparation for the descent. Rafting the Tara takes the whole day, without rushing or time pressure. The river, the canyon, pauses, enjoyment and a complete contrast to the mountain.\n\nIn the late afternoon we return to camp, change, shower and end the tour.\n\nThis is a powerful, intense and unforgettable adventure. A tour full of contrasts — high summits, the most beautiful lake in the region and the mighty Tara River. Designed for those who want a real story, not just an excursion. Whoever joins this tour carries it with them long after returning home."
      }
    ],
    includes: [
      "Experienced licensed guide",
      "Transfer from Foča and return",
      "2 nights camping",
      "All meals during the tour (5 meals)",
      "Rafting equipment",
      "Camping equipment",
      "Entry tickets for Sutjeska NP and Piva Nature Park"
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack, swimwear)",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Will we receive detailed information before departure?",
        a: "Yes. All participants will be added to the tour WhatsApp group a few days before departure. In the group you will receive precise information about equipment, weather forecast, logistics, schedule and all important instructions. We will also clarify the final details before arrival."
      },
      {
        q: "What is the group size and why is it small?",
        a: "The group is intentionally small — ideally 8 participants, maximum up to 15. A smaller group means greater safety, better organisation, a stronger team feeling and a higher quality experience on demanding terrain. This is not a mass tour and was never intended to be."
      },
      {
        q: "Is rafting demanding after the mountain section?",
        a: "Tara rafting is not technically demanding and represents a perfect contrast to the hiking part of the tour. The descent is organised with experienced skippers, in safe boats, with breaks and without rushing. After two days in the mountains, rafting comes as a powerful but enjoyable conclusion to the adventure."
      },
      {
        q: "What level of fitness is required?",
        a: "Good physical fitness is required for this tour, but it is not about extreme or technical mountaineering. The ascent to Maglić follows the most well-known and frequently used route, which is technically more demanding in certain sections and includes steeper terrain with fixed cables to assist movement.\n\nThe tour is demanding in terms of distance and elevation gain, but we move at a controlled pace, with breaks and clear instructions from the guide. With basic hiking experience, good fitness and the ability to move safely on steeper terrain, most physically prepared participants can complete this route without difficulty. It is important to feel stable on steeper ground and to be ready for a serious mountain day."
      }
    ]
  },
  {
    id: "P-hrcavka-perucica-01",
    slug: "hrcavka-perucica-kanjoning-prasuma-skakavac",
    title: "Hrčavka Canyoning + Perućica Rainforest and Skakavac Waterfall",
    seoTitle: "Hrčavka Canyoning & Perućica Rainforest Tour, Bosnia | Udahni Avanturu",
    category: "premium",
    location: "Tjentište / Sutjeska NP / Hrčavka Canyon / Perućica Rainforest",
    image: "/images/tours/premium/kanjoning-prasuma-perucica.webp",
    imageAlt: "Hrčavka canyoning and Perućica rainforest to Skakavac Waterfall – premium tour in Sutjeska NP",
    imagePosition: "center 55%",
    shortDescription: "Premium weekend arrangement: canyoning in Hrčavka and a visit to the Perućica rainforest and Skakavac Waterfall, with accommodation at Tjentište, meals and an evening by the fire.",
    aboutTour: "This adventure combines the wild Hrčavka canyon and the Perućica rainforest — two completely different but equally powerful natural units of Sutjeska National Park. The programme is designed for people who want an active, rich and authentic tour, without unnecessary strain, but with a genuine experience of nature.\n\nThe tour is dynamic, varied and full of contrasts — from water, rocks and jumps in the canyon, to the silence of the rainforest and the mighty Skakavac Waterfall. Ideal for those who want something more than a classic excursion, but without extreme risks.",
    duration: "3 days / 2 nights",
    difficulty: "Moderate",
    price: "255€ per person",
    groupSize: "8–13 people",
    discount: "4+ people - 10% discount",
    highlights: [
      "Hrčavka canyoning (longer route, approx. 5–6 hours)",
      "Perućica rainforest",
      "Skakavac Waterfall",
      "Accommodation at Tjentište",
      "Evening socialising by the fire",
      "Complete canyoning equipment included (highest standards)"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival at Tjentište and a relaxed afternoon",
        description: "Participants arrive at Tjentište in the afternoon. After check-in into the bungalows there is a short break and free time. The first day is light and relaxed — a walk through the Valley of Heroes, a visit to the Sutjeska Battle Monument and getting to know the surroundings.\n\nIn the evening there is an organised dinner, followed by relaxed socialising and unwinding, without rushing, with conversation and enjoyment of the Tjentište atmosphere."
      },
      {
        dayTitle: "Day 2 — Hrčavka Canyoning (longer and more spectacular route)",
        description: "Breakfast. Departure for canyoning in Hrčavka (approx. 4 hours). Return to base, dinner and free time. Overnight."
      },
      {
        dayTitle: "Day 3 — Perućica Rainforest and Skakavac Waterfall",
        description: "The third day begins with breakfast, after which we set off to explore the Perućica rainforest. The walk leads toward Skakavac Waterfall, one of the most impressive natural sites in this area.\n\nIt takes around two hours to reach the waterfall, while the return is slightly longer, around two and a half hours. The terrain is more demanding in places, but with good trainers or hiking boots it is no problem for physically fit participants. We walk through dense forest, alongside streams and old trails, in a setting that leaves a strong impression.\n\nLunch packs are provided for this day. After returning from Perućica the tour ends, with a sense of a complete, powerful and rich adventure.\n\nThis tour is a superb combination of water, forest and canyon. It is not extreme, but it is intense and rich in experience. Ideal for those who want to feel the wild nature of Sutjeska from multiple perspectives and bring home a memory that stays with them."
      }
    ],
    includes: [
      "Accommodation at Tjentište (2 nights)",
      "Breakfast (Saturday), lunch pack, dinner (Saturday), breakfast (Sunday), lunch pack",
      "Licensed guide and tour organisation",
      "Complete canyoning equipment (highest standards)",
      "Safety briefing and support during activities"
    ],
    excludes: [
      "Perućica entry fee, €35 per person (paid at the entrance, also covers Sutjeska NP entry)",
      "Drinks",
      "Personal equipment",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "How physically demanding is canyoning?",
        a: "Canyoning lasts around six hours and involves moving through water, crossing natural obstacles and constant movement, but without extreme technical sections. The pace is adapted to the group, with breaks. Solid fitness and readiness for a longer active day are required, but not peak physical condition."
      },
      {
        q: "What equipment is provided for canyoning?",
        a: "The price includes a wetsuit, helmet, safety vest and all necessary technical equipment for passing through the canyon. Participants need to bring swimwear, a towel and water shoes or trainers that can get wet. All detailed instructions about equipment are provided in advance."
      },
      {
        q: "Is the visit to Perućica demanding?",
        a: "The visit to the Perućica rainforest and Skakavac Waterfall is more demanding in hiking terms, but technically straightforward. The walk takes around two hours to the waterfall and around two and a half hours back. With good trainers or hiking boots, movement is safe and stable. No special technique is required, just attention and fitness."
      },
      {
        q: "Will we receive all information before arriving?",
        a: "Yes. All participants will be added to the tour WhatsApp group a few days before departure. In the group you will receive precise information about the programme, schedule, equipment, weather forecast and all important instructions. You can also ask questions and receive additional clarification there."
      }
    ]
  },
  {
    id: "P-teambuilding-01",
    slug: "teambuilding-sutjeska",
    title: "Team Building in the Heart of Nature – Sutjeska NP",
    seoTitle: "Team Building in Sutjeska National Park, Bosnia | Udahni Avanturu",
    category: "premium",
    location: "Sutjeska NP / Tjentište / Foča",
    image: "/images/sezona2026/ekipa-terasa-trnovacko-jezero.webp",
    imageAlt: "Group on the terrace at Trnovačko Lake – team building in nature",
    imagePosition: "center 60%",
    shortDescription:
      "Real team building doesn't happen in a room with a projector. It happens on the river, on the mountain, in the canyon — where people show who they really are.",
    aboutTour: `Fifteen years in tourism taught us one thing: a team that has spent a night in tents at Trnovačko Lake, made it through a canyon or climbed Maglić goes back to the office different. Not because they talked about teamwork — but because they lived it.

Sutjeska National Park is the perfect setting for that. No signal, no emails, no office walls. Just nature, a challenge and a team that has to work together.

One of the most popular options is camping at Trnovačko Lake. Tents on the shore of one of the most beautiful lakes in the Balkans, sleeping under the stars, a morning swim in clear water and a cold beer straight from the spring. No phones, no emails, no pressure. Just people, a fire and conversation that goes late into the night. That's where a team really gets to know each other.

We organise programmes for groups of every size, from 2 to 100+ people. Rafting on the Tara our own way, Hrčavka canyoning, a jeep safari on Zelengora, climbing Maglić or Bregoč, horse riding, or a mix of everything. Bungalow accommodation at Tjentište, conference rooms, meals, transfers — we organise everything from A to Z.

Every programme is built around the group. Get in touch with the number of people and your dates, and we'll propose a programme that makes sense for you.`,
    duration: "3 days / 2 nights (by arrangement)",
    difficulty: "By arrangement",
    price: "On request",
    groupSize: "2–100+ people",
    meetingPoint: "Foča or Tjentište, by arrangement.",
    highlights: [
      "Rafting on the Tara – our own way",
      "Hrčavka canyoning",
      "Camping at Trnovačko Lake (no signal, no electricity)",
      "Ascent of Maglić or Bregoč",
      "Jeep safari on Zelengora",
      "Horse riding",
      "Bungalow accommodation at Tjentište",
      "Conference rooms",
      "Programme tailored to the group",
      "Petar – licensed mountain guide, 8 years of experience"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Arrival and the first adventure",
        description:
          "The group arrives at Tjentište or in Foča. Check-in, a short briefing and straight into the first activity — rafting, canyoning or a jeep safari, depending on what we agree. Evening by the fire, dinner and the first real chance for the team to get to know each other — far from the office."
      },
      {
        dayTitle: "Day 2 — The main challenge",
        description:
          "The central day of the programme. Climbing Maglić, camping at Trnovačko Lake, canyoning or a combination of activities — all agreed with the group. A full day in nature, no phones, no pressure. Just the challenge and the team."
      },
      {
        dayTitle: "Day 3 — Wrap-up and return",
        description:
          "Breakfast, one last activity of your choice (horse riding, a walk in Perućica or an easy jeep safari) and the trip home. The team that leaves is not the same one that arrived."
      }
    ],
    includes: [
      "Accommodation at Tjentište (bungalows)",
      "All meals during the programme",
      "Licensed guide – Petar (8 years of experience)",
      "Transfers during the programme",
      "All activities as agreed",
      "Conference room (if needed)",
      "Sutjeska NP fees"
    ],
    excludes: ["Drinks", "Personal expenses", "Costs outside the programme"],
    faqs: [
      {
        q: "How does the organisation process work?",
        a: "Get in touch with the number of people and your preferred dates. We propose a programme and a price. Once agreed, we organise everything from A to Z — accommodation, activities, meals and transfers."
      },
      {
        q: "Can you organise for a large group of 50+ people?",
        a: "Yes. We organise programmes for groups of all sizes — from 2 to 100+ people. For larger groups we build a custom programme with several activities running in parallel."
      },
      {
        q: "Do you have conference rooms?",
        a: "Yes, conference rooms are available at Tjentište. We can combine outdoor activities with work sessions, depending on what your company needs."
      },
      {
        q: "Can the programme be just one day?",
        a: "Yes, we also organise one-day programmes. Tell us the number of people and we'll suggest the best option for your team."
      }
    ]
  },
  {
    id: "P-durmitor-01",
    slug: "durmitorski-prsten-via-ferata-piva-prutas-kajk-pivsko-jezero",
    title: "Durmitor Ring + Via Ferrata Piva + Prutaš Summit + Kayaking on Piva Lake",
    seoTitle: "Durmitor Ring – Via Ferrata Piva, Prutaš & Piva Lake | Udahni Avanturu",
    category: "premium",
    location: "Durmitor / Piva (via ferrata) / Prutaš",
    image: "/images/tours/durmitor-aranzman/durmitor.webp",
    imageAlt: "Durmitor Ring, Via Ferrata Piva and Prutaš summit – premium adventure in Montenegro",
    imagePosition: "center 60%",
    shortDescription: "This premium tour combines a via ferrata, high mountain summits and calm water into one powerful, varied experience. Designed for those who want a real adventure — active, rich and unforgettable.",
    aboutTour: "This tour is pure adventure in the fullest sense of the word. A combination of rock, summits and water, designed for people who want to spend a few days being active, powerful and fully engaged, far from everyday life and routine.\n\nThrough Via Ferrata Piva, the ascent to Prutaš and kayaking on Piva Lake, we pass through three completely different natural worlds — vertical cliffs above the canyon, the wide Durmitor highlands and the calm, emerald water of the lake. Each day brings a new experience and a different rhythm, without repetition and without empty time.\n\nVia Ferrata Piva delivers a powerful sense of height and freedom, but with safety and control. It is a perfect introduction to the tour — adrenaline-fuelled but accessible, and challenging enough to awaken focus and team spirit. Driving the Durmitor Ring after the ferrata further amplifies the sense of space and the scale of the mountain.\n\nThe ascent to Prutaš is a day for real mountaineers. Long, open and visually powerful, with panoramas opening in every direction. This is a day that stays with you — not because of speed or numbers, but because of the feeling of moving through a vast mountain space and the views that remain in your mind long after returning.\n\nThe third day brings complete contrast. After rocks and heights, we come to water. Kayaking on Piva Lake is calm, easy and liberating — the ideal conclusion to the tour. Silence, water and a relaxed pace allow all impressions to settle and the adventure to close in the right way.\n\nThis is not a classic excursion or a tourist tour. This is an experience. A tour for people who want to feel nature with their whole body — to climb, walk, paddle and be part of the space they move through. Those who choose this adventure carry it with them long after returning home.",
    duration: "3 days / 2 nights",
    difficulty: "Moderate–Demanding",
    price: "170€ per person",
    groupSize: "6–16 people",
    discount: "",
    highlights: [
      "Durmitor Ring",
      "Via Ferrata Piva",
      "Prutaš summit",
      "Views of Durmitor",
      "Kayaking on Piva Lake"
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Via Ferrata Piva and arrival on Durmitor",
        description: "The group meets in the morning in Foča, from where we drive toward Plužine and the Via Ferrata Piva location. On arrival we collect complete ferrata equipment (harness, helmet, lanyards) and receive a short safety briefing from the guide.\n\nAfter preparation we begin the ascent of Via Ferrata Piva, an attractive and well-marked route that allows safe movement on steep cliffs above the canyon. The route delivers a powerful sense of height and freedom, but is technically well-secured and guided, with constant accompaniment from the guide.\n\nAfter completing the ferrata we return to the vehicles and continue along the Durmitor Ring, one of the most beautiful panoramic roads in the region. In the evening we arrive at accommodation on Durmitor, followed by dinner and rest after an active day."
      },
      {
        dayTitle: "Day 2 — Ascent to Prutaš (2,393m)",
        description: "After breakfast we set off on the ascent to Prutaš, one of the most beautiful and recognisable peaks of Durmitor. This day is entirely devoted to hiking. The ascent takes most of the day and follows open, clear trails, with constant views of the Durmitor peaks and the surrounding expanse.\n\nWe move at a controlled pace, with breaks for rest, hydration and photography. At the summit we take a longer pause to enjoy the panorama, and lunch packs are consumed during the day. After the descent we return to accommodation in the afternoon or evening, followed by dinner and a well-earned rest."
      },
      {
        dayTitle: "Day 3 — Kayaking on Piva Lake and return",
        description: "The third day begins with an early breakfast, after which we descend toward Piva Lake. This part of the tour brings a completely different rhythm — calm, water and relaxation.\n\nOn the lake we spend around 2 to 3 hours kayaking. The kayaking is easy and relaxing, with breaks for swimming, photography and enjoying the silence and colour of the water. After the activity we return toward Foča in our own vehicles, bringing the tour to a close.\n\nThis adventure is powerful, varied and exceptionally rich in experience. It combines rocks, summits and water into one whole and is ideal for those who want more than a classic excursion — three days of nature, movement and genuine adventure."
      }
    ],
    includes: [
      "Licensed guide for hiking and via ferrata",
      "Technical equipment for via ferrata (helmet, harness, lanyards)",
      "Transfers during the programme",
      "Accommodation (2 nights)",
      "Meals as agreed",
      "Kayak rental",
      "Tour organisation"
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack)",
      "Drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Do I need via ferrata experience?",
        a: "We recommend basic fitness and a readiness for a challenge. The via ferrata is manageable with a guide — beginners can participate with proper equipment and instructions."
      },
      {
        q: "Is the technical equipment included?",
        a: "Yes. Helmet, harness and via ferrata set are included. You only need hiking boots and appropriate clothing."
      },
      {
        q: "How demanding is the tour?",
        a: "The tour is moderate to demanding — combining hiking, via ferrata and the ascent to Prutaš with kayaking on Piva Lake. We recommend regular physical activity before departure."
      },
      {
        q: "How do I book?",
        a: "Contact us with your preferred dates. We organise tours by arrangement for groups of 6 to 16 people."
      }
    ]
  },
  // DAY TRIPS
  {
    id: "6",
    slug: "zelengora-uspon-bregoč",
    title: "Zelengora – Bregoč Summit",
    seoTitle: "Bregoč Summit Hike on Zelengora – Day Tour, Sutjeska NP | Udahni Avanturu",
    category: "day-trip",
    location: "Sutjeska NP – Zelengora (Bregoč)",
    imagePosition: "center 70%",
    shortDescription: "A day hike to the highest peak of Zelengora with beautiful views of the surrounding mountains.",
    aboutTour: "The ascent to Bregoč, the highest peak of Zelengora, is a full-day hiking tour with one of the finest panoramic views in Bosnia and Herzegovina. The tour is designed for people who love hiking and want to spend a day in open space, away from the crowds, with views of Maglić, Volujak, Treskavica and Jahorina.",
    duration: "1 day",
    difficulty: "Easy - Moderate",
    price: "70€ per person",
    groupSize: "1–50 people",
    image: "/images/tours/day-trips/zelengora-bregoc.webp",
    highlights: [
      "Bregoč (2017m)",
      "Panoramic views",
      "Zelengora lakes",
      "Dinaric meadows"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Meeting and departure toward Zelengora by off-road vehicles. After arriving at the starting point the ascent to Bregoč begins at an easy and steady pace, with breaks. At the summit we take a longer break for rest, photography and lunch from the lunch pack. Return by the same route, arriving in the afternoon."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "Lunch pack",
      "Entry fees"
    ],
    excludes: [
      "Personal equipment",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "How long does the ascent take?",
        a: "The ascent to Bregoč takes around 2 hours, depending on the group's fitness. The descent takes around 1.5 hours."
      },
      {
        q: "Is special equipment required?",
        a: "No special equipment is required — comfortable footwear and a small backpack are all you need."
      },
      {
        q: "How do I book?",
        a: "Contact us with your preferred date. We organise tours by arrangement, even for just one person."
      }
    ]
  },
  {
    id: "7",
    slug: "zelengora-jezera-vidikovci",
    title: "Zelengora – Lakes and Viewpoints",
    seoTitle: "Zelengora Lakes & Viewpoints Day Tour from Foča",
    category: "day-trip",
    location: "Sutjeska NP – Zelengora",
    imagePosition: "center 70%",
    shortDescription: "An easy guided day tour from Foča to the glacial lakes and viewpoints of Zelengora in Sutjeska National Park. No big climbs, suitable for families and all ages.",
    aboutTour: "Zelengora is the green mountain of Sutjeska National Park, with nine glacial lakes, wide meadows and viewpoints over the Sutjeska canyon. This tour is the gentle way to see it: no big climbs, plenty of time at the water and at the viewpoints.\n\nWe drive from Foča by off-road vehicle onto the mountain and visit Orlovačko Lake, Donje Bare and the viewpoints, with the option of a short walk to Gornje Bare. From the Borić viewpoint you look straight down into the Sutjeska canyon with Maglić in front of you. In August wild blueberries grow along the trails, and chamois are a common sight.\n\nIt is a good choice for families, for older guests and for anyone who wants a day in the mountains without a hard hike.",
    duration: "1 day",
    difficulty: "Easy",
    price: "70€ per person",
    groupSize: "1–50 people",
    image: "/images/tours/day-trips/zelengora-jezera.webp",
    highlights: [
      "Donje Bare",
      "Gornje Bare",
      "Panoramic viewpoints",
      "Zelengora viewpoints"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Departure toward Zelengora and a visit to Orlovačko Lake, Donje Bare and the viewpoints. For those who wish, there is the option of a short walk to Gornje Bare. The day passes without rushing, with breaks for rest, photography and the lunch pack. Return in the afternoon."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "Lunch pack",
      "Entry fees"
    ],
    excludes: [
      "Personal equipment",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Is the tour suitable for beginners?",
        a: "Yes. It is easy and suitable for all ages. The terrain is accessible and needs no special fitness.",
      },
      {
        q: "How many lakes does Zelengora have?",
        a: "Nine glacial lakes. On this tour we visit Orlovačko Lake and Donje Bare, with the option to walk to Gornje Bare.",
      },
      {
        q: "Is there an option to climb Uglješin Vrh?",
        a: "Yes. If the group wants to climb Uglješin Vrh, we can arrange it on the day.",
      },
      {
        q: "Can we see the Bregoč summit too?",
        a: "Bregoč, the highest peak of Zelengora, is a separate tour: the Zelengora and Bregoč summit hike.",
      },
      {
        q: "When is the best time to go?",
        a: "June to October. In August blueberries grow along the trails, and September has the best colours and the fewest people.",
      },
    ],
  },
  {
    id: "8",
    slug: "prasuma-perucica-vodopad-skakavac",
    title: "Perućica Rainforest and Skakavac Waterfall",
    seoTitle: "Perućica Rainforest & Skakavac Waterfall Guided Tour",
    category: "day-trip",
    location: "Sutjeska NP – Perućica Rainforest",
    imagePosition: "center 70%",
    shortDescription: "A guided day tour from Dragoš Sedlo through the heart of Perućica, one of the last primeval forests in Europe, to the 75-metre Skakavac waterfall. Entry with a licensed guide only.",
    aboutTour: "Perućica is a strict nature reserve of about 1,400 hectares in Sutjeska National Park, one of the last primeval forests in Europe. It has never been logged. Some beeches, firs and spruces are more than 300 years old and up to 60 metres tall, and fallen giants lie covered in moss where they dropped.\n\nWe drive from Foča by off-road vehicle to Dragoš Sedlo, leave the vehicles there and walk in with a licensed guide, which is the only way into the reserve. The trail leads through the heart of the forest to Skakavac, a 75-metre waterfall, and to a point right above its free fall. The descent towards the waterfall is steep and can be slippery, so good boots matter.\n\nPerućica is quiet, wet and green, and it feels like nothing else in Europe. Bears, wolves and chamois live here. We are the guests.",
    duration: "1 day",
    difficulty: "Moderate",
    price: "70€ per person",
    groupSize: "1–20 people",
    image: "/images/tours/day-trips/perucica-skakavac.webp",
    highlights: [
      "Perućica rainforest",
      "Skakavac Waterfall",
      "Educational walk",
      "Untouched nature"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Departure is organised from Foča by off-road vehicles, or from Tjentište at the group's request, depending on the arrangement and logistics. We drive to Dragoš Sedlo, where we leave the vehicles and the walking part of the tour begins.\n\nThe walk through the heart of Perućica to the waterfall takes around two hours and leads through dense forest, along ancient trails, streams and impressive natural landscapes. We move at a moderate pace, with several short breaks for rest, photography and enjoying the silence of the forest.\n\nOn arriving at Skakavac Waterfall we take a longer rest. Time is set aside for relaxation, photos and lunch from the lunch pack, with views of the powerful waterfall and the nature surrounding it.\n\nAfter the rest we return by the same or an agreed trail, depending on conditions and the guide's assessment. Return is planned for the afternoon, with a sense of complete immersion in a unique natural setting."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "Lunch pack",
      "Educational content"
    ],
    excludes: [
      "Perućica entry fee, €35 per person (paid at the entrance, also covers Sutjeska NP entry)",
      "Personal equipment",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Can I visit Perućica without a guide?",
        a: "No. Perućica is a strict nature reserve and the forest interior can only be entered with a licensed guide.",
      },
      {
        q: "What makes the Perućica rainforest special?",
        a: "It is one of the last primeval forests in Europe, never logged, with trees over 300 years old and up to 60 metres tall. Its crown is the 75-metre Skakavac waterfall.",
      },
      {
        q: "How long does the walk take?",
        a: "Around 2 hours on foot from Dragoš Sedlo to Skakavac waterfall, and the same back. The whole tour from Foča takes 6 to 7 hours.",
      },
      {
        q: "How much is the entry fee?",
        a: "€35 per person, paid at the entrance. It also covers entry to Sutjeska National Park.",
      },
      {
        q: "Is the trail difficult?",
        a: "It is not technical, but the descent towards the waterfall is steep and can be slippery. Normal fitness and hiking boots with good grip are enough.",
      },
      {
        q: "When is the best time to visit?",
        a: "May to October. The forest is lushest in summer and the waterfall is strongest after rain.",
      },
    ],
  },
  {
    id: "9",
    slug: "kanjoning-hrcavka",
    title: "Hrčavka Canyoning",
    seoTitle: "Hrčavka Canyoning in Sutjeska National Park, Bosnia | Udahni Avanturu",
    category: "day-trip",
    location: "Sutjeska NP – Hrčavka Canyon",
    shortDescription: "An adrenaline-fuelled day canyoning adventure through the Hrčavka river canyon with jumps, swimming and abseiling.",
    aboutTour: "Canyoning in Hrčavka is a dynamic and highly attractive adventure through water, waterfalls and narrow passages. The tour is exciting but not extreme, and with guides and equipment provides a safe and powerful experience.",
    duration: "1 day",
    difficulty: "Moderate",
    price: "130€ per person",
    groupSize: "1–12 people",
    image: "/images/tours/day-trips/kanjoning-hrcavka.webp",
    highlights: [
      "Canyoning through Hrčavka",
      "Cliff jumps",
      "Swimming in natural pools",
      "Abseiling down waterfalls"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Arrival at the starting point, changing and collecting complete canyoning equipment. Entry into the canyon and passage through the longer, more varied route that takes several hours. Breaks are taken during the tour and the lunch pack is consumed inside the canyon. Exit from the canyon and return in the afternoon."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "Canyoning equipment (life jacket, helmet, wetsuit)",
      "Lunch packs",
      "Entry fees"
    ],
    excludes: [
      "Personal equipment (swimwear, etc.)",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Do I need canyoning experience?",
        a: "No, but we recommend good basic fitness and the ability to swim. Our guides will brief you on everything you need."
      },
      {
        q: "Is it safe?",
        a: "Yes, all activities are supervised by experienced licensed guides. We use professional equipment and adhere to all safety standards."
      },
      {
        q: "What should I bring?",
        a: "Swimwear, dry clothes for after the activity, and sun cream."
      }
    ]
  },
  {
    id: "10",
    slug: "trnovacko-jezero",
    title: "Trnovačko Lake",
    seoTitle: "Trnovačko Lake Guided Day Hike from Foča",
    category: "day-trip",
    location: "Trnovačko Lake / Sutjeska NP",
    shortDescription: "A guided day hike from Foča to Trnovačko Lake, the heart-shaped glacial lake beneath Maglić on the Bosnia–Montenegro border. Easy trail, time to swim, entry fees included.",
    aboutTour: "Trnovačko Lake lies at 1,517 metres beneath Maglić, the highest peak in Bosnia and Herzegovina. The lake is on the Montenegrin side of the border, but you reach it through Sutjeska National Park in Bosnia, without a border crossing. It is a glacial lake shaped like a heart, surrounded by Maglić, Volujak and Bioč.\n\nWe drive from Foča by off-road vehicle to Prijevor, past the Perućica rainforest viewpoints, and walk 1.5 hours to the lake past shepherd huts that are still lived in every summer. At the lake there is time to swim, rest, have a coffee or a cold beer at the small mountain café, and climb to the viewpoint where the heart shape is clearest.\n\nThis is the relaxed way to see Trnovačko: no summit, no rush, a day on the mountain that anyone with normal fitness can enjoy.",
    duration: "1 day",
    difficulty: "Moderate",
    price: "75€ per person",
    transport: "Off-road vehicle from Foča and back is included. Staying in Sarajevo? On Sundays in July and August we run a day trip from Sarajevo.",
    groupSize: "1–50 people",
    image: "/images/tours/day-trips/trnovacko-jezero.webp",
    highlights: [
      "Trnovačko Lake",
      "Viewpoints",
      "Swimming in the lake",
      "Entry fees included",
      "Time at Prijevor",
      "Perućica rainforest viewpoints"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Departure by off-road vehicles toward Prijevor, followed by a hike to Trnovačko Lake (around one and a half hours). On arrival there is free time for walking, rest and lunch from the lunch pack. For those interested there is the option of a short walk to the viewpoint above the lake. Return by the same route."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "Lunch pack",
      "Entry fees for Sutjeska NP and Piva Nature Park"
    ],
    excludes: [
      "Personal equipment",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "How long is the walk to the lake?",
        a: "Around 1.5 hours from Prijevor, depending on the group's pace. The return takes about the same. The trail is not technical.",
      },
      {
        q: "Is Trnovačko Lake in Bosnia or Montenegro?",
        a: "The lake is on the Montenegrin side of the border, in Piva Nature Park. We reach it from Bosnia, through Sutjeska National Park, without a border crossing. Bring your ID card or passport.",
      },
      {
        q: "Can you swim in the lake?",
        a: "Yes. The water is clean and cold even in summer, and in July and August many people swim.",
      },
      {
        q: "Is there somewhere to get a coffee?",
        a: "Yes, there is a small mountain café at the lake with coffee, tea, beer and rakija.",
      },
      {
        q: "Can I do this trip from Sarajevo?",
        a: "Yes. On Sundays from late June to late August we run a day trip from Sarajevo with transport included. See the Trnovačko Lake day trip from Sarajevo.",
      },
      {
        q: "Can I also climb Maglić?",
        a: "This tour stays at the lake. If you want the summit too, take the Maglić and Trnovačko Lake day tour or the three-day camping tour.",
      },
    ],
  },
  {
    id: "14",
    slug: "trnovacko-jezero-iz-sarajeva",
    title: "Trnovačko Lake Day Trip from Sarajevo",
    seoTitle: "Trnovačko Lake Day Trip from Sarajevo – Sunday Departures with a Guide",
    category: "day-trip",
    location: "Sarajevo / Sutjeska NP / Trnovačko Lake",
    imagePosition: "center 60%",
    shortDescription: "A Sunday day trip from Sarajevo to Trnovačko Lake: transport through the Bistrica canyon and Sutjeska National Park, a stop at the Perućica rainforest viewpoint and a guided hike to the lake beneath Maglić.",
    aboutTour: "This trip is for anyone staying in Sarajevo who wants one real day in the mountains without arranging transport or finding the trail. On Sundays at 06:30 we leave Sarajevo, drive through the Bistrica canyon towards Tjentište and Prijevor, and stop at the Perućica rainforest viewpoint on the way.\n\nFrom Prijevor a licensed guide leads the group to Trnovačko Lake, 1.5 to 2 hours of easy walking. At the lake there is time to swim, rest, have a coffee at the small mountain café and climb to the viewpoint where you see the heart shape of the lake. If you also want to summit Maglić, the highest peak in Bosnia and Herzegovina, you can hire a summit guide. The more people join, the lower the price per person.\n\nWe are back in Sarajevo around 21:00–22:00. If you have your own car, you can join us in Foča for €50.",
    duration: "1 day",
    difficulty: "Moderate",
    price: "85€ per person",
    groupSize: "5–15 people",
    transport: "Transport from Sarajevo and back is included in the €85. With your own car to Foča: €50 per person.",
    meetingPoint: "Sarajevo at 06:30. The exact address, and the meeting point and time in Foča for those with their own car, are shared in the participants' WhatsApp group.",
    image: "/images/sezona2026/grupa-planinara-trnovacko-jezero-jutro.webp",
    imageAlt: "Group of hikers at Trnovačko Lake on a Sunday day trip from Sarajevo",
    highlights: [
      "Transport from Sarajevo and back",
      "Bistrica canyon and Sutjeska NP",
      "Perućica rainforest viewpoint",
      "Licensed guide to Trnovačko Lake",
      "Swimming and a mountain café at the lake",
      "Optional Maglić summit with a guide",
    ],
    itinerary: [
      {
        dayTitle: "Sunday: Sarajevo – Trnovačko Lake – Sarajevo",
        description: "**06:30** departure from Sarajevo. We drive through the Bistrica canyon towards Tjentište. Those with their own car join the group in Foča.\n\nOn the way we stop at the **Perućica rainforest viewpoint**, one of the last primeval forests in Europe, then continue through Sutjeska National Park to **Prijevor**.\n\nFrom Prijevor we hike with the guide to **Trnovačko Lake**, 1.5 to 2 hours of easy walking past shepherd huts and mountain meadows. At the lake there is time to swim, rest, have a coffee at the mountain café and walk up to the viewpoint where you see the heart shape of the lake.\n\nIf you want to summit **Maglić** (2,386 m), you can hire a summit guide. The guide's fee is shared by everyone who goes.\n\nWe return the same way to Prijevor and drive back. Arrival in Sarajevo around **21:00–22:00**.",
      },
    ],
    includes: [
      "Transport Sarajevo – Prijevor – Sarajevo",
      "Licensed guide from Prijevor to Trnovačko Lake and back",
      "Stop at the Perućica rainforest viewpoint",
    ],
    excludes: [
      "Sutjeska National Park entry (€10) and Piva Nature Park entry (€1), paid at the entrance",
      "Summit guide for Maglić (on request, fee shared by the group)",
      "Food and drinks (bring a packed lunch; there is a mountain café at the lake)",
    ],
    faqs: [
      {
        q: "Which days does the trip run?",
        a: "On Sundays, from late June to late August. All dates are in the 2027 season calendar.",
      },
      {
        q: "What if not enough people sign up?",
        a: "The trip runs if at least 5 people have signed up by the Friday before. If not, the trip is cancelled and we let you know on Friday.",
      },
      {
        q: "I have my own car. Can I join in Foča?",
        a: "Yes. With your own transport to Foča the price is €50 per person. We share the address and meeting time in the WhatsApp group.",
      },
      {
        q: "What should I bring?",
        a: "Your ID card or passport (the lake is on the Montenegrin side of the border), cash for the park entries (€10 + €1), hiking boots, a windproof jacket, water, a packed lunch and swimwear if you want to swim.",
      },
      {
        q: "Can I also climb Maglić?",
        a: "Yes, with a separate summit guide. The guide's fee is shared by everyone in the group who goes, so the more people join, the lower the price per person. Let us know in advance.",
      },
      {
        q: "How hard is the hike?",
        a: "From Prijevor to the lake it is about 5 km, 1.5 to 2 hours of easy walking. The trail is not technical and anyone with normal fitness can do it.",
      },
    ],
  },
  {
    id: "11",
    slug: "maglic-trnovacko-jezero",
    title: "Maglić and Trnovačko Lake",
    seoTitle: "Guided Maglić Summit Hike – Bosnia's Highest Peak",
    category: "day-trip",
    location: "Sutjeska NP / Maglić / Trnovačko Lake",
    shortDescription: "A demanding guided day hike from Foča on Maglić, the highest mountain in Bosnia and Herzegovina, with a descent to Trnovačko Lake. For fit hikers who want a serious mountain day.",
    aboutTour: "Maglić is the highest mountain in Bosnia and Herzegovina, on the border with Montenegro, above Trnovačko Lake and the Perućica rainforest. Its name comes from the fog (magla) that so often wraps the summit, and even on a clear forecast the mountain can surprise you.\n\nWe start early from Foča, drive to Prijevor and climb to the summit in around 2.5 hours, descend to Trnovačko Lake for a long rest, lunch and a swim if the weather allows, and walk back to Prijevor. It is a full and physically demanding loop of 8 to 9 hours of walking, with steep and rocky sections.\n\nThere is no mobile signal on most of the mountain and the trail is not marked everywhere. That is exactly why you go with a licensed guide who climbs Maglić every season.",
    duration: "1 day",
    difficulty: "Demanding",
    price: "95€ per person",
    groupSize: "1–20 people",
    image: "/images/sezona2026/grupa-na-vrhu-maglica.webp",
    imageAlt: "Group on the summit of Maglić, the highest peak in Bosnia and Herzegovina",
    imagePosition: "center 40%",
    highlights: [
      "Maglić (2386m)",
      "Trnovačko Lake",
      "Panoramic views",
      "Demanding trail"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Departure from Foča towards Prijevor, where the loop begins.\n\n**Prijevor – Maglić summit (around 2.5 hours).** We climb at a steady pace with breaks for rest and water. The last section to the summit is steep and rocky. At the top, 2,386 m, we stop for photos and the view of Volujak, Bioč, Durmitor and Trnovačko Lake below.\n\n**Summit – Trnovačko Lake (around 2.5 hours).** We descend straight to the lake for a long rest, lunch from the lunch pack and a coffee or beer at the mountain café.\n\n**Trnovačko Lake – Prijevor (around 2 hours).** We walk back to Prijevor, where the transport to Foča is waiting.\n\nIn total 8 to 9 hours of walking, depending on the group."
      }
    ],
    includes: [
      "Licensed guide",
      "Transfer from Foča and return",
      "Entry fees for Sutjeska NP and Piva Nature Park",
      "Lunch pack"
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack, swimwear, etc.)",
      "Additional drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Why is this tour demanding?",
        a: "It is a loop of Prijevor – Maglić – Trnovačko Lake – Prijevor in a single day: 8 to 9 hours of walking with a big elevation gain and steep, rocky sections. Good fitness is required.",
      },
      {
        q: "Is it suitable for beginners?",
        a: "No. We recommend hiking experience and good fitness. If you are not sure, the three-day camping tour at Trnovačko Lake is easier, because you climb rested.",
      },
      {
        q: "When does the tour start?",
        a: "Very early, between 6 and 7 in the morning, so that we have enough time for the ascent, the descent and the lake. The exact time is shared in the WhatsApp group.",
      },
      {
        q: "How high is Maglić?",
        a: "2,386 metres. It is the highest peak in Bosnia and Herzegovina.",
      },
      {
        q: "Is there water on the route?",
        a: "There is a spring at Carev Do, but it can dry up in summer. Bring at least 2 to 3 litres of water.",
      },
      {
        q: "What is the best month for Maglić?",
        a: "June to October. September usually has the most stable weather and the fewest people.",
      },
    ],
  },
  {
    id: "12",
    slug: "jeep-safari-zelengora",
    title: "Jeep Safari Zelengora",
    seoTitle: "Zelengora Jeep Safari – Day Tour from Foča | Udahni Avanturu",
    category: "day-trip",
    location: "Sutjeska NP – Zelengora",
    shortDescription: "A day jeep safari through the beautiful Dinaric meadows of Zelengora with stunning viewpoints and photography opportunities.",
    aboutTour: "The jeep safari is a relaxed but very varied tour that combines off-road driving and short walks at the finest spots on Zelengora. Suitable for families and those who prefer less walking.",
    duration: "1 day",
    difficulty: "Easy",
    price: "70€ per person",
    groupSize: "1–16 people",
    image: "/images/tours/day-trips/jeep-safari-zelengora.webp",
    highlights: [
      "Jeep safari",
      "Zelengora",
      "Viewpoints",
      "Lakes"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Departure by off-road vehicles and a safari drive through Zelengora, with stops at viewpoints and by lakes. Short walks, photography breaks and the lunch pack. Return in the afternoon."
      }
    ],
    includes: [
      "Guide",
      "Tour organisation",
      "Lunch pack",
      "Entry fees"
    ],
    excludes: [
      "Personal costs"
    ],
    faqs: [
      {
        q: "Is special equipment required?",
        a: "No, trainers and layered clothing are recommended."
      }
    ]
  },
  {
    id: "13",
    slug: "via-ferata-piva",
    title: "Via Ferrata Piva",
    seoTitle: "Via Ferrata Piva – Guided Day Climb, Montenegro | Udahni Avanturu",
    category: "day-trip",
    location: "Piva Nature Park",
    shortDescription: "A day via ferrata adventure in Piva Nature Park with beautiful panoramic views and a safe ascent with a guide.",
    aboutTour: "Via Ferrata Piva is an adrenaline tour that allows safe movement on steep and spectacular cliffs using fixed cables and footholds. Ideal for those who want something different and exciting.",
    duration: "1 day",
    difficulty: "Moderate",
    price: "65€ per person",
    groupSize: "1–16 people",
    image: "/images/tours/day-trips/via-ferata-piva.webp",
    highlights: [
      "Via ferrata",
      "Piva",
      "Panoramic views"
    ],
    itinerary: [
      {
        dayTitle: "Day tour",
        description: "Arrival at the starting point, equipment fitting and safety briefing. Movement along the via ferrata route with constant guide accompaniment. At the end of the route we take a break and have the lunch pack. Return and end of the tour in the afternoon."
      }
    ],
    includes: [
      "Guide",
      "Equipment (all necessary via ferrata equipment)",
      "Lunch pack",
      "Entry fees",
      "Transport"
    ],
    excludes: [
      "Drinks",
      "Costs outside the programme"
    ],
    faqs: [
      {
        q: "Is it safe for beginners?",
        a: "Yes, with a guide and proper equipment, the pace is adapted to the group."
      }
    ]
  },
  {
    id: "multi-srce-sutjeske-01",
    slug: "srce-sutjeske-5-dana",
    title: "Heart of Sutjeska – 5 Days",
    seoTitle: "Heart of Sutjeska – 5-Day Hiking Tour, Bosnia | Udahni Avanturu",
    category: "multi-day",
    location: "Sutjeska NP / Maglić / Trnovačko Lake / Zelengora / Tjentište",
    image: "/images/tours/gallery/hiking-na-trnovacko-jezero.webp",
    imageAlt: "Heart of Sutjeska – 5 days of adventure in Sutjeska National Park",
    imagePosition: "center 60%",
    shortDescription:
      "Five days in the heart of Bosnia's largest national park. Maglić, camping at Trnovačko Lake, mountain homesteads, canyoning, Zelengora and Perućica rainforest — authentic, unhurried, uncompromising.",
    aboutTour: `Some tours you visit. Others change you. This is the second kind.

Five days in Sutjeska National Park means five days without rush, without office emails and without false priorities. It means summiting Maglić, sleeping in a tent at Trnovačko Lake, having breakfast with people who live on a mountain homestead without electricity or signal, canyoning through Hrčavka, and easy walks on Zelengora until nature simply brings you back to yourself.

What makes this tour different from anything else on the market isn't the itinerary on paper — it's the details that aren't on paper. Coffee with Miloš at Prijevor, a man who has spent his whole life here and knows every stone of this mountain. Breakfast at the katun — homemade cheese, kajmak, warm milk, prosciutto — prepared on the spot by people who still live the way people lived three hundred years ago. A cold beer from the spring by the fire in the evening, while Trnovačko Lake lies before you silent and perfect.

The tour is organised exclusively for private groups of 2 to 16 people. Transport to Foča is arranged separately — we organise transfers from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana by arrangement, not included in the price.

Our team of experienced guides is with you for all five days.`,
    duration: "5 days / 4 nights",
    difficulty: "Moderate",
    price: "550€ per person",
    groupSize: "2–16 people",
    transport: "By arrangement – Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb, Tirana",
    highlights: [
      "Summit of Maglić (2,386m) — highest peak in BiH",
      "Camping at Trnovačko Lake",
      "Breakfast at a mountain homestead — homemade cheese, kajmak, warm milk, prosciutto",
      "Coffee with a local at Prijevor — authentic mountain life",
      "Perućica rainforest viewpoints and Skakavac waterfall",
      "Zelengora — lakes and panoramic viewpoints",
      "Hrčavka canyoning (full equipment included)",
      "Visit to Perućica rainforest and Skakavac waterfall",
      "Accommodation in bungalows at Tjentište (3 nights) + camping (1 night)",
      "11 meals included",
      "Private groups only — 2 to 16 people",
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Prijevor, Maglić summit and camping at Trnovačko Lake",
        description:
          "The group meets in Foča and we drive in off-road vehicles to Prijevor at around 1,520m elevation. While the equipment is transported to Trnovačko Lake, we set off on the ascent to Maglić.\n\nThe climb takes around 3.5 to 4 hours and is physically demanding. We move at a controlled pace with breaks and lunch packs. The view from the summit — Zelengora, Volujak, Lebršnik, Treskavica and the Adriatic in the distance — is a reward that justifies every step.\n\nFrom the summit we descend to Trnovačko Lake, where the camp and dinner await. Evening by the fire on the shore of one of the most beautiful mountain lakes in the Balkans. No signal, no phones — just the fire, the group and the silence of the mountain.",
      },
      {
        dayTitle: "Day 2 — Mountain homestead, local host at Prijevor and Perućica viewpoints",
        description:
          "We wake up at Trnovačko Lake. A short 15-minute walk brings us to the katun homesteads where hosts who live without electricity or signal welcome us, in stone houses with their livestock and a mountain rhythm unchanged for centuries.\n\nBreakfast: fried dough, homemade kajmak, warm milk, prosciutto, cheese. We eat slowly while the hosts share stories about life on the mountain.\n\nWe return to Prijevor where Miloš awaits — a man who has spent his whole life here and knows every stone of this mountain. Coffee, conversation and a story about what this region truly looks like from the inside.\n\nAfter coffee we drive to the Perućica rainforest viewpoints, from where Skakavac waterfall and the entire forest are visible. We arrive at Tjentište, check into bungalows and have dinner.",
      },
      {
        dayTitle: "Day 3 — Zelengora, lakes and viewpoints",
        description:
          "After breakfast at Tjentište we head towards Zelengora. The day is easy and open — no demanding ascents, focused on time in nature.\n\nWe visit Orlovačko Lake, Donje Bare and panoramic viewpoints with views of Maglić, Volujak and Lebršnik. For those who want more, an optional walk to Gornje Bare. Lunch in nature on Zelengora.\n\nReturn to Tjentište in the afternoon, dinner and rest.",
      },
      {
        dayTitle: "Day 4 — Hrčavka canyoning",
        description:
          "After breakfast at Tjentište we collect the canyoning kit — wetsuit, helmet and vest. A short briefing and we enter Hrčavka canyon. Canyoning lasts several hours with breaks and lunch packs during the activity. Water, rock, natural pools and jumps for those who want them — intense but not extreme.\n\nReturn to Tjentište in the afternoon. After showering and rest, dinner follows.",
      },
      {
        dayTitle: "Day 5 — Perućica Rainforest, Skakavac Waterfall and return to Foča",
        description:
          "The last morning. Breakfast at Tjentište, then we enter Perućica rainforest — one of the oldest and largest primeval forests in Europe, with trees over 300 years old.\n\nThe walk leads to Skakavac waterfall, 75 metres high. Around two hours through dense ancient forest, along streams and old paths that feel untouched by time. Lunch packs in nature.\n\nAfter Perućica we return to Foča where the tour ends. You leave richer for an experience that cannot be bought, only lived.",
      },
    ],
    includes: [
      "Licensed guides — all 5 days",
      "Off-road vehicle transfers throughout the tour",
      "1 night camping at Trnovačko Lake (tent, sleeping bag, mat)",
      "3 nights in bungalows at Tjentište",
      "11 meals (lunch packs Day 1 and Day 4, homestead breakfast Day 2, dinner Day 1 and Day 2, breakfast + lunch + dinner Day 3, breakfast + dinner Day 4, breakfast Day 5)",
      "Coffee and breakfast at the mountain homestead",
      "Full canyoning equipment (wetsuit, helmet, vest)",
      "Transport of camping equipment to Trnovačko Lake",
      "Sutjeska NP and Piva Nature Park entrance fees",
      "Residence taxes",
      "Transport by arrangement — Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb, Tirana (not included in price)",
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack, swimwear)",
      "Drinks throughout the tour",
      "Transport to Foča and back (transfers from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana available by arrangement, not included in price)",
      "Expenses outside the programme",
    ],
    faqs: [
      {
        q: "What level of fitness is required?",
        a: "The Maglić ascent on Day 1 is the most demanding part of the tour and requires good physical fitness. The remaining days range from moderate to easy. We recommend regular physical activity before departure. If you have any doubts, contact us before booking — we will honestly tell you whether this tour is right for you.",
      },
      {
        q: "Can you organise transport from Belgrade, Sarajevo or other cities?",
        a: "Yes. We organise transfers from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana by arrangement. Transport is not included in the tour price — contact us with the number of people and departure point and we will send you options and pricing.",
      },
      {
        q: "Is this tour available for solo travellers or only for groups?",
        a: "The tour runs for private groups of 2 to 16 people. If you're travelling solo, get in touch — we can sometimes combine travellers with the same dates.",
      },
      {
        q: "What is breakfast at the mountain homestead like?",
        a: "Katun homesteads are mountain dwellings where people still live without electricity or signal, with their livestock and a traditional way of life. Breakfast there is not a restaurant meal — it is freshly made fried dough, homemade kajmak, warm milk, prosciutto and cheese, prepared on the spot. One of the most authentic moments of the entire tour.",
      },
      {
        q: "Will we receive information before departure?",
        a: "Yes. All participants will be added to the tour WhatsApp group a few days before departure. There you will receive exact information on timing, equipment, the weather forecast and all important instructions. We are also available for any questions before the tour.",
      },
    ],
  },
  {
    id: "multi-divlja-bosna-cg-01",
    slug: "divlja-bosna-i-crna-gora-7-dana",
    title: "Wild Bosnia & Montenegro – 7 Days",
    seoTitle: "Wild Bosnia & Montenegro – 7-Day Adventure Tour | Udahni Avanturu",
    category: "multi-day",
    location: "Sutjeska NP / Tara / Durmitor / Foča",
    image: "/images/tours/put-na-prutaš.webp",
    imageAlt: "Wild Bosnia and Montenegro – 7 days, Sutjeska, Tara, Durmitor",
    imagePosition: "center 60%",
    shortDescription:
      "Seven days through the heart of the Balkans. Maglić, Trnovačko Lake, mountain homesteads, canyoning, rafting the Tara, Perućica rainforest and Durmitor — one tour that covers everything this region has to offer.",
    aboutTour: `Seven days. Two countries. Several mountains. One river you remember for the rest of your life.

This tour begins where everything begins — on Maglić, the highest peak in Bosnia and Herzegovina. It continues through mountain homesteads where people still live without electricity or signal, through Hrčavka canyon and Perućica rainforest, down the Tara river with skippers who know it like their own home, to Durmitor and the ring road that ranks among the finest drives in the Balkans.

This is not a tour for those who want a hotel and a minute-by-minute programme. This is a tour for those who want to feel the landscape — all of it. Mountain, river, canyon and rainforest. Our team of licensed guides and skippers is with you for all seven days, with over 10 years of experience on the Tara.

Transport to Foča is arranged separately — we organise transfers from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana by arrangement, not included in the price.`,
    duration: "7 days / 6 nights",
    difficulty: "Moderate",
    price: "960€ per person",
    groupSize: "2–16 people",
    transport: "By arrangement – Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb, Tirana",
    highlights: [
      "Maglić summit (2,386m) — highest peak in BiH",
      "Camping at Trnovačko Lake",
      "Breakfast at a mountain homestead — homemade cheese, kajmak, warm milk, prosciutto",
      "Coffee with a local at Prijevor",
      "Perućica rainforest viewpoints",
      "Zelengora — lakes and panoramic viewpoints",
      "Hrčavka canyoning",
      "Rafting the Tara — our way (licensed skipper)",
      "Perućica rainforest and Skakavac waterfall (75m)",
      "Durmitor ring road + Žabljak + Black Lake",
      "Camp on the Tara riverbank",
      "16 meals included",
      "Private groups only — 2 to 16 people",
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Prijevor, Maglić summit and camping at Trnovačko Lake",
        description:
          "The group meets in Foča and we drive in off-road vehicles to Prijevor at around 1,520m. While the camping equipment is transported to Trnovačko Lake, we set off on the ascent to Maglić.\n\nThe climb takes around 3.5 to 4 hours and is physically demanding. We move at a controlled pace with breaks and lunch packs. The view from the summit — Zelengora, Volujak, Lebršnik, Treskavica and the Adriatic in the distance — is a reward that justifies every step.\n\nFrom the summit we descend to Trnovačko Lake, where the camp and dinner await. Evening by the fire on the shore of one of the most beautiful mountain lakes in the Balkans. No signal, no phones — just the fire, the group and the silence of the mountain.",
      },
      {
        dayTitle: "Day 2 — Mountain homestead, local host at Prijevor and Perućica viewpoints",
        description:
          "We wake up at Trnovačko Lake. A short 15-minute walk brings us to the katun homesteads where hosts live without electricity or signal, in stone houses with their livestock and an unchanged mountain rhythm.\n\nBreakfast: fried dough, homemade kajmak, warm milk, prosciutto, cheese. We eat slowly while the hosts share stories about life on the mountain.\n\nWe return to Prijevor where Miloš awaits — a man who has spent his whole life here and knows every stone of this mountain. Coffee, conversation and a first-hand account of what this place truly looks like from the inside.\n\nAfter coffee we drive to the Perućica rainforest viewpoints. We arrive at Tjentište, check into bungalows and have dinner.",
      },
      {
        dayTitle: "Day 3 — Zelengora, lakes and viewpoints",
        description:
          "After breakfast at Tjentište we head to Zelengora. The day is easy and open — no demanding ascents, focused on being present in the landscape.\n\nWe visit Orlovačko Lake, Donje Bare and panoramic viewpoints. For those who want more movement, there is an option to walk to Gornje Bare. Lunch in nature on Zelengora.\n\nWe return to Tjentište in the afternoon, with dinner and rest to follow.",
      },
      {
        dayTitle: "Day 4 — Hrčavka canyoning",
        description:
          "After breakfast we collect the canyoning kit — wetsuit, helmet and vest. A short briefing and we enter Hrčavka canyon. Canyoning lasts several hours with breaks and lunch packs. Water, rock, natural pools and jumps for those who want them.\n\nReturn to Tjentište, dinner and rest.",
      },
      {
        dayTitle: "Day 5 — Perućica Rainforest, Skakavac Waterfall and camp on the Tara",
        description:
          "Breakfast at Tjentište, then we enter Perućica rainforest. The walk to Skakavac waterfall — two hours through ancient forest that looks as though centuries have stood still. Lunch packs in nature.\n\nAfter Perućica we do not return to Tjentište. We drive directly to the camp on the Tara. Dinner by the sound of the river that becomes ours tomorrow.",
      },
      {
        dayTitle: "Day 6 — Rafting the Tara",
        description:
          "Breakfast at the camp on the Tara riverbank. We collect the rafting equipment and head to the put-in point.\n\nRafting the Tara our way means a full day on the river without rush or time pressure. We float through the canyon, stop where we like, swim, jump and have lunch directly on the river. The rafting is led by our licensed skippers, and Petar has over 10 years of experience on the Tara.\n\nBack at camp, dinner and the quiet satisfaction of one of the freest days of the entire tour.",
      },
      {
        dayTitle: "Day 7 — Durmitor ring road, Žabljak and return to Foča",
        description:
          "Breakfast at camp, pack up and drive towards Durmitor. The Durmitor ring road ranks among the top 10 drives a person should do in their lifetime. Canyon rims, black pine forests and limestone ridges while the sky keeps getting closer.\n\nWe stop at viewpoints, take our time, pass through Žabljak and walk to the Black Lake — a UNESCO World Heritage site. Emerald-green water beneath Međed peak and the silence of the massif.\n\nIn the afternoon we drive back to Foča where the tour ends. Seven days of mountain, canyon, rainforest and river — and you returning different from when you left.",
      },
    ],
    includes: [
      "Licensed guides — all 7 days",
      "Off-road vehicle transfers throughout the tour",
      "1 night camping at Trnovačko Lake",
      "2 nights in bungalows at Tjentište",
      "1 night at the camp on the Tara riverbank",
      "16 meals throughout the tour",
      "Breakfast and coffee at the mountain homestead",
      "Full canyoning equipment",
      "Full rafting equipment",
      "Transport of camping equipment",
      "Sutjeska NP, Piva Nature Park and Durmitor NP entrance fees",
      "Residence taxes",
      "Transport by arrangement — Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb, Tirana (not included in price)",
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack, swimwear)",
      "Drinks throughout the tour",
      "Transport to Foča and back (transfers available by arrangement, not included in price)",
      "Expenses outside the programme",
    ],
    faqs: [
      {
        q: "What level of fitness is required?",
        a: "The Maglić ascent on Day 1 is the most demanding part of the tour. The remaining days range from moderate to easy. Rafting requires no previous experience. We recommend regular physical activity before departure.",
      },
      {
        q: "Is the rafting safe?",
        a: "Yes. The rafting is led by our licensed skippers, and Petar has over 10 years of experience on the Tara. We run the rafting our way — without rush, in safe rafts, with full equipment. This is not extreme rafting; it is a day of enjoyment on one of Europe's most beautiful rivers.",
      },
      {
        q: "Can you organise transport from Belgrade, Sarajevo or other cities?",
        a: "Yes. We organise transfers from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana by arrangement. Transport is not included in the tour price — contact us with the number of people and departure point.",
      },
      {
        q: "Will we receive information before departure?",
        a: "Yes. All participants will be added to the tour WhatsApp group a few days before departure with full information on equipment, timing and the weather forecast.",
      },
    ],
  },
  {
    id: "multi-grand-tour-01",
    slug: "grand-tour-balkan-9-dana",
    title: "Balkan Grand Tour – 9 Days",
    seoTitle: "Balkan Grand Tour – 9-Day Adventure, Bosnia & Montenegro | Udahni Avanturu",
    category: "multi-day",
    location: "Sutjeska NP / Tara / Durmitor / Piva Lake / Foča",
    image: "/images/tours/gallery/dolazak.trnovacko-jezero.webp",
    imageAlt: "Balkan Grand Tour – 9 days, Sutjeska, Tara, Durmitor, Piva Lake",
    imagePosition: "center 60%",
    shortDescription:
      "Nine days through everything Bosnia and Herzegovina and Montenegro have to offer. From the highest peak in BiH to a UNESCO canyon, from a rainforest thousands of years old to a river you remember for life — a tour you do once and talk about forever.",
    aboutTour: `There are trips. And then there is the Grand Tour.

Nine days, two countries, several mountains, one rainforest, one river and one lake. Everything this corner of the Balkans has to offer — gathered into a single tour that has no pauses, but has a rhythm. Every day is different. Every day is powerful in its own way.

We begin on Maglić, the highest peak in Bosnia and Herzegovina. We end with a kayak on Piva Lake, surrounded by canyon walls reflected in the water. In between: mountain homesteads where people still live without electricity, a rainforest thousands of years old, a canyon you cannot forget, the Tara river carrying you without rush, the Durmitor ring road ranking among the top 10 drives of a lifetime, and the summit of Prutaš with a panorama that takes your breath away.

Our team of licensed mountain guides and skippers is with you for all nine days, with over 10 years of experience on the Tara — people who know every stone of this terrain and who know when to stop and when to keep going.

This tour is not for those who want a hotel and a minute-by-minute programme. This tour is for those willing to give nine days and receive in return an experience that lasts a lifetime.

Transport is arranged by agreement from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana. At the end of the tour we drive you back to your starting point — you only need to get here.`,
    duration: "9 days / 8 nights",
    difficulty: "Moderate",
    price: "1,650€ per person",
    groupSize: "2–16 people",
    transport: "By arrangement – Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb, Tirana",
    highlights: [
      "Maglić summit (2,386m) — highest peak in BiH",
      "Camping at Trnovačko Lake",
      "Breakfast at a mountain homestead — homemade cheese, kajmak, warm milk, prosciutto",
      "Coffee with Miloš at Prijevor",
      "Zelengora — lakes and panoramic viewpoints",
      "Hrčavka canyoning",
      "Perućica rainforest and Skakavac waterfall (75m)",
      "Rafting the Tara — licensed skipper, full day",
      "Durmitor ring road — top 10 drives in the world",
      "Žabljak and Black Lake — UNESCO World Heritage",
      "Prutaš or Crvena Greda — by agreement with the group",
      "Kayaking on Piva Lake",
      "Return to starting point included",
      "Private groups only — 2 to 16 people",
    ],
    itinerary: [
      {
        dayTitle: "Day 1 — Prijevor, Maglić summit and camping at Trnovačko Lake",
        description:
          "The group meets in Foča and we drive in off-road vehicles to Prijevor at around 1,520m. While the camping equipment is transported to Trnovačko Lake, we set off on the ascent to Maglić.\n\nThe climb takes around 3.5 to 4 hours. The view from the summit — Zelengora, Volujak, Lebršnik, Treskavica and the Adriatic in the distance. From the summit we descend to Trnovačko Lake where the camp and dinner await.\n\nEvening by the fire on the shore of one of the most beautiful mountain lakes in the Balkans. No signal, no phones — just the fire, the group and the silence of the mountain.",
      },
      {
        dayTitle: "Day 2 — Mountain homestead, local host at Prijevor and Perućica viewpoints",
        description:
          "We wake up at Trnovačko Lake. A short walk brings us to the katun homesteads where hosts live without electricity or signal, in stone houses with their livestock.\n\nBreakfast: fried dough, homemade kajmak, warm milk, prosciutto, cheese — prepared on the spot by people who still live the way people lived 300 years ago.\n\nWe return to Prijevor where Miloš awaits. Coffee, conversation, a story about mountain life that you will not find in any guidebook.\n\nAfter coffee we drive to the Perućica rainforest viewpoints. We arrive at Tjentište, check into bungalows and have dinner.",
      },
      {
        dayTitle: "Day 3 — Zelengora, lakes and viewpoints",
        description:
          "After breakfast at Tjentište we head to Zelengora. An easy, open day — no demanding ascents, focused on being present in the landscape.\n\nWe visit Orlovačko Lake, Donje Bare and panoramic viewpoints. Lunch in nature. Option to walk to Gornje Bare for those who want more.\n\nReturn to Tjentište in the afternoon, dinner and rest.",
      },
      {
        dayTitle: "Day 4 — Hrčavka canyoning",
        description:
          "After breakfast we collect the canyoning kit — wetsuit, helmet and vest. A short briefing and we enter Hrčavka canyon.\n\nCanyoning lasts several hours with breaks and lunch packs. Water, rock, natural pools and jumps for those who want them — intense but not extreme. This is the day that bonds every group, without exception.\n\nReturn to Tjentište, dinner and rest.",
      },
      {
        dayTitle: "Day 5 — Perućica Rainforest, Skakavac Waterfall and camp on the Tara",
        description:
          "Breakfast at Tjentište, then we enter Perućica rainforest — one of the oldest and largest primeval forests in Europe, with trees over 300 years old. The walk to Skakavac waterfall, 75 metres high, through dense ancient forest that looks as though time has stood still.\n\nAfter Perućica we drive directly to the camp on the Tara. Dinner by the sound of the river that becomes ours tomorrow.",
      },
      {
        dayTitle: "Day 6 — Rafting the Tara — a full day on the river",
        description:
          "Breakfast at the camp on the Tara riverbank. We collect the rafting equipment and head to the put-in point.\n\nRafting the Tara our way: a full day on the river without rush or time pressure. The second deepest canyon in the world, water that changes colour with the light, stops at places no tourist bus has ever reached. We swim, jump and have lunch directly on the river.\n\nThe rafting is led by our licensed skippers, and Petar has over 10 years of experience on the Tara. This is not mass-market rafting — this is a day of freedom on one of the most beautiful rivers in Europe.\n\nBack at camp, dinner and reflection.",
      },
      {
        dayTitle: "Day 7 — Durmitor ring road, Žabljak and Black Lake",
        description:
          "Breakfast at camp, pack up and drive towards Durmitor.\n\nThe Durmitor ring road ranks among the top 10 drives a person should do in their lifetime. Canyon rims, black pine forests and limestone ridges while the sky keeps getting closer. We stop at viewpoints, take our time at every bend that opens a new panorama.\n\nWe arrive in Žabljak, check in and walk to the Black Lake — a UNESCO World Heritage site. Emerald-green water beneath Međed peak, pine forest and the silence of the massif.\n\nDinner in Žabljak and rest before tomorrow's ascent.",
      },
      {
        dayTitle: "Day 8 — Prutaš or Crvena Greda and a final evening by the fire",
        description:
          "Breakfast in Žabljak, then the mountain calls.\n\nBy agreement with the group: ascent to Prutaš (2,393m), one of the most beautiful summits on Durmitor with a panorama that takes your breath away — the Durmitor massif, Black Lake, and the expanse of Montenegro and Bosnia. Or Crvena Greda, a spectacular viewpoint with an unforgettable view, an easier option but equally impressive.\n\nA full day on the mountain, without rush. Back at the accommodation, dinner and the last evening by the fire — conversation, laughter and nine days you carry with you.",
      },
      {
        dayTitle: "Day 9 — Kayaking on Piva Lake and the journey home",
        description:
          "The last morning. Breakfast, then one final gift from this tour — Piva Lake.\n\nForty-five kilometres long, surrounded by canyon walls, emerald-green and perfectly silent. Paddling through stillness between cliffs reflected in the water. No kayaking experience needed — the water is calm and the guide is there.\n\nAfter kayaking — the journey home. To Foča, Sarajevo or Belgrade, depending on where you started. We drive you back to your starting point.\n\nThe tour ends. But something stays — the mountain underfoot, the river beneath the paddle, the fire from the camp and the people you shared it all with.",
      },
    ],
    includes: [
      "Licensed guides — all 9 days",
      "Off-road vehicle transfers throughout the tour",
      "1 night camping at Trnovačko Lake",
      "2 nights in bungalows at Tjentište",
      "1 night at the camp on the Tara riverbank",
      "2 nights accommodation in Žabljak",
      "Kayaking on Piva Lake",
      "Return transfer to starting point (Foča, Sarajevo or Belgrade)",
      "20+ meals throughout the tour",
      "Breakfast and coffee at the mountain homestead",
      "Full canyoning equipment",
      "Full rafting equipment",
      "Kayak equipment on Piva Lake",
      "Transport of camping equipment",
      "Sutjeska NP, Piva Nature Park and Durmitor NP entrance fees",
      "Residence taxes",
      "Transport by arrangement — Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb, Tirana (not included in price)",
    ],
    excludes: [
      "Personal equipment (hiking boots, backpack, swimwear)",
      "Drinks throughout the tour",
      "Transport to Foča (transfers available by arrangement, not included in price)",
      "Expenses outside the programme",
    ],
    faqs: [
      {
        q: "What level of fitness is required?",
        a: "The Maglić ascent and the optional Prutaš ascent are the most demanding days. The remaining days range from moderate to easy. Rafting, canyoning and kayaking require no previous experience. We recommend regular physical activity before departure. If you have any doubts, contact us — we will honestly tell you whether this tour is right for you.",
      },
      {
        q: "Can we choose between Prutaš and Crvena Greda?",
        a: "Yes. Day 8 is flexible — we decide together with the group which summit or viewpoint to go to. Prutaš is a longer, more demanding ascent with a spectacular panorama, while Crvena Greda is an easier option with an equally impressive view.",
      },
      {
        q: "Where do you drop us off at the end of the tour?",
        a: "At the end of the tour we drive you back to your starting point — Foča, Sarajevo or Belgrade, depending on where you began. The return transfer is included in the tour price.",
      },
      {
        q: "Can you organise transport from my city?",
        a: "Yes. We organise transfers from Belgrade, Sarajevo, Dubrovnik, Podgorica, Zagreb and Tirana by arrangement. Transport to Foča is not included in the tour price — contact us with the number of people and departure point.",
      },
      {
        q: "Will we receive information before departure?",
        a: "Yes. All participants will be added to the tour WhatsApp group a few days before departure with full information on equipment, timing and the weather forecast.",
      },
    ],
  },
];

export function getAdventureENBySlug(slug: string): Adventure | undefined {
  const s = decodeURIComponent(slug).trim().toLowerCase();
  return adventuresEN.find((a) => a.slug.trim().toLowerCase() === s);
}

export const popularAdventuresEN = adventuresEN.filter((a) => a.category === "popular");
export const premiumAdventuresEN = adventuresEN.filter((a) => a.category === "premium");
export const dayTripAdventuresEN = adventuresEN.filter((a) => a.category === "day-trip");
export const multiDayAdventuresEN = adventuresEN.filter((a) => a.category === "multi-day");
