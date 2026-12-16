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
    id: "14",
    title: "Hiking in Bosnia and Herzegovina: The Best Day Hikes in Sutjeska",
    slug: "hiking-in-bosnia-sutjeska-day-hikes",
    excerpt:
      "If you want one place to hike in Bosnia and Herzegovina, make it Sutjeska National Park. The country's highest peak, a primeval forest, glacial lakes and mountain meadows, all within an hour of Foča. Here are the four day hikes we would send a friend on, and how to pick the right one.",
    metadataTitle: "Hiking in Bosnia and Herzegovina: The Best Day Hikes in Sutjeska",
    metadataDescription:
      "The best day hikes in Bosnia and Herzegovina: Maglić, Trnovačko Lake, the Perućica rainforest and Zelengora. Difficulty, time, season and how to get there from Sarajevo.",
    content: `
      <p>Bosnia and Herzegovina is one of the least crowded mountain countries in Europe. You can walk all day and meet a shepherd, a few horses and nobody else. If you have time for only one hiking area, make it Sutjeska National Park in the south-east, on the border with Montenegro. It is the oldest national park in the country, and it holds the highest peak, one of the last primeval forests in Europe and a mountain full of glacial lakes, all within an hour of Foča.</p>

      <p>We are a small team of licensed guides from Foča and we walk these trails every season. These are the four day hikes we would send a friend on.</p>

      <h2>The four best day hikes in Sutjeska</h2>

      <h3>1. Trnovačko Lake: the easy classic</h3>

      <p>A heart-shaped glacial lake at 1,517 metres beneath Maglić, right on the border with Montenegro. From Prijevor it is about 5 km and 1.5 to 2 hours on foot, on a trail that anyone with normal fitness can walk. You pass shepherd huts where people still spend the summer with their sheep, and at the lake there is a small mountain café where the beer chills in a barrel of spring water. In July and August you can swim.</p>

      <p><strong>Difficulty:</strong> easy to moderate. <strong>Best for:</strong> first-timers, families with older kids, anyone who wants a beautiful day without a summit. Read the full <a href="/en/blog/trnovacko-lake-guide" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačko Lake guide</a>.</p>

      <h3>2. Maglić: the highest mountain in Bosnia and Herzegovina</h3>

      <p>At 2,386 metres, Maglić is the roof of the country. The classic day hike is a loop: from Prijevor to the summit in around 2.5 hours, down to Trnovačko Lake in another 2.5 hours, and back to Prijevor in 2 hours. That is 8 to 9 hours of walking with steep and rocky sections near the top. From the summit you see Durmitor, Zelengora, Volujak, Bioč and the lake far below.</p>

      <p><strong>Difficulty:</strong> demanding. <strong>Best for:</strong> fit hikers who want the summit. If you are not sure, camp at the lake and climb on the second day. Read the full <a href="/en/blog/maglic-hike-guide" class="text-emerald-400 hover:text-emerald-300 underline">Maglić hike guide</a>.</p>

      <h3>3. Perućica rainforest and Skakavac waterfall</h3>

      <p>Perućica is a strict nature reserve that has never been logged. Beeches, firs and spruces more than 300 years old stand up to 60 metres tall, and fallen giants lie covered in moss where they dropped. From Dragoš Sedlo it is about two hours on foot through the heart of the forest to Skakavac, a 75-metre waterfall, and two hours back. You can enter only with a licensed guide, and the entry fee is €35 per person.</p>

      <p><strong>Difficulty:</strong> moderate, with a steep and slippery descent towards the waterfall. <strong>Best for:</strong> anyone who wants something you cannot see anywhere else in Europe. Read the full <a href="/en/blog/perucica-rainforest-guide" class="text-emerald-400 hover:text-emerald-300 underline">Perućica rainforest guide</a>.</p>

      <h3>4. Zelengora: lakes and viewpoints</h3>

      <p>Zelengora is the green mountain of the park, with nine glacial lakes, wide meadows and viewpoints over the Sutjeska canyon. You reach the lakes by off-road vehicle and walk between them, so there are no big climbs. From the Borić viewpoint you look straight down into the canyon with Maglić in front of you. In August wild blueberries grow along the trails, and chamois are a common sight.</p>

      <p><strong>Difficulty:</strong> easy. <strong>Best for:</strong> families, older hikers and photographers. For a summit, add Bregoč, the highest peak of Zelengora. Read the full <a href="/en/blog/zelengora-mountain-complete-guide" class="text-emerald-400 hover:text-emerald-300 underline">Zelengora guide</a>.</p>

      <h2>Which hike should you choose?</h2>

      <table>
        <thead>
          <tr><th>Hike</th><th>Walking time</th><th>Difficulty</th><th>Highlight</th></tr>
        </thead>
        <tbody>
          <tr><td>Trnovačko Lake</td><td>3–4 h return</td><td>Easy to moderate</td><td>Heart-shaped lake, swimming</td></tr>
          <tr><td>Maglić loop</td><td>8–9 h</td><td>Demanding</td><td>Highest peak in Bosnia</td></tr>
          <tr><td>Perućica and Skakavac</td><td>About 4 h return</td><td>Moderate</td><td>Primeval forest, 75 m waterfall</td></tr>
          <tr><td>Zelengora lakes</td><td>Short walks</td><td>Easy</td><td>Glacial lakes, canyon views</td></tr>
        </tbody>
      </table>

      <h2>When to go hiking in Bosnia</h2>

      <p>The hiking season in Sutjeska runs from June to October. In June the last snow is melting on Maglić and everything is green. July and August are the warmest and best for swimming in the lakes, but afternoon storms can come quickly on the high peaks. September is our favourite month: stable weather, fewer people and golden slopes. Winter hiking is only for experienced mountaineers with full winter gear.</p>

      <h2>How to get there</h2>

      <p>Foča is the base for all four hikes. It is about 1.5 to 2 hours by car from Sarajevo and about an hour from the Montenegrin border. From Foča, Tjentište and the park entrance are 25 minutes away. The trailheads at Prijevor, Dragoš Sedlo and on Zelengora are on gravel mountain roads, which is why we drive our groups in off-road vehicles.</p>

      <p>If you are staying in Sarajevo and do not have a car, we run a <a href="/en/tours/trnovacko-lake-day-trip-from-sarajevo" class="text-emerald-400 hover:text-emerald-300 underline">Sunday day trip from Sarajevo to Trnovačko Lake</a> in July and August, with transport and a guide included.</p>

      <h2>Do you need a guide?</h2>

      <p>For Perućica, yes: the reserve can only be entered with a licensed guide. For the other hikes it is not required, but there are good reasons to take one. There is no mobile signal on most of the mountain, fog can come down in minutes, and the trails are not marked everywhere. On Maglić people have lost their lives. A local guide also knows the shepherds, the springs and the café at the lake, which is half the experience.</p>

      <p>One more thing about hiking anywhere in Bosnia and Herzegovina: some areas of the country still have uncleared landmines from the 1990s. Stay on marked trails, never take shortcuts through abandoned fields or ruined houses, and ask locals before you go off-trail. The trails in this guide are ones we walk every season.</p>

      <h2>What to bring</h2>

      <p>Hiking boots with good grip, not trainers. Layers, a windproof jacket even in August, and a warm layer for the summit. At least 1.5 litres of water for the lake and 2 to 3 litres for Maglić, plus food for the day. Sun cream and a hat. Cash for park fees and the café, and your ID or passport, because Trnovačko Lake is on the Montenegrin side of the border.</p>

      <h2>Want more than a day?</h2>

      <p>The finest way to see Sutjeska is to stay on the mountain. On our <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">three-day camping trip at Trnovačko Lake</a> you sleep in Montenegro, climb Maglić rested and have breakfast at a shepherd's hut. All group departures for 2027 are in our <a href="/en/calendar-2027" class="text-emerald-400 hover:text-emerald-300 underline">season calendar</a>.</p>
    `,
    faqs: [
      {
        q: "Is Bosnia and Herzegovina good for hiking?",
        a: "Yes. It has high limestone mountains, glacial lakes and primeval forest, and far fewer hikers than the Alps. Sutjeska National Park is the best place to start.",
      },
      {
        q: "What is the highest mountain in Bosnia and Herzegovina?",
        a: "Maglić, at 2,386 metres, in Sutjeska National Park on the border with Montenegro.",
      },
      {
        q: "What is the easiest hike in Sutjeska?",
        a: "The Zelengora lakes and the trail to Trnovačko Lake. Both are suitable for anyone with normal fitness.",
      },
      {
        q: "Can I do a hiking day trip from Sarajevo?",
        a: "Yes. Foča is 1.5 to 2 hours from Sarajevo, and in July and August we run a Sunday day trip from Sarajevo to Trnovačko Lake with transport included.",
      },
      {
        q: "Is it safe to hike in Bosnia?",
        a: "On well-known trails with a local guide, yes. Some areas still have landmines from the 1990s, so stay on marked trails and ask locals before going off-trail.",
      },
      {
        q: "When is the best time to hike in Bosnia?",
        a: "June to October. September usually has the most stable weather and the fewest people.",
      },
    ],
    author: "Petar & Nevena",
    date: "2026-12-16",
    image: "/images/sezona2026/planinarka-greben-maglic-pogled.webp",
    imageAlt: "Hiker on a ridge of Maglić looking out over Sutjeska National Park",
    coverImage: "/images/sezona2026/planinarka-greben-maglic-pogled.webp",
    coverAlt: "Hiker on a ridge of Maglić looking out over Sutjeska National Park",
    ogImage: "/images/og/og-sutjeska-np.jpg",
    tags: ["Bosnia and Herzegovina", "hiking", "Sutjeska NP", "Maglić"],
  },
  {
    id: "1",
    title: "Trnovačko Lake Hike: Route, Maglić Views & Tips (2027)",
    slug: "trnovacko-lake-guide",
    excerpt:
      "A heart-shaped lake at 1,517 metres beneath Maglić, right on the border of Bosnia and Montenegro. How to get there from Prijevor, how long the trail takes, where to camp and what the climb to Bosnia's highest peak looks like from the shore.",
    metadataTitle: "Trnovačko Lake Hike: Route, Maglić Views & Tips (2027)",
    metadataDescription:
      "How to reach Trnovačko Lake, how long the trail from Prijevor takes, where to camp and how to climb Maglić from the lake. Tips from a licensed local guide in Foča.",
    content: `
      <p>At Prijevor, at around 1,660 metres, Miloš is sitting outside his stone hut. He has lived up here all his life, with no electricity and no internet. When you pass him in the morning he is already making coffee, and he offers it to everyone. Somewhere between that coffee and your first look towards the lake through the mist, the trip to Trnovačko begins.</p>

      <h2>Where is Trnovačko Lake?</h2>

      <p>Trnovačko Lake lies at 1,517 metres beneath <a href="/en/blog/maglic-hike-guide" class="text-emerald-400 hover:text-emerald-300 underline">Maglić</a>, the highest peak in Bosnia and Herzegovina. The lake itself is on the Montenegrin side of the border, in Piva Nature Park, but almost everyone reaches it through Sutjeska National Park in Bosnia. It is surrounded by Maglić, Volujak and Bioč. It is a glacial lake shaped like a heart, and the shape is clearest from the viewpoint above the shore, a 15-minute climb from the water.</p>

      <p>No road leads to the lake. There is no mobile signal and no electricity. There is the mountain, the lake and you, and that turns out to be more than enough.</p>

      <h2>How to get to Trnovačko Lake</h2>

      <p><strong>From Prijevor (the usual route).</strong> Prijevor is about 50 km from Foča, roughly an hour's drive, much of it on gravel roads through Sutjeska National Park, so we go in off-road vehicles. From Prijevor to the lake is about 5 km on foot, 1.5 to 2 hours of walking. The trail is not technical. Anyone with normal fitness can do it, from teenagers to people in their sixties.</p>

      <p><strong>From Montenegro, via Mratinje.</strong> A longer route from the Montenegrin side, around 5 hours of walking through mountain pastures. Beautiful, but too long for a day trip.</p>

      <p>Prijevor has katuns, summer shepherd settlements where people still live the way they did 300 years ago: sheep, horses, stone huts, smoke from the chimneys. And Miloš with his coffee.</p>

      <p>Entry to Sutjeska National Park is €10 per person, and a day visit to Piva Nature Park is €1 per person. Both are included in our tour prices, except on the <a href="/en/tours/trnovacko-lake-day-trip-from-sarajevo" class="text-emerald-400 hover:text-emerald-300 underline">Sunday day trip from Sarajevo</a>, where you pay them at the entrance.</p>

      <h2>The lake</h2>

      <p>The water is crystal clear and cold even in midsummer. You can swim, and in July and August many people do. On a still day it mirrors Maglić, Volujak and Bioč.</p>

      <p>On the shore there is a small mountain café run by Miloš and Ilija. Rakija, beer, coffee, tea: everything you need after the trail or after Maglić. The beer chills in a 100-litre barrel of ice-cold spring water. Whoever sits there and picks up that beer never forgets the taste. People who have never had a beer in their lives drink one there.</p>

      <h2>You sleep in Montenegro and climb in Bosnia</h2>

      <p>Few visitors know this before they arrive. When you camp at Trnovačko Lake, you sleep in Montenegro. In the morning you climb Maglić, the highest peak in Bosnia and Herzegovina, and come back to Montenegro to sleep. The next morning you walk back into Bosnia through the mountains. No border crossing, no passport stamp.</p>

      <h2>Climbing Maglić from the lake</h2>

      <p>Maglić (2,386 m) rises directly above the lake. The ascent from the lake to the summit takes around 2.5 hours, and the full outing back to camp takes four to five hours depending on your pace. It is not a via ferrata, but the last section to the summit is steep and rocky and needs care. On a clear day the summit shows you the lake below, Volujak and Bioč, Durmitor, Zelengora, Piva Lake and Foča.</p>

      <p>Those who do not want to summit stay by the lake, walk the shore and swim if it is warm. Read more about the climb itself in our <a href="/en/blog/maglic-hike-guide" class="text-emerald-400 hover:text-emerald-300 underline">Maglić hike guide</a>.</p>

      <h2>Camping on the shore</h2>

      <p>The meadows around the lake are perfect for a tent. A fire, the stars, and a silence in which you hear only water and wind. Your phone becomes a camera and nothing more. Mornings start with coffee while the mist still hangs over the water.</p>

      <p>If you camp on your own, bring a tent, a sleeping bag rated for cold nights, a mat and warm clothes. Nights at 1,500 metres can be cold even in August, and in June and September temperatures drop close to freezing. On our camping tour we provide all the gear: tents, sleeping bags, mats and the kitchen. You bring only your personal things.</p>

      <p>On the second morning, before or after Maglić, we stop for breakfast at a katun on Prijevor. Fried dough, homemade kajmak, warm sheep's milk and smoked ham. All of it made right there on the mountain.</p>

      <h2>When to go</h2>

      <p>The season runs from June to September. June and September are quieter, with fewer people and fresher air, but cold nights. July and August are the warmest, when the lake has its best colour and is best for swimming. Crowds are relative here, because there is no road to the lake.</p>

      <p>The mountain does what it wants. A clear morning can turn foggy by noon and be sunny again in the afternoon, so pack for every scenario.</p>

      <h2>What to bring</h2>

      <p>Hiking boots are a must, not trainers and not sandals. Add layered clothing, a windproof jacket even in August, a 25 to 35 litre backpack, at least 1.5 litres of water, a hat and gloves for the night in camp, sun cream and a fully charged phone. There are springs along the trail, but carry your own water.</p>

      <h2>Map</h2>

      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.475!2d18.7358!3d43.2828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDE2JzU4LjEiTiAxOMKwNDQnMDguOSJF!5e0!3m2!1ssr!2sba!4v1709308800" width="100%" height="400" style="border:0;max-width:100%;border-radius:12px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Trnovačko Lake location"></iframe>

      <h2>Guided tours to Trnovačko Lake</h2>

      <p>We run three tours to the lake. The <a href="/en/tours/trnovacko-lake-day-hike" class="text-emerald-400 hover:text-emerald-300 underline">day hike</a> is the relaxed one: the lake only, no summit. <a href="/en/tours/maglic-guided-hike" class="text-emerald-400 hover:text-emerald-300 underline">Maglić and Trnovačko Lake</a> combines the summit and the lake in one harder day. <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Camping with the Maglić ascent</a> takes three days and includes a camp at the lake and breakfast at a katun. Dates for 2027 are in the <a href="/en/calendar-2027" class="text-emerald-400 hover:text-emerald-300 underline">season calendar</a>.</p>

      <p>The <a href="/en/blog/perucica-rainforest-guide" class="text-emerald-400 hover:text-emerald-300 underline">Perućica rainforest</a> is in the same area, so many visitors combine both in one trip.</p>
    `,
    faqs: [
      {
        q: "Is Trnovačko Lake in Bosnia or Montenegro?",
        a: "The lake is on the Montenegrin side of the border, in Piva Nature Park. Most visitors reach it from Bosnia, from Prijevor in Sutjeska National Park, without crossing a border checkpoint.",
      },
      {
        q: "How long is the hike to Trnovačko Lake?",
        a: "From Prijevor about 5 km, 1.5 to 2 hours of walking on a non-technical trail. From Montenegro, via Mratinje, around 5 hours.",
      },
      {
        q: "Can you drive to the lake?",
        a: "No. You can drive to Prijevor, ideally in an off-road vehicle, and walk from there.",
      },
      {
        q: "Can you swim in Trnovačko Lake?",
        a: "Yes. The water is cold even in summer, but in July and August many people swim.",
      },
      {
        q: "How much is the entrance fee?",
        a: "Sutjeska National Park is €10 per person and Piva Nature Park €1 per person for a day visit. Both are included in our tours, except the Sunday day trip from Sarajevo, where you pay them at the entrance.",
      },
      {
        q: "How long does it take to climb Maglić from the lake?",
        a: "Around 2.5 hours to the summit, and four to five hours for the full outing back to camp.",
      },
    ],
    author: "Petar & Nevena",
    date: "2026-12-15",
    image: "/images/tours/blog/trnovacko-jezero-maglic-sutjeska.webp",
    imageAlt: "Trnovačko Lake beneath Maglić on the Bosnia–Montenegro border",
    coverImage: "/images/tours/blog/trnovacko-jezero-maglic-sutjeska.webp",
    coverAlt: "Trnovačko Lake beneath Maglić on the Bosnia–Montenegro border",
    ogImage: "/images/og/og-trnovacko.jpg",
    tags: ["Trnovačko Lake", "Maglić", "Sutjeska NP", "camping"],
  },
  {
    id: "2",
    title: "Maglić Hike: Bosnia's Highest Peak (2,386 m) – Route Guide",
    slug: "maglic-hike-guide",
    excerpt:
      "At 2,386 metres, Maglić is the highest mountain in Bosnia and Herzegovina. Which trail leads to the top, how long the climb takes, how hard it is, where to find water and when to go, from a guide who climbs it every season.",
    metadataTitle: "Maglić Hike: Bosnia's Highest Peak (2,386 m) – Route Guide",
    metadataDescription:
      "How to climb Maglić, the highest mountain in Bosnia and Herzegovina: trail, difficulty, time and best season, from a licensed mountain guide.",
    content: `
      <p>At 2,386 metres, Maglić is the highest peak in Bosnia and Herzegovina. It stands in Sutjeska National Park, right on the border between Bosnia and Montenegro, above Trnovačko Lake and the Perućica rainforest. We climb it every season, and this is everything you need to know before you go.</p>

      <h2>The highest mountain in Bosnia and Herzegovina</h2>

      <p>If you are wondering what the highest mountain in Bosnia and Herzegovina is, the answer is Maglić, at 2,386 metres. The summit sits right on the border, so from the top you see Bosnia and Montenegro in a single look. Volujak and Bioč stand right next to it, with the Sutjeska canyon below.</p>

      <h2>Why is it called Maglić?</h2>

      <p>The name is no accident. Local people named it after the fog (magla) that so often wraps around it. Even when the forecast promises clear skies, the mountain can surprise you. We were once on the very summit when a hailstorm broke out in the middle of summer: hailstones the size of gravel, lightning and thunder, and nothing around us but sky and rock. Whoever lives through that never forgets it. That is Maglić.</p>

      <h2>The view from the summit</h2>

      <p>On a clear day Maglić shows you almost the whole region: the Perućica rainforest directly below, Durmitor in the distance, Zelengora, Jahorina, Volujak, Bioč, Piva Lake, Mratinje, Plužine and Foča. It is a view you cannot describe. You have to see it.</p>

      <h2>Trails to the summit</h2>

      <p><strong>From Prijevor (the usual route).</strong> Prijevor sits at around 1,660 metres, an hour's drive from Foča by off-road vehicle. From there the climb to the summit takes around 2.5 hours. This is not a walk. Maglić has steep sections and rocky ground, and the final stretch to the summit needs care.</p>

      <p><strong>Via Trnovačko Lake.</strong> From Prijevor it is 1.5 to 2 hours to <a href="/en/blog/trnovacko-lake-guide" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačko Lake</a>, then around 2.5 hours from the lake to the summit. This is the finest option if you camp at the lake and go for the summit on the second day.</p>

      <p><strong>From Montenegro, via Mratinje.</strong> A long route from the Montenegrin side, for experienced hikers with more than one day.</p>

      <h2>How hard is the Maglić hike?</h2>

      <p>It depends on how you plan it. If you camp at Trnovačko Lake and climb Maglić on the second day, it is moderately demanding, because you start rested and already at altitude. If you do everything in one day, it is a loop of 8 to 9 hours of walking: around 2.5 hours from Prijevor to the summit, 2.5 hours down to Trnovačko Lake and 2 hours from the lake back to Prijevor. Then the hike is demanding.</p>

      <p>You do not need technical climbing experience, but you do need good fitness. If you are not physically active on a regular basis, we honestly recommend Trnovačko Lake or Zelengora first. We would rather be honest than see you struggle on the trail.</p>

      <h2>Water on the route</h2>

      <p>There is a spring at Carev Do on the way to Maglić, but it can dry up, especially in summer. The golden rule: always carry your own water, at least 2 to 3 litres. You do not take chances on the mountain.</p>

      <h2>You sleep in Montenegro and climb in Bosnia</h2>

      <p>When you camp at Trnovačko Lake, you sleep in Montenegro, because the lake is on the Montenegrin side of the border. In the morning you climb the highest peak in Bosnia and Herzegovina and return to Montenegro to sleep. The next morning you walk back into Bosnia. All through the mountains, with no border crossing.</p>

      <h2>The café of Miloš and Ilija</h2>

      <p>This may be the best detail of the whole trip. On the shore of Trnovačko Lake, at around 1,520 metres, there is a small mountain café run by Miloš and Ilija. Rakija, beer, coffee, tea: everything you need after the climb. The beer chills in a 100-litre barrel of ice-cold spring water. Whoever sits there after Maglić and picks up that beer never forgets the taste.</p>

      <h2>When to hike Maglić</h2>

      <p>Maglić is beautiful from June to October, each month in its own way. In June the last snow is melting and everything is lush and green. July and August are the warmest but also the most changeable, and that is when hail or a storm can catch you. September may be the finest: more stable weather, fewer people and golden slopes. Winter ascents are for experienced mountaineers with full winter gear only.</p>

      <h2>Safety</h2>

      <p>Most of the mountain has no mobile signal, fog can come down in minutes and the trail is not clearly marked everywhere. People have lost their lives on Maglić. Go with someone who knows the mountain, tell someone your route and return time, and turn back if the weather turns. The summit will still be there next time.</p>

      <h2>Who comes to Maglić?</h2>

      <p>Everyone. Young and older people, experienced hikers and people putting on a backpack for the first time. Nobody knows anyone at the start of the tour, and by the end everyone is friends. There are groups who climbed Maglić together two or three years ago and still message each other and send holiday wishes.</p>

      <h2>What to bring</h2>

      <ul>
        <li>Hiking boots, no exceptions</li>
        <li>A backpack of at least 40 litres</li>
        <li>A warm jacket, because the summit can be cold even in summer</li>
        <li>A rain jacket or windbreaker, because Maglić is Maglić</li>
        <li>At least 2 to 3 litres of water and energy food</li>
        <li>Sun cream, a hat and trekking poles for the descent</li>
      </ul>

      <h2>Guided Maglić tours</h2>

      <p><a href="/en/tours/maglic-guided-hike" class="text-emerald-400 hover:text-emerald-300 underline">Maglić and Trnovačko Lake</a> is a day tour from Foča: summit and lake in one day. <a href="/en/tours/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Camping at Trnovačko Lake with the Maglić ascent</a> takes three days and is easier, because you climb rested. For more, there is <a href="/en/tours/tura-za-malo-jace-ljude-maglic-trnovacko-rafting" class="text-emerald-400 hover:text-emerald-300 underline">the tour for the stronger ones</a> with Tara rafting. Dates for 2027 are in the <a href="/en/calendar-2027" class="text-emerald-400 hover:text-emerald-300 underline">season calendar</a>.</p>
    `,
    faqs: [
      {
        q: "What is the highest mountain in Bosnia and Herzegovina?",
        a: "Maglić, at 2,386 metres. It stands in Sutjeska National Park on the border between Bosnia and Herzegovina and Montenegro.",
      },
      {
        q: "How tall is Maglić?",
        a: "2,386 metres above sea level.",
      },
      {
        q: "How long does the Maglić hike take?",
        a: "From Prijevor around 2.5 hours to the summit. The one-day loop (Prijevor – Maglić – Trnovačko Lake – Prijevor) is 8 to 9 hours of walking.",
      },
      {
        q: "Is the Maglić hike difficult?",
        a: "It is not technical, but it needs good fitness. With a night at Trnovačko Lake it is moderate, in a single day it is demanding.",
      },
      {
        q: "Do I need a guide for Maglić?",
        a: "We recommend one. There is no mobile signal, fog comes down fast and the trail is not marked everywhere.",
      },
      {
        q: "When is the best time to hike Maglić?",
        a: "June to October. September has the most stable weather and the fewest people.",
      },
    ],
    author: "Petar & Nevena",
    date: "2026-12-15",
    image: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    imageAlt: "Hiking Maglić, the highest peak in Bosnia and Herzegovina",
    coverImage: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    coverAlt: "Hiking Maglić, the highest peak in Bosnia and Herzegovina",
    ogImage: "/images/og/og-maglic.jpg",
    tags: ["Maglić", "highest mountain in Bosnia", "Sutjeska NP", "hiking"],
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
    title: "Perućica: Europe's Primeval Rainforest in Bosnia – How to Visit",
    slug: "perucica-rainforest-guide",
    excerpt:
      "Perućica is one of the last primeval forests in Europe, in the heart of Sutjeska National Park, with the 75-metre Skakavac waterfall. What you will see, how to get in, how long the visit takes and why you go with a guide.",
    metadataTitle: "Perućica: Europe's Primeval Rainforest in Bosnia – How to Visit",
    metadataDescription:
      "One of the last primeval forests in Europe, with the Skakavac waterfall. What you will see, how to get in and why you go with a guide.",
    content: `
      <p>Perućica is not a forest. Perućica is another world. One of the last primeval forests in Europe, protected and untouched, in Sutjeska National Park, where trees grow and fall by their own laws, without people.</p>

      <h2>Is there a rainforest in Europe?</h2>

      <p>Not a tropical one. But Europe does have a handful of primeval forests that were never logged, and Perućica in Bosnia is one of the best preserved, alongside Białowieża on the Polish–Belarusian border. In our language it is called a <em>prašuma</em>, which is why you will often see it translated as "rainforest". It is a temperate forest of beech, fir and spruce, wet, dense and mossy, and it feels like nothing else on the continent.</p>

      <h2>What is Perućica?</h2>

      <p>Perućica is a strict nature reserve of about 1,400 hectares inside Sutjeska National Park, below Maglić and Volujak and above Tjentište. It has never been logged. Some trees are more than 300 years old and up to 60 metres tall. Beside them lie trees that fell nobody knows when, covered in moss and slowly returning to the earth. A natural cycle with no human hand in it.</p>

      <h2>What you will see</h2>

      <p>Giant beeches, firs and spruces still standing tall. Moss on everything. And the silence of the forest, which draws you in slowly until a sound begins. It grows louder. And suddenly, Skakavac.</p>

      <h2>Skakavac waterfall: 75 metres of free fall</h2>

      <p>Skakavac drops 75 metres and you feel every one of them: the noise, the spray, the power of the water. There is also a trail that brings you right above the waterfall. Looking down that free fall from the top is something very few waterfalls in the Balkans can offer. Read more in our <a href="/en/blog/skakavac-waterfall-guide" class="text-emerald-400 hover:text-emerald-300 underline">Skakavac waterfall guide</a>.</p>

      <h2>How to visit Perućica</h2>

      <p>Perućica is a strict reserve, and entry into the forest interior is allowed only with a licensed guide. This is not a formality. The trails are not marked everywhere, the descent towards the waterfall is steep and slippery, and there is no mobile signal. The story goes that two Slovenian hikers went in alone and were never found.</p>

      <p>From Foča we drive by off-road vehicle through Sutjeska National Park to Dragoš Sedlo, where we leave the vehicle. From there it is around two hours on foot through the heart of Perućica to the waterfall, and the same back. The whole tour from Foča takes 6 to 7 hours.</p>

      <p>The entry fee for Perućica is €35 per person, paid at the entrance. It also covers entry to Sutjeska National Park.</p>

      <h2>The guardians of the rainforest</h2>

      <p>At one spring deep in the forest, three vipers have lived for more than 10 years. They are always there. We call them the guardians of Perućica. They are magnificent, but approach carefully when you fill your bottle. They are not aggressive if you leave them alone. They belong to this forest as much as any tree.</p>

      <h2>Rules in the reserve</h2>

      <p>You stay on the trail and you go with a guide. You do not pick anything and you take nothing out of the forest. No fires, no litter, no noise. Bears, wolves and chamois live here. We are the guests.</p>

      <h2>When to go</h2>

      <p>May to October. Summer is ideal: the vegetation is lush and the waterfall is at full power. After rain Skakavac is especially impressive, but the trail is more slippery.</p>

      <h2>What to bring</h2>

      <p>Hiking boots with good grip, because the trails are wet and steep. A rain jacket, because the forest is humid. A backpack with water and food for the day. And a camera, because Perućica is hard to describe and easier to show.</p>

      <h2>Guided tours to Perućica</h2>

      <p><a href="/en/tours/perucica-rainforest-tour" class="text-emerald-400 hover:text-emerald-300 underline">Perućica Rainforest and Skakavac Waterfall</a> is a day tour from Foča with a licensed guide. If you want some adrenaline too, <a href="/en/tours/hrcavka-perucica-kanjoning-prasuma-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Hrčavka canyoning with Perućica</a> takes three days. <a href="/en/blog/trnovacko-lake-guide" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačko Lake</a> and <a href="/en/blog/maglic-hike-guide" class="text-emerald-400 hover:text-emerald-300 underline">Maglić</a> are in the same park, so many visitors combine them in one trip.</p>
    `,
    faqs: [
      {
        q: "Is there a rainforest in Europe?",
        a: "Not a tropical one, but Europe has a few primeval forests that were never logged. Perućica in Bosnia and Herzegovina is one of the best preserved, alongside Białowieża on the Polish–Belarusian border.",
      },
      {
        q: "Can I visit Perućica without a guide?",
        a: "No. Perućica is a strict nature reserve and the forest interior can only be entered with a licensed guide.",
      },
      {
        q: "How long does a visit to Perućica take?",
        a: "Around 2 hours on foot from Dragoš Sedlo to Skakavac waterfall, and the same back. The whole tour from Foča takes 6 to 7 hours.",
      },
      {
        q: "How much is the entry fee for Perućica?",
        a: "€35 per person, paid at the entrance. It also covers entry to Sutjeska National Park.",
      },
      {
        q: "How tall is Skakavac waterfall?",
        a: "75 metres of free fall.",
      },
      {
        q: "When is the best time to visit Perućica?",
        a: "May to October. The forest is lushest in summer and the waterfall is strongest after rain.",
      },
    ],
    author: "Petar & Nevena",
    date: "2026-12-15",
    image: "/images/tours/blog/skakavac.webp",
    imageAlt: "Skakavac waterfall in the Perućica rainforest, Sutjeska National Park",
    coverImage: "/images/tours/blog/skakavac.webp",
    coverAlt: "Skakavac waterfall in the Perućica rainforest, Sutjeska National Park",
    ogImage: "/images/og/og-perucica.jpg",
    tags: ["Perućica Rainforest", "Skakavac Waterfall", "Sutjeska NP", "nature"],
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

      <p>Skakavac Waterfall is located within the <a href="/en/blog/perucica-rainforest-guide" class="text-emerald-400 hover:text-emerald-300 underline">Perućica primeval forest</a> — one of the last primeval forests in Europe — inside Sutjeska National Park. Access is only possible with a licensed guide, as the forest is strictly protected. From Dragoš Sedlo it is around two hours on foot through the heart of Perućica to the waterfall, and the same back. The entry fee is €35 per person, paid at the entrance.</p>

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

      <p>Access to Perućica and Skakavac is only possible with a guide. Our <a href="/en/tours/perucica-rainforest-tour" class="text-emerald-400 hover:text-emerald-300 underline">Perućica Rainforest and Skakavac Waterfall day tour</a> includes transfer, a licensed guide, a lunch pack and educational content about the forest. The Perućica entry fee (€35) is paid at the entrance. Check available dates and <a href="/en#contact" class="text-emerald-400 hover:text-emerald-300 underline">contact us</a> to book.</p>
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

    <h3>Day trip — Perućica Rainforest and Skakavac Waterfall (€70)</h3>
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
    title: "Zelengora Mountain: Lakes, Trails & Viewpoints – Hiking Guide",
    metadataTitle: "Zelengora Mountain: Lakes, Trails & Viewpoints – Hiking Guide",
    metadataDescription:
      "Zelengora in Bosnia: nine glacial lakes, the Bregoč summit, Borić viewpoint, jeep safari, shepherd huts and how to get there. Tips and guided day tours from Foča.",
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

<h2>The three areas of Zelengora</h2>
<p>Zelengora is not one route. It has three distinct areas, each with its own story. The lakes are Orlovačko, Štirinsko, Kotlaničko, Bijelo, Crno, Kladopoljsko, Borlovačko, Donje Bare and Gornje Bare, and each has its own colour and setting.</p>

<p><strong>First area: Borić, Donje and Gornje Bare, Uglješin Vrh.</strong> From the Borić viewpoint you look down into the Sutjeska canyon with Maglić right in front of you. The Perućica rainforest lies deep in the canyon below. Donje and Gornje Bare are right there, with Uglješin Vrh close by.</p>

<p><strong>Second area: Bregoč and the best-known lakes.</strong> Bregoč, the highest peak of Zelengora, and the lakes Orlovačko, Kotlaničko, Štirinsko and Borlovačko. This is the part most people know from photos.</p>

<p><strong>Third area: Pašina Poljana, Crno and Bijelo Lake.</strong> The quieter, more remote side, for those who want silence away from the main routes. You can ride horses here and visit Crno and Bijelo Lake.</p>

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

<h2>Jeep safari: a canister speaker and chill music</h2>
<p>You can also see Zelengora from an open jeep with comfortable seats and a speaker built into an iron canister. When the chill music starts rolling through the mountains and Kotlaničko Lake opens up in front of you, with Herzegovina beyond, it is a feeling you do not forget. A good option for families and anyone who wants to see the mountain without long hikes.</p>

<h2>Wildlife</h2>
<p>You are not alone on Zelengora. Chamois are common and we see them regularly. We have watched roe deer running across the clearings. This is home to wildlife that does not know what a tourist is.</p>

<h2>Camping by the lakes</h2>
<p>You can camp by the lakes on Zelengora. A tent by the water, stars above and mountain silence: that is Zelengora at its best. On our three-day tour we provide the camp, the gear and the food.</p>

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

<p><strong>Zelengora — Lakes and Viewpoints</strong> (€70) — an easy day walk through Zelengora. Donje Bare, Gornje Bare, Borić viewpoint. <a href="/en/tours/zelengora-lakes-day-tour" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>

<p><strong>Zelengora — Bregoč Summit</strong> (€70) — for those who want the highest peak. An hour and forty minutes to the summit, panorama in every direction. <a href="/en/tours/zelengora-uspon-bregoč" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>

<p><strong>Camping on Zelengora + Jeep Safari</strong> (€160) — three days by the lake, Bregoč ascent and a safari through the mountain. <a href="/en/tours/kampovanje-zelengora-bregoč-jeep-safari" class="text-emerald-400 hover:text-emerald-300 underline">View tour →</a></p>
`,
    author: "Petar & Nevena",
    date: "2026-12-15",
    image: "/images/tours/gallery/vidikovac-zelengora.webp",
    coverImage: "/images/tours/gallery/vidikovac-zelengora.webp",
    imageAlt: "Zelengora viewpoint Sutjeska National Park Bosnia",
    coverAlt: "Zelengora viewpoint Sutjeska National Park Bosnia",
    ogImage: "/images/og/og-zelengora.jpg",
    images: [
      { src: "/images/tours/gallery/izlet-na-zelengoru.webp", alt: "Hikers at a Zelengora viewpoint overlooking the peaks" },
      { src: "/images/tours/gallery/gornje-bare.webp", alt: "The green valley and tarns of Gornje Bare on Zelengora" },
      { src: "/images/tours/gallery/pogled-boric-zelengora.webp", alt: "View of Maglić from Zelengora through mountain pines" },
      { src: "/images/tours/gallery/setnja-gornje-bare.webp", alt: "Walking along Gornje Bare lake on Zelengora" },
      { src: "/images/tours/gallery/pogled-na-volujak.webp", alt: "The Volujak massif seen from Zelengora" },
      { src: "/images/tours/gallery/ugljesin-vrh-zelengora.webp", alt: "Ridge panorama from Uglješin Vrh on Zelengora" },
      { src: "/images/tours/gallery/setnja-zelengorom.webp", alt: "Hiking up the green slopes of Zelengora" },
      { src: "/images/tours/gallery/zelen-gora.webp", alt: "Camping in the flowering meadows of Zelengora" },
      { src: "/images/tours/gallery/put-ugljesin-vrh-vidikovac.webp", alt: "A hiker on the trail to Uglješin Vrh on Zelengora" },
      { src: "/images/tours/gallery/zelengora-izlet.webp", alt: "View from a Zelengora summit over the surrounding ridges" },
    ],
    faqs: [
      {
        q: "How many lakes does Zelengora have?",
        a: "Nine glacial lakes: Orlovačko, Štirinsko, Kotlaničko, Bijelo, Crno, Kladopoljsko, Borlovačko, Donje Bare and Gornje Bare.",
      },
      {
        q: "How long is the hike to Bregoč?",
        a: "Around an hour and forty minutes of easy walking to the summit. It is not technically demanding.",
      },
      {
        q: "Can you drive to Zelengora?",
        a: "The lakes are reached by rough gravel roads. We recommend an off-road vehicle, and our tours include off-road transport from Foča.",
      },
      {
        q: "What is the easiest tour on Zelengora?",
        a: "The jeep safari or the lakes and viewpoints tour. Neither needs special fitness and both suit families.",
      },
      {
        q: "When is the best time to visit Zelengora?",
        a: "June to October. Wild blueberries grow along the trails in August, and September has the best colours and the fewest people.",
      },
    ],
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

<p><a href="/en/blog/perucica-rainforest-guide" class="text-emerald-400 hover:text-emerald-300 underline">Perućica</a> does not hit you immediately. You enter slowly, through forest that grows denser, trees taller, light scarcer. And then you start to hear a sound. Quiet at first, then louder.</p>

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

<p>If you're staying longer in the area, Vranovina combines well with <a href="/en/tours/rafting-tarom-na-nas-nacin" class="text-emerald-400 hover:text-emerald-300 underline">rafting on the Tara</a>, <a href="/en/blog/maglic-hike-guide" class="text-emerald-400 hover:text-emerald-300 underline">a hike to Maglić</a> or a day in <a href="/en/sutjeska-national-park" class="text-emerald-400 hover:text-emerald-300 underline">Sutjeska National Park</a>.</p>
`,
  },
];

export function getBlogPostENBySlug(slug: string): BlogPostEN | undefined {
  const s = decodeURIComponent(slug).trim().toLowerCase();
  return blogPostsEN.find((post) => post.slug.trim().toLowerCase() === s);
}
