export interface BlogPostEN {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image?: string;
  imageAlt?: string;
  coverImage?: string;
  coverAlt?: string;
  tags: string[];
  metadataTitle?: string;
  metadataDescription?: string;
  images?: { src: string; alt: string }[];
  faqs?: { q: string; a: string }[];
  ogImage?: string;
}

export const blogPostsEN: BlogPostEN[] = [
  {
    id: "1",
    title: "Trnovačko Lake: How to Get There, Where to Sleep and Why You Must Visit",
    slug: "trnovacko-lake-guide",
    excerpt:
      "Find out how to reach Trnovačko Lake, the best time to visit, where to camp, and what the ascent of Maglić looks like above one of the most beautiful lakes in the Balkans.",
    metadataTitle: "Trnovačko Lake Bosnia: How to Get There, Where to Sleep and Why You Must Visit | Udahni Avanturu",
    metadataDescription:
      "Find out how to reach Trnovačko Lake, the best time to visit, where to camp, and what the ascent of Maglić looks like above one of the most beautiful lakes in the Balkans.",
    content: `
      <h2>Where is Trnovačko Lake?</h2>

      <p>Trnovačko Lake lies within Sutjeska National Park, on the border between Bosnia and Herzegovina and Montenegro, beneath <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Maglić</a> — the highest peak in Bosnia and Herzegovina. This glacial lake sits at around 1,517 metres above sea level and is famous for its distinctive heart shape, making it one of the most photographed natural sites in the Balkans. Access routes lead through mountain trails from Foča and Prijevor, and the ancient Perućica rainforest — one of the oldest primeval forests in Europe — lies nearby.</p>

      <h2>Why Trnovačko Lake is Special</h2>

      <p>Trnovačko Lake is considered one of the most beautiful mountain lakes in the region because of its colour, surroundings and views towards Maglić. It is ringed by steep mountain slopes, green meadows and rocky peaks that together create a breathtaking landscape.</p>
      <p>During the summer months the water takes on turquoise hues, while the mountain peaks provide a dramatic backdrop. The lake was formed during the last ice age and stretches roughly 700 metres in length and 300 metres in width, with a maximum depth of 15 metres. Its crystal-clear water reflects the surrounding peaks — Maglić, Volujak and Bioč — creating panoramas that stay with every visitor long after they leave.</p>

      <h2>How to Get to Trnovačko Lake</h2>

      <p>There are several ways to reach Trnovačko Lake.</p>
      <p><strong>1. Hiking route from Prijevor.</strong> One of the most common routes starts from Prijevor and involves several hours of hiking through mountain pastures and trails.</p>
      <p><strong>2. Route from Montenegro.</strong> A second route comes from the village of Mratinje in Montenegro and follows a longer mountain trail.</p>
      <p><strong>3. Guided organised tour.</strong> For many visitors, the easiest option is joining an organised tour with a guide who knows the terrain. The route from Prijevor takes around 3–4 hours of hiking and requires moderate fitness. The Montenegrin route is slightly longer. In both cases we recommend checking the weather forecast and being prepared for rapidly changing mountain conditions.</p>

      <h2>Camping at Trnovačko Lake</h2>

      <p>Camping at Trnovačko Lake is one of the most special experiences hikers and nature lovers can have in Bosnia and Herzegovina.</p>
      <p>A night under the stars, views of Maglić and morning mist rising over the lake create an atmosphere that stays with you for a lifetime.</p>
      <p>In summer many hikers pitch tents on the meadows around the lake and spend the night in nature. There is a mountain café by the lake where you can enjoy a coffee or tea while taking in the view. For camping you will need suitable gear — a tent, a sleeping bag rated for altitude, a sleeping mat and warm clothing, as nights at 1,500 metres can be cold even in summer.</p>

      <h2>Hiking Maglić Above Trnovačko Lake</h2>

      <p><a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Maglić</a>, the highest peak in Bosnia and Herzegovina at 2,386 metres, rises directly above Trnovačko Lake and is one of the most attractive hiking goals in the region.</p>
      <p>The ascent offers spectacular views of the lake, the peaks of Volujak and Bioč, and the vast expanse of Sutjeska National Park.</p>
      <p>For many hikers, the combination of Trnovačko Lake and Maglić represents one of the finest adventures in the Balkans.</p>

      <h2>Best Time to Visit</h2>

      <p>The best period to visit Trnovačko Lake is from June to September, when mountain trails are passable and weather conditions are more stable. The nature is at its most vibrant and the lake has its most beautiful colour. July and August are ideal for swimming in the cold water and for longer stays at camp. In early summer (June) and early autumn (September) you can avoid the crowds and enjoy the quiet — but be aware that weather can be less predictable.</p>

      <h2>What to Bring</h2>

      <ul>
        <li>Hiking boots</li>
        <li>Enough water</li>
        <li>Sun protection</li>
        <li>A light jacket</li>
        <li>A camera or phone for photos</li>
      </ul>

      <h2>Map – Where is Trnovačko Lake?</h2>

      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.475!2d18.7358!3d43.2828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDE2JzU4LjEiTiAxOMKwNDQnMDguOSJF!5e0!3m2!1ssr!2sba!4v1709308800" width="100%" height="400" style="border:0;max-width:100%;border-radius:12px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Trnovačko Lake location"></iframe>

      <h2>Organised Tour to Trnovačko Lake</h2>

      <p>If you want to experience Trnovačko Lake at its best, you can join an organised guided tour.</p>
      <p>Organised tours typically include:</p>
      <ul>
        <li>Hiking to the lake</li>
        <li>Camping overnight</li>
        <li>Visits to viewpoints</li>
        <li>Option to summit Maglić</li>
      </ul>
      <p>Check out our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačko Lake camping and Maglić summit tour</a> — the ideal choice for those who want a complete adventure in the heart of Sutjeska NP.</p>

      <p>We also recommend tours to <a href="/en/tours/zelengora-jezera-vidikovci" class="text-emerald-400 hover:text-emerald-300 underline">Zelengora</a> and through the <a href="/en/tours/prasuma-perucica-vodopad-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Perućica rainforest</a> — all within Sutjeska National Park and Piva Nature Park.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-02-05",
    image: "/images/tours/blog/trnovacko-jezero-maglic-sutjeska.webp",
    imageAlt: "Trnovačko Lake beneath Maglić peak in Sutjeska National Park",
    coverImage: "/images/tours/blog/trnovacko-jezero-maglic-sutjeska.webp",
    coverAlt: "Trnovačko Lake beneath Maglić peak in Sutjeska National Park",
    tags: ["Trnovačko Lake", "Sutjeska NP", "hiking", "camping"],
  },
  {
    id: "2",
    title: "Maglić Hike – Complete Guide & Tips for Bosnia's Highest Peak",
    slug: "maglic-hike-guide",
    excerpt:
      "Maglić is the highest peak in Bosnia and Herzegovina at 2,386 metres. Everything you need to know about the hike — from preparation to safety and the best routes.",
    metadataTitle: "Hiking Maglić in Bosnia – Complete Guide | Summit, Routes & Tips",
    metadataDescription:
      "Everything you need to know before hiking Maglić (2,386m). Routes, difficulty, what to pack and how to get there. Guided tours from Foča available — small groups.",
    content: `
      <h2>About Maglić</h2>

      <p>Maglić, at 2,386 metres, is the highest peak in Bosnia and Herzegovina. Located in Sutjeska National Park on the border with Montenegro, its name comes from the word for "fog" — a fitting description given the frequent mist that settles on the summit. The mountain is part of the Dinaric Alps and offers a genuine challenge for hikers of all experience levels.</p>

      <h2>Routes to Maglić</h2>

      <h3>Route from Tjentište</h3>
      <p>The most popular route starts from Tjentište, passes through the Perućica rainforest to Prijevor, and then climbs to the summit. This route is demanding and takes around 6–7 hours to the top, with a total round-trip time of 10–12 hours.</p>

      <h3>Route from Foča</h3>
      <p>An alternative route departs from Foča, through the village of Mrkalje to Prijevor. Slightly shorter but equally demanding. We recommend a guided tour for both routes.</p>

      <p>Our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Maglić summit and Trnovačko Lake camping tour</a> combines the ascent of the highest peak with a night beside one of the most beautiful lakes on the Bosnia–Montenegro border — a complete adventure in one trip.</p>

      <h2>Difficulty</h2>

      <p>The Maglić hike is demanding and requires good physical fitness. The route includes steep ascents, rocky trails and technically challenging terrain. We recommend having prior hiking experience before attempting Maglić.</p>

      <h3>Physical Preparation</h3>
      <p>Before the hike we recommend:</p>
      <ul>
        <li>Regular physical activity for at least a month beforehand</li>
        <li>Walks with a loaded backpack</li>
        <li>Leg-strengthening and cardiovascular training</li>
        <li>Altitude acclimatisation if you are coming from lower elevations</li>
      </ul>

      <h2>Gear</h2>

      <h3>Essential Equipment</h3>
      <ul>
        <li><strong>Hiking boots</strong> — high-cut with good grip and ankle support</li>
        <li><strong>Backpack</strong> — minimum 40L with ergonomic shoulder straps</li>
        <li><strong>Water</strong> — minimum 3L per person (more in summer)</li>
        <li><strong>Food</strong> — energy bars, nuts, sandwiches</li>
        <li><strong>Clothing</strong> — layered system (base, insulation, shell)</li>
        <li><strong>Hat and gloves</strong> — for sun and cold protection</li>
        <li><strong>Sun cream</strong> — SPF 50+ (UV is stronger at altitude)</li>
        <li><strong>First aid kit</strong> — bandages, antiseptic, basic medication</li>
      </ul>

      <h3>Recommended Additional Gear</h3>
      <ul>
        <li>Trekking poles (especially useful on the descent)</li>
        <li>GPS device or app with offline maps</li>
        <li>Headlamp with spare batteries</li>
        <li>Spare clothing</li>
        <li>Insulated flask for hot drinks</li>
      </ul>

      <h2>Best Time to Go</h2>

      <p>The best time to hike Maglić is from June to September, when conditions are most stable, snow has melted and temperatures are comfortable. Avoid winter ascents unless you are an experienced mountaineer with full winter equipment.</p>

      <h3>Weather</h3>
      <p>Mountain weather on Maglić can change rapidly. Always check the forecast before you set off and be prepared for fog, rain and strong winds.</p>

      <h2>Safety</h2>

      <h3>Always Go with a Guide</h3>
      <p>Maglić is not suitable for inexperienced hikers going solo. Always go with a licensed guide who knows the route and can ensure your safety. Our guides have years of experience on the mountain.</p>

      <h3>Safety Rules</h3>
      <ul>
        <li>Never go alone</li>
        <li>Tell someone your route and expected return time</li>
        <li>Follow your guide's instructions</li>
        <li>Do not separate from the group</li>
        <li>Know your limits</li>
      </ul>

      <h2>What to Expect on the Route</h2>

      <p>The trail to Maglić passes through varied terrain — forest paths, open meadows and rocky ascents. The final section to the summit is the most demanding, with steep rocky ground requiring care. Views from the top are spectacular — on clear days you can see surrounding peaks, lakes and distant valleys.</p>

      <h2>Photography</h2>

      <p>Maglić offers exceptional photography opportunities. The best shots come from the summit, where a 360-degree panorama opens up. Morning and evening light offer the most dramatic conditions.</p>

      <h2>Conclusion</h2>

      <p>Hiking Maglić is an unforgettable experience that requires preparation, proper gear and an experienced guide. With the right approach, it can be one of the finest mountain experiences of your life.</p>

      <p>If you want to summit Maglić with a professional guide, take a look at our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Maglić tours</a> or contact us for more information.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-02-24",
    image: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    imageAlt: "Maglić hike – tips for the route, gear and safety",
    coverImage: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    coverAlt: "Maglić hike – tips for the route, gear and safety",
    tags: ["Maglić", "hiking", "Sutjeska NP", "tips"],
  },
  {
    id: "3",
    title: "What to Pack for Sutjeska National Park – Complete Gear Guide",
    slug: "what-to-pack-sutjeska-national-park",
    excerpt:
      "A complete guide to gear and preparation for visiting Sutjeska National Park. Find out what is essential, what is recommended, and how to prepare properly for an adventure in nature.",
    metadataTitle: "What to Pack for Sutjeska NP – Hiking Gear Guide | Bosnia",
    metadataDescription:
      "Complete packing list and gear guide for hiking in Sutjeska National Park, Bosnia and Herzegovina. Essentials, camping gear, safety equipment and tips.",
    content: `
      <h2>Why Preparation Matters</h2>

      <p>Sutjeska National Park is wild, unspoiled nature with challenging terrain and unpredictable weather. The right gear and preparation can be the difference between an unforgettable experience and a difficult situation. Whether you are planning a day hike or a multi-day adventure, preparation is everything.</p>

      <h2>Footwear</h2>

      <p>Hiking boots are absolutely essential. Look for boots that:</p>
      <ul>
        <li>Have good grip on both wet and dry surfaces</li>
        <li>Provide ankle support (high-cut)</li>
        <li>Are waterproof yet breathable</li>
        <li>Are comfortable for long days on your feet</li>
      </ul>
      <p>Avoid trainers or casual shoes — the terrain in Sutjeska NP is demanding and requires proper footwear.</p>

      <h2>Backpack</h2>

      <p>For day hikes we recommend a 30–40L pack; for multi-day tours a 50–70L pack. Key features:</p>
      <ul>
        <li>Ergonomic shoulder straps with support</li>
        <li>Hip belt for stability</li>
        <li>External pockets for quick access</li>
        <li>Waterproof cover or built-in waterproofing</li>
      </ul>

      <h2>Clothing – The Layering System</h2>

      <h3>Base Layer</h3>
      <ul>
        <li>Synthetic or merino wool thermal top</li>
        <li>Thermal leggings</li>
        <li>Merino wool or synthetic socks</li>
      </ul>

      <h3>Mid Layer</h3>
      <ul>
        <li>Fleece jacket or warm jumper</li>
        <li>Extra insulation for colder days</li>
      </ul>

      <h3>Shell Layer</h3>
      <ul>
        <li>Waterproof and windproof jacket (Gore-Tex or equivalent)</li>
        <li>Waterproof trousers</li>
        <li>Spare clothing packed inside your bag</li>
      </ul>

      <h2>Food and Water</h2>

      <h3>Water</h3>
      <ul>
        <li>Minimum 2L per person for day hikes</li>
        <li>3–4L for multi-day tours</li>
        <li>Insulated flask for hot drinks (especially in cooler months)</li>
        <li>Water filter if you plan to use natural sources</li>
      </ul>

      <h3>Food</h3>
      <ul>
        <li>Energy bars</li>
        <li>Nuts (almonds, hazelnuts, walnuts)</li>
        <li>Dried fruit</li>
        <li>Sandwiches with fat and protein</li>
        <li>Chocolate for quick energy</li>
        <li>For multi-day tours: instant meals, pasta, rice</li>
      </ul>

      <h2>Camping Gear</h2>

      <h3>Tent</h3>
      <ul>
        <li>Waterproof tent with good ventilation</li>
        <li>Waterproof groundsheet (tarp or footprint)</li>
        <li>Spare tent poles</li>
      </ul>

      <h3>Sleep System</h3>
      <ul>
        <li>Sleeping bag rated for the lowest expected temperatures (to -5°C for summer, to -15°C for autumn/spring)</li>
        <li>Sleeping mat or inflatable pad for insulation</li>
        <li>Pillow (inflatable or use spare clothing)</li>
      </ul>

      <h3>Cooking</h3>
      <ul>
        <li>Portable camp stove</li>
        <li>Lightweight cookware</li>
        <li>Cup and utensils</li>
        <li>Lighter or matches (in a waterproof container)</li>
      </ul>

      <h2>Safety Equipment</h2>

      <h3>First Aid Kit</h3>
      <ul>
        <li>Bandages in various sizes</li>
        <li>Antiseptic</li>
        <li>Pain relief medication</li>
        <li>Antihistamine</li>
        <li>Tweezers and scissors</li>
        <li>Emergency foil blanket</li>
      </ul>

      <h3>Navigation</h3>
      <ul>
        <li>GPS device or app with offline maps</li>
        <li>Compass (backup)</li>
        <li>Paper maps (backup)</li>
        <li>Headlamp with spare batteries</li>
      </ul>

      <h3>Communication</h3>
      <ul>
        <li>Fully charged phone with a power bank for longer trips</li>
        <li>Satellite communicator or PLB for remote routes</li>
      </ul>

      <h2>Additional Essentials</h2>

      <ul>
        <li><strong>Sun cream</strong> — SPF 50+ (UV is stronger at altitude)</li>
        <li><strong>Sunglasses</strong> — with UV protection</li>
        <li><strong>Hat</strong> — for sun and cold protection</li>
        <li><strong>Gloves</strong> — light for summer, warm for autumn/spring</li>
        <li><strong>Trekking poles</strong> — especially useful on descents</li>
        <li><strong>Camera</strong> — with spare batteries and memory cards</li>
        <li><strong>Multi-tool</strong> — Swiss army knife or equivalent</li>
      </ul>

      <h2>What Not to Bring</h2>

      <ul>
        <li>Heavy, unnecessary equipment</li>
        <li>Glass bottles (use plastic or metal)</li>
        <li>Lots of untested new gear</li>
        <li>Valuables you cannot afford to lose</li>
        <li>Excess food (plan realistically)</li>
      </ul>

      <h2>Before You Leave</h2>

      <ul>
        <li>Check all equipment works (headlamp, GPS, stove)</li>
        <li>Make sure your boots are broken in</li>
        <li>Pack your bag correctly — heavier items higher and closer to your back</li>
        <li>Tell someone your route and expected return time</li>
        <li>Check the weather forecast</li>
        <li>Contact Sutjeska NP for the latest trail conditions</li>
      </ul>

      <h2>Organised Tours</h2>

      <p>If you are unsure about your gear or preparation, the best option is to join an organised tour. Our tours include an experienced licensed guide, camping equipment, transfers, insurance and meals.</p>

      <p>Check out our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">tours in Sutjeska NP</a> or contact us for advice on gear and preparation.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-02-01",
    image: "/images/tours/blog/sta-popnijeti-u-np-sutjeska.webp",
    imageAlt: "What to pack for Sutjeska National Park – hiking gear guide",
    coverImage: "/images/tours/blog/sta-popnijeti-u-np-sutjeska.webp",
    coverAlt: "What to pack for Sutjeska National Park – gear list for day hikes and multi-day tours",
    tags: ["Sutjeska NP", "gear", "preparation", "hiking tips"],
  },
  {
    id: "4",
    title: "Perućica Rainforest – Everything You Need to Know",
    slug: "perucica-rainforest-guide",
    excerpt:
      "Perućica is one of the last primeval forests in Europe and one of the most important natural monuments in Bosnia and Herzegovina. Discover everything you need to know about this untouched wilderness.",
    metadataTitle: "Perućica Rainforest Guide – Bosnia's Hidden Natural Wonder | Skakavac",
    metadataDescription:
      "One of only two primeval forests in Europe. Trees over 300 years old, Skakavac waterfall (75m) and vipers that guard the spring. Day tours from Foča from €90.",
    content: `
      <h2>What is Perućica?</h2>

      <p>Perućica is an ancient forest that has never been subject to commercial logging. Covering around 1,400 hectares, it is home to plant and animal species that are rare or extinct elsewhere in Europe. The oldest trees are over 300 years old and some reach 60 metres in height. It is one of only two remaining primeval forests in Europe and a UNESCO World Heritage site as part of Sutjeska National Park.</p>

      <h2>Where is it?</h2>

      <p><a href="/en/perucica-rainforest" class="text-emerald-400 hover:text-emerald-300 underline">Perućica</a> lies within Sutjeska National Park in south-eastern Bosnia and Herzegovina, close to the border with Montenegro. The forest is part of a wider protected area that also includes Maglić mountain and Trnovačko Lake.</p>

      <h2>Why is it Important?</h2>

      <h3>Biodiversity</h3>
      <p>Perućica is home to a remarkable range of rare and endangered species:</p>
      <ul>
        <li>Over 170 species of trees and shrubs</li>
        <li>Numerous fungi species</li>
        <li>Rare bird species</li>
        <li>Large mammals including bears, wolves and chamois</li>
        <li>A wealth of insects and other wildlife</li>
      </ul>

      <h3>Climate Importance</h3>
      <p>Primeval forests are critical for absorbing carbon dioxide. As one of the oldest forests in Europe, Perućica plays a particularly important role in this context.</p>

      <h3>Scientific Value</h3>
      <p>Perućica is invaluable for scientific research as a natural ecosystem largely untouched by human activity. Researchers from around the world come here to study natural processes and biodiversity.</p>

      <h2>How to Get There</h2>

      <h3>From Tjentište</h3>
      <p>The most popular route departs from Tjentište and leads through the forest to Skakavac Waterfall. This route is accessible to beginners, with well-marked trails.</p>

      <h3>From Foča</h3>
      <p>An alternative route starts from Foča through Sutjeska NP. Slightly more demanding but rewarding.</p>

      <p>For the best experience we strongly recommend a guided tour. Access to the forest is strictly controlled and entry is only permitted with a licensed guide. Our <a href="/en/tours/prasuma-perucica-vodopad-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Perućica Rainforest and Skakavac Waterfall day tour</a> lets you explore this untouched wilderness safely and responsibly.</p>

      <h2>What to See</h2>

      <h3>Ancient Trees</h3>
      <p>The most impressive feature of the forest is its ancient trees — some over 300 years old, reaching 60 metres in height, with trunks of extraordinary girth.</p>

      <h3>Skakavac Waterfall</h3>
      <p>At 75 metres, Skakavac is one of the tallest waterfalls in Bosnia and Herzegovina. Set deep within the forest, it is a spectacular natural phenomenon.</p>

      <h3>Flora and Fauna</h3>
      <p>The forest is home to numerous plant and animal species. In summer you can see wildflowers in bloom, while the surrounding woodland shelters bears, wolves and many bird species.</p>

      <h2>Best Time to Visit</h2>

      <p>Perućica is accessible year-round, but the best time to visit is May to October:</p>
      <ul>
        <li>Weather conditions are most stable</li>
        <li>Trails are dry and passable</li>
        <li>Flora is in full bloom</li>
        <li>Temperatures are comfortable for walking</li>
      </ul>

      <h2>What to Bring</h2>

      <ul>
        <li>Hiking boots with good grip (trails can be wet)</li>
        <li>Waterproof jacket (the forest is humid)</li>
        <li>Backpack with water and food</li>
        <li>Sun cream and sunglasses</li>
        <li>Camera — the forest is stunning to photograph</li>
        <li>Binoculars for birdwatching</li>
      </ul>

      <h2>Rules and Protection</h2>

      <h3>What is Allowed</h3>
      <ul>
        <li>Walking on marked trails</li>
        <li>Photography</li>
        <li>Nature observation</li>
        <li>Organised tours with a licensed guide</li>
      </ul>

      <h3>What is Not Allowed</h3>
      <ul>
        <li>Leaving marked trails</li>
        <li>Picking plants or taking anything from nature</li>
        <li>Lighting fires</li>
        <li>Leaving litter</li>
        <li>Loud behaviour that may disturb wildlife</li>
        <li>Camping outside designated areas</li>
      </ul>

      <h2>Organised Tours</h2>

      <p>Our <a href="/en/tours/prasuma-perucica-vodopad-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Perućica Rainforest day tour</a> includes a licensed guide, educational content about the forest, a visit to Skakavac Waterfall, transfer from Foča and lunch in nature.</p>

      <p>If you want to combine the rainforest with other highlights of the park, take a look at our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačko Lake and Maglić tour</a> or <a href="/en/tours/zelengora-jezera-vidikovci" class="text-emerald-400 hover:text-emerald-300 underline">Zelengora lakes tour</a>.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-01-28",
    image: "/images/tours/blog/skakavac.webp",
    imageAlt: "Perućica primeval rainforest and Skakavac Waterfall – what to know before your visit",
    tags: ["Perućica Rainforest", "Sutjeska NP", "nature", "biodiversity"],
  },
  {
    id: "6",
    title: "Skakavac Waterfall in Perućica – What to Know Before You Visit",
    slug: "skakavac-waterfall-guide",
    excerpt:
      "Skakavac Waterfall, standing 75 metres tall, lies deep within the Perućica rainforest. Everything you need to know before your visit — routes, gear and the best time to go.",
    metadataTitle: "Skakavac Waterfall Perućica – Hiking Guide | Sutjeska NP Bosnia",
    metadataDescription:
      "Guide to visiting Skakavac Waterfall (75m) in the Perućica rainforest, Sutjeska National Park. Routes, what to bring and how to book a guided tour.",
    content: `
      <h2>Where is Skakavac Waterfall?</h2>

      <p>Skakavac Waterfall is located within the <a href="/en/perucica-rainforest" class="text-emerald-400 hover:text-emerald-300 underline">Perućica primeval forest</a> — one of the oldest forests in Europe — inside Sutjeska National Park. Access is only possible with a licensed guide, as the forest is strictly protected. The route from the entrance to the waterfall takes around 2–3 hours of easy walking through untouched wilderness.</p>

      <h2>What to See Along the Way</h2>

      <p>The path to Skakavac passes ancient trees, lush vegetation and mountain streams. The forest itself is an attraction — you can see trees over 300 years old and countless plant and bird species. The waterfall reveals itself suddenly after the final climb — impressive and thunderous.</p>

      <h2>Best Time to Visit</h2>

      <p>Spring and summer (May–September) are ideal — the water flow is at its strongest and nature is in full bloom. Autumn is also beautiful, with vivid foliage. Winter can be dangerous due to icy trails.</p>

      <h2>What to Bring</h2>

      <ul>
        <li>Hiking boots with good grip (trails can be wet)</li>
        <li>Waterproof jacket (the forest is humid and rain is possible)</li>
        <li>Backpack with water and food</li>
        <li>Camera — Skakavac is spectacular to photograph</li>
      </ul>

      <h2>Organised Tours</h2>

      <p>Access to Perućica and Skakavac is only possible with a guide. Our <a href="/en/tours/prasuma-perucica-vodopad-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Perućica Rainforest and Skakavac Waterfall day tour</a> includes transfer, a licensed guide, lunch and educational content about the forest. Check available dates and <a href="/en#contact" class="text-emerald-400 hover:text-emerald-300 underline">contact us</a> to book.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-02-12",
    image: "/images/tours/blog/djevojka-na-vodopadu-skakavac.webp",
    imageAlt: "Skakavac Waterfall in Perućica rainforest – what to know before your visit",
    tags: ["Skakavac Waterfall", "Perućica Rainforest", "Sutjeska NP"],
  },
  {
    id: "7",
    title: "May Day Adventure – Last Year's Recap",
    slug: "may-day-adventure-recap",
    excerpt:
      "Last May Day — nearly 70 participants, an educational programme on Friday, perfect weather, Trnovačko Lake and Zelengora. A short recap of our May Day Adventure.",
    metadataTitle: "May Day Adventure Recap – Hiking in Sutjeska NP | Breathe Adventure",
    metadataDescription:
      "How our May Day Adventure went last year — 70 participants, bungalows at Tjentište, Trnovačko Lake hike and Zelengora. Join us this year.",
    content: `
      <h2>Numbers and Atmosphere</h2>

      <p>Nearly 70 participants — the kind of group we had long hoped to see. Friday was dedicated to arrivals, settling in and an educational programme about Sutjeska NP and the Perućica rainforest. Dinner, good company and preparations for Saturday.</p>

      <h2>Saturday – Choose Your Adventure</h2>

      <p>Saturday brought a big choice: Trnovačko Lake (moderate) or Perućica Rainforest (more demanding). The weather was perfect — sunshine and clear skies. Both groups returned happy, and the evening brought music and socialising around the camp.</p>

      <h2>Sunday – Zelengora</h2>

      <p>Sunday was reserved for a relaxed hike on Zelengora — Donje and Gornje Bare lakes, the Borić viewpoint. Perfect for unwinding before the drive home. The weather held throughout.</p>

      <h2>What's Coming This Year?</h2>

      <p>We are organising the May Day Adventure again — bungalows, food, park tickets and tours of your choice. If you want to be part of the next crew, check out our <a href="/en/tours" class="text-emerald-400 hover:text-emerald-300 underline">tours</a> and <a href="/en#contact" class="text-emerald-400 hover:text-emerald-300 underline">get in touch</a> to book your spot.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-02-14",
    image: "/images/tours/blog/prvi-maj-blog.webp",
    imageAlt: "May Day Adventure – recap from Sutjeska National Park",
    tags: ["May Day", "Tjentište", "recap", "adventure"],
  },
  {
    id: "8",
    title: "Why Sutjeska is the Best Destination in Bosnia and Herzegovina",
    slug: "why-sutjeska-is-the-best-destination",
    excerpt:
      "Everyone who comes to Sutjeska says the same thing: I need seven days here. Why Sutjeska National Park is unique — and why foreigners know it better than locals.",
    metadataTitle: "Why Sutjeska is the Best Destination in Bosnia | Breathe Adventure",
    metadataDescription:
      "Perućica rainforest, Maglić, Trnovačko Lake, Via Dinarica and the largest open-air pool in the Balkans — discover why Sutjeska is a truly unique national park.",
    content: `
    <h2>The Oldest National Park in Bosnia and Herzegovina — and Still Undiscovered</h2>
    <p>Sutjeska was declared a national park in 1962. More than 60 years of protected nature, untouched forest, rivers you can drink directly from the riverbed. And still — very few people know what lies there.</p>
    <p>Foreigners know it better. Adventurers from across Europe, hikers walking the Via Dinarica through seven countries, couples looking for something that isn't Dubrovnik or Sarajevo. They come to Sutjeska and are left speechless. They recognise its value immediately — no explanation needed. They just stop, look, and go quiet.</p>
    <p>Our own people? Many from Foča have never been to Maglić. And it's right on their doorstep.</p>

    <h2>Maglić Looks at Volujak</h2>
    <p>Maglić is the highest peak in Bosnia and Herzegovina — 2,386 metres. But it's not just a number. From Maglić you can see Volujak — the second highest peak in BiH. Two mountains looking at each other as if in conversation. Between them — the expanse of Sutjeska, the canyon, the rainforest, the river.</p>
    <p>When you bring a group to that viewpoint — there are no questions, no words. Everyone just stands and stares. That is Sutjeska.</p>

    <h2>Perućica Rainforest — The Only One in Europe</h2>
    <p>Perućica is not a forest. Perućica is a living museum that nobody built. One of only two remaining primeval forests in Europe, where trees grow and fall by their own laws as they have for thousands of years. Some trees are over 300 years old. Some fell centuries ago and still lie there, covered in moss, slowly returning to the earth.</p>
    <p>And in the middle of that silence — Skakavac. A waterfall 75 metres tall that you hear before you see it.</p>
    <p>At one spring in the forest, three vipers have lived for over ten years. They are always there. We call them the guardians of Perućica.</p>

    <h2>The Largest Open-Air Swimming Pool in the Balkans</h2>
    <p>At Tjentište, in the heart of the national park, lies the largest open-air swimming pool in the Balkans. It is filled directly with water from the Sutjeska River — cold, crystal clear, smelling of mountain and pine. Children swim, adults rest, and all around — Sutjeska National Park.</p>
    <p>Nowhere else in the Balkans can you swim in a pool filled with water from a mountain canyon.</p>

    <h2>History You Can Feel</h2>
    <p>Tjentište is not just nature. The Valley of Heroes and the Battle of Sutjeska Memorial carry within them 1943 — one of the most dramatic episodes of the Second World War in this region. Foreigners arrive knowing the history, asking questions, exploring, photographing. They respect what they see.</p>
    <p>Sutjeska is not just a mountain. It is a story about nature and people, about resistance and beauty, about what it means to live in this place.</p>

    <h2>Via Dinarica — Sutjeska on the World Map</h2>
    <p>The Via Dinarica passes through Sutjeska — a mountain route connecting the Alps with the Dinaric Alps across seven countries. Hikers from Germany, Austria, the Netherlands, Scandinavia — they walk through Sutjeska and write about it. It is already on the map of serious adventurers.</p>
    <p>We meet them on the trails. And they always say the same thing: this is one of the most beautiful sections of the entire route.</p>

    <h2>Seven Days is Not Too Much</h2>
    <p>Every part of Sutjeska has its own character. Maglić and Trnovačko Lake — one experience. Perućica and Skakavac — something completely different. Zelengora with nine lakes — a third. The Sutjeska Canyon — a fourth. Hrčavka Canyoning — a fifth.</p>
    <p>You cannot experience all of this in a weekend. And that is perhaps the greatest compliment a destination can receive — that you need seven days, but only have two.</p>
    <p>Sutjeska will not rush you. It waits. And it always has more to show.</p>
    <p>Check out our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">tours in Sutjeska NP</a> and see for yourself.</p>
  `,
    author: "Petar & Nevena",
    date: "2026-03-23",
    image: "/images/tours/blog/blog-sutjeska.png",
    imageAlt: "Sutjeska National Park – nature and views",
    coverImage: "/images/tours/blog/blog-sutjeska.png",
    coverAlt: "Why Sutjeska is the best destination in Bosnia and Herzegovina",
    tags: ["Sutjeska NP", "Maglić", "Perućica", "Via Dinarica", "Bosnia"],
  },
  {
    id: "9",
    title: "Why a Multi-Day Adventure Through Bosnia and Montenegro Changes Everything",
    slug: "multi-day-adventures-bosnia-montenegro",
    excerpt:
      "There are destinations you visit and destinations that change you. Bosnia and Herzegovina and Montenegro are the second kind. Here is why a multi-day tour through these two countries is not just a holiday — it is an experience you carry with you.",
    metadataTitle: "Multi-Day Adventures in Bosnia & Montenegro — A Shift in Perspective | Breathe Adventure",
    metadataDescription:
      "Maglić, Trnovačko Lake, mountain homesteads, Zelengora, Hrčavka, Tara, Durmitor and Piva Lake — why a multi-day tour through Bosnia and Herzegovina and Montenegro changes how you see travel.",
    content: `
    <p>Every season people ask me the same question: &quot;Petar, why here? Why not the Alps, why not Norway, why not somewhere more famous?&quot;</p>
    <p>And every time I tell them the same thing: come once. Just once. Then tell me.</p>
    <p>Bosnia and Herzegovina and Montenegro are two countries the tourism world has not yet fully discovered. And that is exactly what makes them special. No crowded trails, no restaurants on mountain summits, no Instagram filters needed to improve what nature has already done perfectly. Everything here is raw, authentic and powerful — exactly the way nature should be.</p>

    <h2>Maglić and Trnovačko Lake — where everything begins</h2>
    <p>Every multi-day tour we run starts on Maglić. The highest peak in Bosnia and Herzegovina — 2,386 metres — is not technically demanding like some Alpine summits, but it has something those summits do not: silence. No cable cars, no cafés, no organised groups of fifty people. Just you, the mountain and a view that reaches the Adriatic.</p>
    <p>And then you descend to Trnovačko Lake. One of the most beautiful mountain lakes in the Balkans, heart-shaped, surrounded by peaks. A tent on the shore, a fire in the evening, no signal and no phones. Many guests tell me it was the first night in years that they truly slept.</p>

    <h2>Katun homesteads — an authentic life that is disappearing</h2>
    <p>On the second day I take people to the katun homesteads. Stone houses, livestock, hosts who live without electricity or signal — not as a lifestyle choice, but because that is simply how it has always been here. The breakfast they prepare: fried dough, kajmak, warm milk straight from the cow, prosciutto, cheese.</p>
    <p>A guest from Berlin once told me: &quot;This is the first food in years where I know exactly where it comes from.&quot;</p>
    <p>That is something you cannot buy on any other trip. That is why people come from Germany, the Netherlands, Scandinavia — not to see a mountain, but to feel that this kind of life still exists somewhere.</p>

    <h2>Zelengora — the mountain that heals</h2>
    <p>Zelengora is different from Maglić. Lower, greener, more open. Lakes, Dinaric meadows, viewpoints from which you can see half the Balkans. This is a day for walking without pressure, for conversation, for breathing.</p>
    <p>After two demanding days — Maglić and the homesteads — Zelengora arrives like a gift. An easy hike, lunch in the open air, return to Tjentište. Many guests tell me this is their favourite day of the entire tour.</p>

    <h2>Hrčavka canyoning — water and rock</h2>
    <p>Hrčavka is not extreme. But it is intense. Entering the canyon, water, rock, natural pools, jumps for those who want them. Several hours of complete focus on what is in front of you — you cannot think about work when you are descending a waterfall.</p>
    <p>This is the day that bonds the group. Always. Without exception.</p>

    <h2>Rafting the Tara — ten years on this river</h2>
    <p>The Tara is a story of its own. I am a licensed skipper with over ten years of experience on this river and I can tell you — every descent is different. The second deepest canyon in the world, water that changes colour with the light, stops at places no tourist bus has ever reached.</p>
    <p>We run the rafting our way: without rush, without time pressure, with lunch served directly on the river. A full day. This is not a mass-market rafting trip — this is a day on one of the most beautiful rivers in Europe.</p>

    <h2>Durmitor and Piva Lake — Montenegro as a finale</h2>
    <p>Durmitor is a UNESCO World Heritage Site and for good reason. A photo safari through the massif, Žabljak, the Black Lake beneath Međed — this is one of those days when you realise just how rich this region truly is.</p>
    <p>And then Piva Lake. Forty-five kilometres long, surrounded by canyon walls. Kayaking in the morning, silence between cliffs reflected in the water. This is the end of the tour — but not the end of the experience.</p>

    <h2>Why Bosnia and Montenegro rather than the Alps or Scandinavia?</h2>
    <p>The Alps are beautiful. Scandinavia is spectacular. But neither can give you what Bosnia and Montenegro offer: authenticity.</p>
    <p>Here you can still sit with a man who has spent his whole life on the mountain and hear a story passed down through generations. Here you can still walk for hours without seeing another person. Here the mountain has not yet become a product.</p>
    <p>And precisely because of that — while it still lasts — it is worth coming.</p>
    <p>If you are interested in one of our multi-day tours, take a look at <a href="/en/tours/srce-sutjeske-5-dana" class="text-emerald-400 hover:text-emerald-300 underline">Heart of Sutjeska – 5 Days</a> or <a href="/en/tours/divlja-bosna-i-crna-gora-7-dana" class="text-emerald-400 hover:text-emerald-300 underline">Wild Bosnia and Montenegro – 7 Days</a>. For all information and reservations, feel free to get in touch.</p>
  `,
    author: "Petar",
    date: "2026-03-29",
    image: "/images/tours/gallery/zelengora.webp",
    imageAlt: "Multi-day adventures in Bosnia and Herzegovina and Montenegro – Zelengora, Maglić, Durmitor",
    coverImage: "/images/tours/gallery/zelengora.webp",
    coverAlt: "Why a multi-day adventure through Bosnia and Montenegro changes everything",
    tags: ["multi-day tours", "Bosnia", "Montenegro", "Maglić", "Tara", "Durmitor"],
  },
  {
    id: "10",
    title: "Day Trip from Sarajevo to Maglić and Sutjeska — 2 Hours and Another World",
    slug: "day-trip-sarajevo-maglic-sutjeska",
    excerpt:
      "From Sarajevo to the highest peak in Bosnia and Herzegovina and the oldest rainforest in Europe — just 2 hours by car. Most people visiting Sarajevo have no idea that one of the most beautiful adventures in the Balkans is right on their doorstep.",
    metadataTitle:
      "Day Trip from Sarajevo to Maglić and Sutjeska — 2 Hours | Udahni Avanturu",
    metadataDescription:
      "How to reach Sutjeska from Sarajevo: Maglić, Trnovačko Lake, Perućica, weekend tours, by car, bus or organised transfer.",
    content: `
    <p>One of the most common things we hear from guests who come through Sarajevo is: &quot;I had no idea this was so close.&quot;</p>

    <p>Two hours. That is all that separates Sarajevo from Sutjeska National Park — from the highest peak in Bosnia and Herzegovina, from one of the last primeval forests in Europe, from a heart-shaped mountain lake at 1,517 metres. Two hours and another world entirely.</p>

    <h2>The Drive from Sarajevo to Tjentište</h2>
    <p>You leave Sarajevo on the main road towards Foča — through Kijevo, Trnovo, Dobro Polje and Miljevina. The scenery starts before you even arrive: the Bistrica canyon. Cliffs on both sides, the river below, the road cutting through the middle. It is not a motorway — but that is exactly what makes it memorable.</p>
    <p>From Foča it is another 30 kilometres to Tjentište. Winding roads, mountains on all sides, the Sutjeska river running alongside. When you arrive at Tjentište and see the Valley of Heroes ahead of you, you understand why people told you to come.</p>
    <p><strong>Organised transfer:</strong> If you are not driving, we organise transfers from Sarajevo directly to Tjentište. You sit back, and wake up in the mountains.</p>

    <h2>What to Do When You Arrive</h2>

    <h3>Day trip — Maglić and Trnovačko Lake (€95)</h3>
    <p>This is our most well-known tour in the region, and not by accident.</p>
    <p>We drive in off-road vehicles to Prijevor at 1,520 metres above sea level. From there, the ascent to Maglić — 2,386 metres, the highest peak in Bosnia and Herzegovina. From the summit you can see Durmitor, Zelengora, Jahorina, Volujak and — on a clear day — the Adriatic Sea in the distance.</p>
    <p>Then we descend directly to Trnovačko Lake. A heart-shaped lake, turquoise water, complete silence. At Miloš and Ilija&apos;s place you can have a coffee, a beer or a rakija — in a mountain café at nearly 1,520 metres, where the beer is cooled in a 100-litre barrel of spring water.</p>
    <p>The tour takes a full day. Physically demanding, but the reward matches the effort.</p>

    <h3>Day trip — Perućica Rainforest and Skakavac Waterfall (€90)</h3>
    <p>If hiking is not your thing, this is the alternative — and it does not disappoint.</p>
    <p>Perućica is one of only two remaining primeval forests in Europe. Trees over 300 years old, a silence you simply cannot find in a city, and at the end — Skakavac. A waterfall falling 75 metres in free fall. Sound, spray, raw power.</p>
    <p>The excursion takes around 5-6 hours. Perfect for those who want nature without a demanding ascent.</p>

    <h3>Weekend — Maglić, Trnovačko Lake and mountain homesteads (€170)</h3>
    <p>This is what people come back for.</p>
    <p>Friday evening arrival, Saturday ascent to Maglić and descent to Trnovačko Lake where we pitch camp. You sleep beside the lake without signal, without noise, without any rush. Sunday morning — a walk to the katun homesteads. Stone houses without electricity, sheep, horses, a host making fresh fried dough and warm milk. A way of life unchanged for 400 years, at 1,500 metres above sea level.</p>
    <p>This is not a day trip. It is an experience you carry with you.</p>

    <h2>The Story That Says It All</h2>
    <p>Last season Tim arrived from the Netherlands with his girlfriend — they had booked a one-day trip to Maglić and Trnovačko Lake. Standard plan.</p>
    <p>At the end of the day, they did not leave.</p>
    <p>They stayed for four more days. Day one: Maglić and Trnovačko. Day two: Perućica and Skakavac. Day three: Zelengora — lakes, viewpoints, silence. Day four: sitting beside the Sutjeska river.</p>
    <p>This year they are coming back. On the agenda: Volujak.</p>
    <p>It was not the infrastructure or the hotels that kept them. It was the mountain.</p>

    <h2>On the Way: Sand Pyramids in Foča</h2>
    <p>If you are driving from Sarajevo, it is worth making a brief stop in Foča. On the edge of town, beside the road, stand natural sand pyramids — a geological curiosity you rarely encounter anywhere else. Ten minutes, a few photos, and you continue towards Tjentište. Little known, worth seeing.</p>

    <h2>How to Get There from Sarajevo</h2>
    <p><strong>By car:</strong> Sarajevo → Kijevo → Trnovo → Dobro Polje → Miljevina → Foča → Tjentište. Around 2 hours, 130 km.</p>
    <p><strong>By bus:</strong> From East Sarajevo there are daily services to Foča — departures at 07:45, 08:00, 09:00, 11:00, 13:00, 14:00, 16:00, 18:00, 19:00, 20:00. From Foča we organise the transfer to Tjentište.</p>
    <p><strong>Organised transfer:</strong> Direct minibus from Sarajevo to Tjentište — organised on request for groups. Contact us on WhatsApp +387 65 797 200.</p>
    <p><strong>Sarajevo Airport</strong> is just 85 km from Tjentište — the closest airport to Sutjeska National Park.</p>

    <h2>Come and See</h2>
    <p>Sutjeska is for people from Sarajevo what the Alps are not for people from Vienna — close, but unexplored. A two-hour drive separates the city from one of the most extraordinary national parks in Europe.</p>
    <p>Come once. After that, you will decide for yourself.</p>
  `,
    author: "Petar & Nevena",
    date: "2026-04-22",
    image: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    imageAlt: "View from Maglić summit towards Trnovačko Lake — Sutjeska National Park",
    coverImage: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    coverAlt: "View from Maglić summit towards Trnovačko Lake — Sutjeska National Park",
    tags: ["Sarajevo", "Maglić", "Sutjeska National Park", "Trnovačko Lake", "day trip"],
  },
  {
    id: "11",
    slug: "zelengora-mountain-complete-guide",
    title: "Zelengora — Complete Guide to the Most Beautiful Mountain in the Former Yugoslavia",
    metadataTitle: "Zelengora Mountain Guide — Lakes, Hiking & Tours | Udahni Avanturu",
    metadataDescription:
      "Everything you need to know about Zelengora — glacial lakes, Bregoč summit, Borić viewpoint, mountain homesteads and how to get there. Guided tours from Foča from €70.",
    excerpt:
      "Zelengora is not a mountain in the conventional sense. No sharp peaks, no icy cliffs. Something different — vast meadows as green as velvet, nine mountain lakes and a silence that draws you in slowly, without force.",
    content: `
    <h2>Why It Is Called Zelengora</h2>
<p>The name is not a metaphor. Zelengora literally means Green Mountain. When Jovo Popović wrote about it in 1935 in his book "Through the Mountains of Bosnia and Herzegovina", he described a mountain unlike any other he had seen: "There is no mountain in our lands that nature has adorned so beautifully, so gently-romantically." Ninety years later — nothing has changed.</p>

<p>Unlike Maglić, which hits you with power and altitude, Zelengora wins you over slowly. No dramatic cliffs, no demanding ascents. Wide meadows, nine lakes, hundreds of crystal-clear springs and — in August — wild blueberries growing along every trail. Guests who see them for the first time cannot believe they are allowed to pick them straight from the mountain.</p>

<h2>The Lakes of Zelengora — Which Ones and Where</h2>
<p>Zelengora has nine glacial lakes. In 1935 Popović described the main ones precisely: Štirinsko is the largest, Kotlaničko the deepest, and Crno jezero the most beautiful in terms of its natural setting — though that is debatable.</p>

<p>On one side of the mountain, accessible by dirt road (poor road quality — off-road vehicles recommended), are: <strong>Orlovačko Lake, Kotlaničko Lake, Štirinsko Lake and Jugovo Lake</strong>. You reach them from the direction of Kalinovik or via Tjentište and Čemerno pass. Orlovačko has been "declared" the most beautiful lake on Zelengora — mostly because it is the most accessible and the most photographed. We would not necessarily agree.</p>

<p>On the other side of the mountain, coming from Tjentište, are <strong>Donje Bare and Gornje Bare</strong> — two lakes reached by an hour's drive on a rough dirt road from Tjentište, accessible by off-road vehicles only. Or on foot — which is a beautiful trail through the forest where we have seen chamois running alongside us.</p>

<h2>Bregoč — The Summit That Is Not Scary</h2>
<p>Bregoč is the highest peak of Zelengora at 2,015 metres. It sounds intimidating — it is not. The ascent takes around an hour and forty minutes at a relaxed pace and is not technically demanding. From the summit you can see everything: Maglić, Volujak, Jahorina, Treskavica, and in the distance the direction of the Adriatic.</p>

<p>Directly opposite Bregoč are the <strong>Kozje Strane</strong> — a ridge that looks like an ordinary mountain path, but with sheer drops on both sides. The name is no accident — only goats (and experienced hikers) feel entirely comfortable there. For those who enjoy a touch of adrenaline without technical difficulty — Kozje Strane is a must.</p>

<h2>Borić Viewpoint — Our Favourite</h2>
<p>Thirty minutes on foot from Donje Bare is the Borić viewpoint. For us — the finest viewpoint on all of Zelengora. From Borić you can see the Sutjeska river canyon, Maglić in the background, Volujak and Zelengora spread before you. The photographs you take from here need no editing.</p>

<p>Above Donje Bare is Uglješin Vrh — from where a spectacular panorama opens in every direction.</p>

<h2>Tito's Villa at Donje Bare</h2>
<p>Josip Broz Tito knew how to choose his locations. At Donje Bare he had a villa where he rested with Jovanka. Tito had two villas in Sutjeska National Park — the only place in all of Yugoslavia where he allowed himself this within the boundaries of a national park. Donje Bare were beautiful enough for him to make an exception. The remains of the villa still stand today.</p>

<h2>Mountain Homesteads — A Life Unchanged</h2>
<p>Scattered across Zelengora are katuns — summer pastoral settlements where people bring their livestock in summer and stay until late autumn. Stone houses, sheep, horses, smoke from chimneys. Jovo Popović listed them in 1935 — many of those same katuns exist today, in the same places.</p>

<p>At a homestead on the mountain you can buy fresh kajmak, milk, sometimes cheese. It is not a shop — it is someone's home. Stopping by, saying hello, buying kajmak and having a coffee — that is part of an experience you will not find in any tourist guide.</p>

<h2>Palić's Spruce — An Endemic Species</h2>
<p>On the trail from Tjentište towards Donje Bare, you pass through a forest of Palić's spruce — an endemic tree species that grows only in this part of the world. Popović recorded them in 1935 on Husad mountain, but they also grow along the trail to Donje Bare. Very few visitors know what they are looking at — we always tell the group what it is and why it matters.</p>

<h2>Wild Blueberries in August</h2>
<p>This is a detail that appears in no tourist description of Zelengora. In August, wild blueberries grow along almost every trail on the mountain. Picking them is free — you simply reach out and pick. Guests who come for the first time cannot believe it. Blueberries straight from the mountain, no pesticides, no plastic boxes — just the mountain and you.</p>

<h2>Čemerno Pass — Where Two Seas Meet</h2>
<p>At Čemerno pass, which you cross on the way to Zelengora, lies one of the most interesting geographical points in the region. On one side of the pass, water flows towards the <strong>Adriatic Sea</strong> (into the Neretva). On the other — towards the <strong>Black Sea</strong> (into the Drina, then the Sava, then the Danube). Two rivers, two seas, one mountain pass. Very few tourist guides mention this.</p>

<h2>How to Get to Zelengora</h2>
<p>Zelengora is accessible from two directions:</p>

<p><strong>From Tjentište</strong> (towards Donje Bare, Gornje Bare and Borić viewpoint) — one hour on a rough dirt road. Off-road vehicles only. From Foča it is 30km of asphalt to Tjentište, then dirt road up the mountain.</p>

<p><strong>From Kalinovik</strong> (towards Orlovačko, Štirinsko and Kotlaničko Lakes) — poor dirt road, not recommended for standard cars. You approach either through Kalinovik or via Čemerno pass.</p>

<p>We organise transport by off-road vehicle from Foča — both to Donje Bare and to Orlovačko Lake. You do not need to worry about the road.</p>

<h2>When to Visit Zelengora</h2>
<p>Zelengora is beautiful from June to October. June brings flowers and the lush green that gave the mountain its name. July and August — blueberries, warm temperatures, ideal for camping. September — perhaps the finest month: golden colours, fewer visitors, clear skies. Popović wrote in 1935 that "the most pleasant time to visit is from June to the end of September" — and it holds true today.</p>

<h2>Our Organised Tours to Zelengora</h2>
<p>We offer four tour formats so you can experience Zelengora:</p>

<p><strong>Jeep Safari Zelengora</strong> (€70) — panoramic off-road tour with stops at lakes and viewpoints. Ideal for those who want to see the mountain without long walking. <a href="/en/tours/jeep-safari-zelengora" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>

<p><strong>Zelengora — Lakes and Viewpoints</strong> (€70) — an easy day walk through Zelengora. Donje Bare, Gornje Bare, Borić viewpoint. <a href="/en/tours/zelengora-jezera-vidikovci" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>

<p><strong>Zelengora — Bregoč Summit</strong> (€70) — for those who want the highest peak. An hour and forty minutes to the summit, panorama in every direction. <a href="/en/tours/zelengora-uspon-bregoč" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>

<p><strong>Camping on Zelengora + Jeep Safari</strong> (€160) — three days by the lake, Bregoč ascent and a safari through the mountain. <a href="/en/tours/kampovanje-zelengora-bregoč-jeep-safari" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>
`,
    author: "Petar & Nevena",
    date: "2026-05-10",
    image: "/images/tours/gallery/vidikovac-zelengora.webp",
    coverImage: "/images/tours/gallery/vidikovac-zelengora.webp",
    imageAlt: "Zelengora viewpoint Sutjeska National Park Bosnia",
    coverAlt: "Zelengora viewpoint Sutjeska National Park Bosnia",
    tags: ["zelengora", "hiking", "lakes", "sutjeska national park", "bosnia"],
  },
  {
    id: "12",
    slug: "tara-rafting-perucica-rainforest-bosnia",
    title: "A Russian Who Visited Antarctica and Three Americans — Left Speechless in Perućica",
    metadataTitle: "International Guests in Sutjeska NP — Perućica, Zelengora & Tara Rafting",
    metadataDescription:
      "Anastasija has travelled the world including Antarctica. Alex, Marco and Lin are Americans of Japanese heritage. All four were left speechless in Perućica. Here is what happened.",
    excerpt:
      "Anastasija has been travelling the world for years. She has been to Antarctica. And then she arrived in Bosnia and said something I have not forgotten: 'I cannot believe everything you have in such a small area.'",
    date: "2026-05-21",
    image: "/images/tours/blog-trnovacko-perucica-rafting/japanci-na-trnovackom-jezeru.webp",
    coverImage: "/images/tours/blog-trnovacko-perucica-rafting/japanci-na-trnovackom-jezeru.webp",
    imageAlt: "Guests at Trnovačko Lake Sutjeska National Park",
    coverAlt: "Guests at Trnovačko Lake Sutjeska National Park",
    author: "Petar & Nevena",
    tags: ["perućica", "skakavac", "zelengora", "tara rafting", "international guests", "sutjeska national park"],
    images: [
      { src: "/images/tours/blog-trnovacko-perucica-rafting/ekipa-prasuma.webp", alt: "Group in Perućica Rainforest" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/odmor-perucica.webp", alt: "Rest in Perućica" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/japanci-na-trnovackom-jezeru.webp", alt: "Japanese-Americans at Trnovačko Lake" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/alex-na-trnovackom-jezeru.webp", alt: "Alex at Trnovačko Lake" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/ekipa-na-trnovackom.webp", alt: "Group at Trnovačko Lake" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/trnovacko-u-maju.webp", alt: "Trnovačko Lake in May" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/zelengora-gornje-bare.webp", alt: "Zelengora Gornje Bare" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/gornje-bare-anastasija.webp", alt: "Anastasija at Gornje Bare" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/put-za-boric-anastasija.webp", alt: "On the way to Borić" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/boric-anastasija-pogled.webp", alt: "View from Borić" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/skakavac-vodopad-pogled.webp", alt: "Skakavac Waterfall" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/boric-pogled-maglic-perucica.webp", alt: "View from Borić towards Maglić and Perućica" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/pored-puta-za-tjentiste.webp", alt: "On the road to Tjentište" },
    ],
    content: `<p>Anastasija has been travelling the world for years. She has been to Antarctica. She has seen things most of us never will. And then she arrived in Bosnia and said something I have not forgotten: "I cannot believe everything you have in such a small area."</p>

<p>With her were three friends from America — Alex, Marco and Lin, of Japanese heritage. Four completely different people, with experiences from all over the world. And all four were left speechless in the same place — in front of Skakavac.</p>

<h2>When You Hear the Waterfall Before You See It</h2>

<p><a href="/en/perucica-rainforest" class="text-emerald-400 hover:text-emerald-300 underline">Perućica</a> does not hit you immediately. You enter slowly, through forest that grows denser, trees taller, light scarcer. And then you start to hear a sound. Quiet at first, then louder.</p>

<p>Alex was the first to stop. "This sounds insane" — he said, still through the trees, before we had reached the clearing.</p>

<p>That day Skakavac was at full power. The winter had left plenty of snow, the tributaries were swollen, and 75 metres of water were falling with everything they had. The spray was felt three metres away, the wind from the waterfall carrying fine droplets and a cold that cuts through you.</p>

<p>Marco and Lin immediately headed towards it. They wanted to swim. Three metres away — they stopped, laughed and gave up. The temperature of the water and the wind left no other option. Which was probably for the best.</p>

<h2>A Rainforest That Has Never Been Touched</h2>

<p>The Japanese have a particular relationship with nature and antiquity. When we told them on the path through Perućica about a tree three hundred years old standing a few metres away from us, and about the tree beside it that fell nobody knows when and is slowly returning to the earth — Alex, Marco and Lin stopped walking.</p>

<p>They stood still. They looked. There was the kind of silence you never hear in a city.</p>

<p>"So nobody has ever touched this?" — Lin asked.</p>

<p>"Nobody. Not a single human hand."</p>

<p>They were taken aback. Japan has ancient forests, but most are managed, protected, tended. A rainforest that lives and dies by its own rules — that is something different. That left them more speechless than the waterfall itself.</p>

<h2>Anastasija and the Bad Roads</h2>

<p>On one of our roads — and our roads are what they are — Anastasija was looking out the window and said: "Petar, I really cannot believe how bad these roads are."</p>

<p>I told her: "Do you think the nature would be this wild if the roads were good?"</p>

<p>She laughed. Thought about it. "You are right. If the roads were good, there would be a hundred more people around us right now. This way we are alone."</p>

<p>Anastasija has been to Antarctica. She has seen places you cannot reach even with good roads. And she said that Bosnia has enormous potential — but that there is something special in precisely that inaccessibility. That the wilderness is wild because nobody owns it or tidies it up.</p>

<h2>Rafting the Tara — From Brstenovica</h2>

<p>We did the rafting from Brstenovica — the point where the real rafting begins, not the shorter version from halfway down. I have over ten years of experience on the Tara, I learned to swim and dive on it, and I know it well enough to know when it is safe to start from the beginning and when it is not.</p>

<p>That section most groups avoid — it is not avoided by accident. The rapids are bigger, the water faster, the raft less predictable. But we were a good team, and the Tara rewarded us.</p>

<p>On one of the big rapids — the raft tilted, the wave hit, water came in over the side. Anastasija went down to the bottom of the raft, grabbed her paddle, sat back in her place.</p>

<p>And said, loudly, while we were all laughing: "This is f***ing amazing. This is f***ing insane."</p>

<p>Perfectly put.</p>

<h2>Maglić — Next Time</h2>

<p>They wanted to go to Maglić. There was heavy snow and ice on the trail, and we did not climb — safety always comes before ambition. When the ground is not safe, we do not go up regardless of how beautiful the sky looks.</p>

<p>Anastasija said she is coming back next year. With a friend who was blown away by the photos and videos. Maglić is on the list.</p>

<p>Alex, Marco and Lin — who knows. But Perućica changed them in ways I did not expect. When someone who grew up in Japanese culture — with a deep respect for nature — stands in front of a rainforest thousands of years old and asks "nobody has ever touched this?" — and in the silence understands what that means — then you know that your corner of the world is something special.</p>

<h2>As Far as I Am Concerned</h2>

<p>I have guided tours for years. I have seen the reactions of hundreds of people. But this group reminded me why I do what I do.</p>

<p>Anastasija, who had been to Antarctica — and was moved by Bosnia. Alex, who heard Skakavac through the trees and said "this sounds insane". Lin, who stopped in front of an ancient tree and asked if anyone had ever touched it.</p>

<p>They did not come here because it is easy to get here. They came because it is worth it.</p>

<p>And that, in the end, is the only travel guide that ever makes sense.</p>`,
  },
  {
    id: "13",
    slug: "tara-canyon-bosnia-vranovina",
    title: "Tara Canyon from Bosnia: Vranovina, the Village on the Edge of Europe's Deepest Canyon",
    metadataTitle: "Tara Canyon from Bosnia: Vranovina Viewpoint Guide | Udahni Avanturu",
    metadataDescription:
      "Europe's deepest canyon from the Bosnian side. How to reach Vranovina above the Tara Canyon near Foča, what you'll see and when to go.",
    excerpt:
      "Most photos of the Tara Canyon you'll find online are taken in Montenegro. But on the Bosnian side, above Foča, there is a small village called Vranovina, where the meadows end at the canyon's edge.",
    author: "Udahni Avanturu",
    date: "2026-12-04",
    image: "/images/blog/vranovina/vranovina-kanjon-tare-planinar-na-ivici.webp",
    coverImage: "/images/blog/vranovina/vranovina-kanjon-tare-planinar-na-ivici.webp",
    imageAlt: "Hiker on the edge of the Tara Canyon above Vranovina, Bosnia, with Maglić behind",
    coverAlt: "Hiker on the edge of the Tara Canyon above Vranovina, Bosnia, with Maglić behind",
    ogImage: "/images/og/blog/vranovina-kanjon-tare-og.jpg",
    tags: ["tara canyon", "tara river canyon", "tara canyon bosnia", "deepest canyon in europe", "tara canyon viewpoint", "vranovina", "foča"],
    images: [
      { src: "/images/blog/vranovina/kanjon-tare-v-procjep-vranovina.webp", alt: "Deep V-shaped gorge of the Tara River Canyon seen from Vranovina" },
      { src: "/images/blog/vranovina/vranovina-selo-drvene-kuce-snijeg.webp", alt: "Old wooden houses of Vranovina village in snow above the Tara Canyon" },
      { src: "/images/blog/vranovina/pogled-vranovina-kanjon-tare-maglic-volujak.webp", alt: "View from Vranovina across the Tara Canyon to Maglić and Volujak" },
      { src: "/images/blog/vranovina/magla-preko-ivice-kanjona-tare.webp", alt: "Fog spilling over the edge of the Tara Canyon on a winter morning" },
      { src: "/images/blog/vranovina/borova-suma-magla-kanjon-tare.webp", alt: "Snow-covered pine forest in fog on the slopes of the Tara Canyon" },
      { src: "/images/blog/vranovina/setnja-livadama-do-ivice-kanjona-tare.webp", alt: "Walking across the meadows to the Tara Canyon edge near Vranovina" },
      { src: "/images/blog/vranovina/planinar-ivica-kanjona-tare-snijeg.webp", alt: "Hiker crouching on the snowy edge of the Tara Canyon above Vranovina" },
    ],
    faqs: [
      { q: "How deep is the Tara Canyon?", a: "Up to around 1,300 m, which makes it the deepest canyon in Europe. Below Vranovina, on the Bosnian side, it is close to a kilometer deep." },
      { q: "Can you see the Tara Canyon from Bosnia?", a: "Yes. The last 36 km of the canyon form the border between Bosnia and Herzegovina and Montenegro. From Vranovina, above Foča, you stand directly on the edge." },
      { q: "How do I get to Vranovina?", a: "It's 45 to 50 km from Foča: about 20 km of asphalt, then a gravel road. A 4x4 is recommended. From the parking spot it's a 20-minute walk to the edge." },
      { q: "How far is Vranovina from Sarajevo?", a: "About 3.5 hours by car." },
      { q: "Can I visit Vranovina with a guide?", a: "Yes. Udahni Avanturu runs day trips to Vranovina for groups of at least 4 people, at €65 per person." },
    ],
    content: `
<p>Most photos of the Tara Canyon you'll find online are taken in Montenegro, from the Đurđevića Tara bridge or near Žabljak. But the canyon doesn't end there. Its last stretch runs along the border between Montenegro and Bosnia and Herzegovina, and on the Bosnian side, above Foča, there is a small village called Vranovina. The houses stand on meadows that end at the canyon's edge.</p>

<p>We went up after the first snow of the season. This is what we found and what you need to know if you want to go.</p>

<h2>The Tara Canyon: the facts</h2>

<p>The Tara River Canyon is about 82 km long and up to around 1,300 m deep, which makes it the deepest canyon in Europe. Most of it lies in Montenegro, inside Durmitor National Park, a UNESCO World Heritage Site. The last 36 km of the canyon form the border between Montenegro and Bosnia and Herzegovina. Near Hum, the Tara meets the Piva river and together they become the Drina.</p>

<p>In 2022 the Bosnian part of the Tara was declared a protected area, a nature park managed from Foča. The section below Vranovina is part of it.</p>

<h2>Vranovina: a village on the edge</h2>

<p>Vranovina is a scattering of old wooden houses on open meadows above the canyon. Around ten people live in the area year-round, most of them elderly. In summer, families come back to the villages and stay in their old houses for a while.</p>

<p>There is no viewpoint platform, no railing and no sign. From the place where you leave the car, it's about a 20-minute walk across meadows to the edge. Then the ground simply stops, and the canyon opens below you.</p>

<h2>What you see from the edge</h2>

<p>Below you is the Tara Canyon, close to a kilometer deep at this point. On the other side, you look straight at Maglić, the highest mountain in Bosnia and Herzegovina, with Volujak next to it, and the peaks of Durmitor further away, including Bobotov Kuk.</p>

<p>On the morning we were there, fog lay inside the canyon and spilled over the edge, while the peaks above stayed in clear sky. You can't see the river from most of the edge. You only know it's down there.</p>

<h2>Wildlife around Vranovina</h2>

<p>The fresh snow was full of animal tracks. On the way up we saw roe deer, and a chamois on the rocks below the edge. The study prepared for the protected area lists bears, wolves and chamois in the forests of the canyon, and traces of lynx were also found.</p>

<p>This is wild country. If you go on your own, keep your distance from animals and don't leave food behind.</p>

<h2>How to get to Vranovina</h2>

<p>Vranovina is about 3.5 hours by car from Sarajevo. From Foča it's 45 to 50 km. The first 20 km are on asphalt and the rest is a gravel road. A 4x4 vehicle is recommended, especially after rain or snow. From where you park, it's a 20-minute walk across the meadows to the canyon edge.</p>

<p>There is no public transport and no marked trail. If you don't know the area, it's easier to go with someone who does.</p>

<h2>When to go</h2>

<p>In summer the gravel road is easiest and the villages have more people in them. In winter the views are at their clearest, and on cold mornings the canyon often fills with fog, but the road needs a 4x4 and some experience on snow. Whatever the season, start early: the light over the canyon is best in the morning.</p>

<h2>Day trip to Vranovina with Udahni Avanturu</h2>

<p>We organize guided day trips to Vranovina from Foča. The trip runs for groups of at least 4 people, at €65 per person.</p>

<p>To book, message us on <a href="https://wa.me/38765797200" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:text-emerald-300 underline">WhatsApp</a> or send an enquiry through the <a href="/en#contact" class="text-emerald-400 hover:text-emerald-300 underline">contact form</a>.</p>

<p>If you're staying longer in the area, Vranovina combines well with <a href="/en/tours/rafting-tarom-na-nas-nacin" class="text-emerald-400 hover:text-emerald-300 underline">rafting on the Tara</a>, <a href="/en/maglic-hike" class="text-emerald-400 hover:text-emerald-300 underline">a hike to Maglić</a> or a day in <a href="/en/sutjeska-national-park" class="text-emerald-400 hover:text-emerald-300 underline">Sutjeska National Park</a>.</p>
`,
  },
];

export function getBlogPostENBySlug(slug: string): BlogPostEN | undefined {
  const s = decodeURIComponent(slug).trim().toLowerCase();
  return blogPostsEN.find((post) => post.slug.trim().toLowerCase() === s);
}
