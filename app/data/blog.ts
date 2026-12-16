export interface BlogPost {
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

export const blogPosts: BlogPost[] = [
  {
    id: "14",
    title: "Planinarenje u BiH: najbolje jednodnevne ture u NP Sutjeska",
    slug: "planinarenje-bih-najbolji-usponi-sutjeska",
    excerpt:
      "Ako u Bosni i Hercegovini planinariš samo na jednom mjestu, neka to bude NP Sutjeska. Najviši vrh BiH, prašuma, glacijalna jezera i planinske livade, sve na sat vožnje od Foče. Evo četiri ture na koje bismo poslali prijatelja i kako da izabereš pravu.",
    metadataTitle: "Planinarenje u BiH: najbolje jednodnevne ture u NP Sutjeska",
    metadataDescription:
      "Najbolje jednodnevne planinarske ture u BiH: Maglić, Trnovačko jezero, prašuma Perućica i Zelengora. Težina, trajanje, sezona i kako doći iz Sarajeva.",
    content: `
      <p>Bosna i Hercegovina je jedna od najmirnijih planinskih zemalja u Evropi. Možeš hodati cijeli dan i sresti samo čobanina, par konja i nikog više. Ako imaš vremena za samo jedno planinarsko područje, neka to bude Nacionalni park Sutjeska, na jugoistoku zemlje, na granici sa Crnom Gorom. To je najstariji nacionalni park u BiH, a u njemu su najviši vrh, jedna od posljednjih prašuma u Evropi i planina puna glacijalnih jezera, sve na sat vožnje od Foče.</p>

      <p>Mi smo mala ekipa licenciranih vodiča iz Foče i ove staze hodamo svake sezone. Ovo su četiri ture na koje bismo poslali prijatelja.</p>

      <h2>Četiri najbolje jednodnevne ture u Sutjesci</h2>

      <h3>1. Trnovačko jezero: laki klasik</h3>

      <p>Glacijalno jezero u obliku srca na 1.517 metara, ispod Maglića, tačno na granici sa Crnom Gorom. Sa Prijevora je oko 5 km i sat i po do dva sata hoda, stazom koju može preći svako u normalnoj kondiciji. Prolaziš pored katuna gdje ljudi i danas ljetuju sa ovcama, a na jezeru je mala planinska kafana gdje se pivo hladi u buretu izvorske vode. U julu i avgustu može se kupati.</p>

      <p><strong>Težina:</strong> laka do srednja. <strong>Za koga:</strong> za one koji prvi put idu na planinu, porodice sa starijom djecom i sve koji žele lijep dan bez vrha. Pročitaj cijeli <a href="/vodici/trnovacko-jezero-vodic" class="text-emerald-400 hover:text-emerald-300 underline">vodič za Trnovačko jezero</a>.</p>

      <h3>2. Maglić: najviši vrh Bosne i Hercegovine</h3>

      <p>Sa 2.386 metara Maglić je krov zemlje. Klasična jednodnevna tura je kružna: sa Prijevora do vrha oko 2,5 sata, spust do Trnovačkog jezera još 2,5 sata i povratak na Prijevor 2 sata. To je 8 do 9 sati hoda, sa strmim i kamenitim dionicama pred vrhom. Sa vrha se vide Durmitor, Zelengora, Volujak, Bioč i jezero duboko ispod.</p>

      <p><strong>Težina:</strong> zahtjevna. <strong>Za koga:</strong> za spremne planinare koji žele vrh. Ako nisi siguran, kampuj na jezeru i penji se drugi dan. Pročitaj cijeli <a href="/vodici/uspon-na-maglic-savjeti" class="text-emerald-400 hover:text-emerald-300 underline">vodič za uspon na Maglić</a>.</p>

      <h3>3. Prašuma Perućica i vodopad Skakavac</h3>

      <p>Perućica je strogi prirodni rezervat u kojem se nikad nije sjeklo. Bukve, jele i smrče starije od 300 godina stoje visoke do 60 metara, a pala stabla leže obrasla mahovinom tamo gdje su pala. Od Dragoš sedla je oko dva sata hoda kroz srce prašume do Skakavca, vodopada od 75 metara, i dva sata nazad. Ulazi se samo uz licenciranog vodiča, a taksa je 35 € po osobi.</p>

      <p><strong>Težina:</strong> srednja, sa strmim i klizavim spustom prema vodopadu. <strong>Za koga:</strong> za sve koji žele vidjeti nešto čega nema nigdje drugo u Evropi. Pročitaj cijeli <a href="/vodici/prasuma-perucica-sta-treba-znati" class="text-emerald-400 hover:text-emerald-300 underline">vodič za Perućicu</a>.</p>

      <h3>4. Zelengora: jezera i vidikovci</h3>

      <p>Zelengora je zelena planina parka, sa devet glacijalnih jezera, širokim livadama i vidikovcima nad kanjonom Sutjeske. Do jezera se stiže terenskim vozilom, a između njih se pješači, pa nema velikih uspona. Sa vidikovca Borić gledaš pravo u kanjon, a Maglić ti je pred čelom. U avgustu uz staze rastu divlje borovnice, a divokoze se viđaju često.</p>

      <p><strong>Težina:</strong> laka. <strong>Za koga:</strong> za porodice, starije planinare i fotografe. Ako želiš vrh, dodaj Bregoč, najviši vrh Zelengore. Pročitaj cijeli <a href="/vodici/zelengora-vodic-planina-bih" class="text-emerald-400 hover:text-emerald-300 underline">vodič za Zelengoru</a>.</p>

      <h2>Koju turu izabrati?</h2>

      <table>
        <thead>
          <tr><th>Tura</th><th>Hod</th><th>Težina</th><th>Glavni doživljaj</th></tr>
        </thead>
        <tbody>
          <tr><td>Trnovačko jezero</td><td>3–4 h u oba smjera</td><td>Laka do srednja</td><td>Jezero u obliku srca, kupanje</td></tr>
          <tr><td>Maglić, kružna</td><td>8–9 h</td><td>Zahtjevna</td><td>Najviši vrh BiH</td></tr>
          <tr><td>Perućica i Skakavac</td><td>Oko 4 h u oba smjera</td><td>Srednja</td><td>Prašuma, vodopad od 75 m</td></tr>
          <tr><td>Zelengora, jezera</td><td>Kratke šetnje</td><td>Laka</td><td>Glacijalna jezera, pogled na kanjon</td></tr>
        </tbody>
      </table>

      <h2>Kada ići na planinarenje u BiH</h2>

      <p>Planinarska sezona u Sutjesci traje od juna do oktobra. U junu se na Magliću topi zadnji snijeg i sve je zeleno. Jul i avgust su najtopliji i najbolji za kupanje u jezerima, ali popodnevno nevrijeme na visokim vrhovima zna doći brzo. Septembar nam je najdraži: stabilno vrijeme, manje ljudi i zlatne padine. Zimsko planinarenje je samo za iskusne, sa punom zimskom opremom.</p>

      <h2>Kako doći</h2>

      <p>Foča je polazna tačka za sve četiri ture. Od Sarajeva je udaljena sat i po do dva sata vožnje, a od crnogorske granice oko sat. Od Foče su Tjentište i ulaz u park na 25 minuta. Polazne tačke na Prijevoru, Dragoš sedlu i Zelengori su na planinskim makadamima, zato grupe vozimo terenskim vozilima.</p>

      <p>Ako si u Sarajevu i nemaš auto, u julu i avgustu imamo <a href="/ture/trnovacko-jezero-iz-sarajeva" class="text-emerald-400 hover:text-emerald-300 underline">nedjeljni izlet iz Sarajeva na Trnovačko jezero</a>, sa prevozom i vodičem.</p>

      <h2>Treba li ti vodič?</h2>

      <p>Za Perućicu da, jer se u rezervat ulazi samo uz licenciranog vodiča. Za ostale ture nije obavezan, ali ima dobrih razloga da ga povedeš. Na većem dijelu planine nema mreže, magla se spusti za par minuta, a staze nisu svuda označene. Na Magliću su ljudi stradali. Lokalni vodič zna i čobane, i izvore, i kafanu na jezeru, a to je pola doživljaja.</p>

      <p>Još nešto o planinarenju bilo gdje u BiH: u nekim dijelovima zemlje i dalje ima neočišćenih mina iz devedesetih. Drži se označenih staza, ne skraćuj put kroz napuštene njive i ruševine i pitaj lokalce prije nego skreneš sa staze. Staze iz ovog vodiča hodamo svake sezone.</p>

      <h2>Šta ponijeti</h2>

      <p>Planinarske cipele sa dobrim đonom, ne patike. Slojevitu odjeću, vjetrovku i u avgustu i nešto toplo za vrh. Najmanje litar i po vode za jezero i 2 do 3 litre za Maglić, plus hranu za cijeli dan. Kremu za sunce i kapu. Gotovinu za takse parka i kafanu, i ličnu kartu ili pasoš, jer je Trnovačko jezero na crnogorskoj strani granice.</p>

      <h2>Želiš više od jednog dana?</h2>

      <p>Najbolji način da doživiš Sutjesku je da ostaneš na planini. Na našem <a href="/ture/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">trodnevnom kampovanju na Trnovačkom jezeru</a> spavaš u Crnoj Gori, na Maglić se penješ odmoran i doručkuješ na katunu. Svi grupni polasci za 2027. su u <a href="/kalendar-2027" class="text-emerald-400 hover:text-emerald-300 underline">kalendaru sezone</a>.</p>
    `,
    faqs: [
      {
        q: "Da li je BiH dobra za planinarenje?",
        a: "Jeste. Ima visoke krečnjačke planine, glacijalna jezera i prašumu, a mnogo manje planinara nego Alpi. NP Sutjeska je najbolje mjesto za početak.",
      },
      {
        q: "Koji je najviši vrh Bosne i Hercegovine?",
        a: "Maglić, 2.386 metara, u NP Sutjeska na granici sa Crnom Gorom.",
      },
      {
        q: "Koja je najlakša tura u Sutjesci?",
        a: "Jezera Zelengore i staza do Trnovačkog jezera. Obje može preći svako u normalnoj kondiciji.",
      },
      {
        q: "Mogu li na planinarenje u jednom danu iz Sarajeva?",
        a: "Možeš. Foča je sat i po do dva od Sarajeva, a u julu i avgustu imamo nedjeljni izlet iz Sarajeva na Trnovačko jezero sa prevozom.",
      },
      {
        q: "Da li je bezbjedno planinariti u BiH?",
        a: "Na poznatim stazama sa lokalnim vodičem, jeste. U nekim dijelovima još ima mina iz devedesetih, zato se drži označenih staza i pitaj lokalce prije nego skreneš.",
      },
      {
        q: "Kada je najbolje vrijeme za planinarenje u BiH?",
        a: "Od juna do oktobra. Septembar obično ima najstabilnije vrijeme i najmanje ljudi.",
      },
    ],
    author: "Petar Kostić",
    date: "2026-12-16",
    image: "/images/sezona2026/planinarka-greben-maglic-pogled.webp",
    imageAlt: "Planinarka na grebenu Maglića, pogled na NP Sutjeska",
    coverImage: "/images/sezona2026/planinarka-greben-maglic-pogled.webp",
    coverAlt: "Planinarka na grebenu Maglića, pogled na NP Sutjeska",
    ogImage: "/images/og/og-sutjeska-np.jpg",
    tags: ["BiH", "planinarenje", "NP Sutjeska", "Maglić"],
  },
  {
    id: "13",
    slug: "vranovina-kanjon-tare",
    title: "Vranovina: selo na ivici kanjona Tare, najdubljeg kanjona Evrope",
    metadataTitle: "Vranovina: vidikovac nad kanjonom Tare | Udahni Avanturu",
    metadataDescription:
      "Vranovina je selo na ivici kanjona Tare, najdubljeg kanjona Evrope. Kako doći iz Foče, šta se vidi i kada ići.",
    excerpt:
      "Većina slika kanjona Tare na internetu snimljena je u Crnoj Gori. Ali na bosanskoj strani, iznad Foče, nalazi se malo selo Vranovina, gdje se livade završavaju na samoj ivici kanjona.",
    author: "Udahni Avanturu",
    date: "2026-12-04",
    image: "/images/blog/vranovina/vranovina-kanjon-tare-planinar-na-ivici.webp",
    coverImage: "/images/blog/vranovina/vranovina-kanjon-tare-planinar-na-ivici.webp",
    imageAlt: "Planinar na ivici kanjona Tare iznad Vranovine, BiH, u pozadini Maglić",
    coverAlt: "Planinar na ivici kanjona Tare iznad Vranovine, BiH, u pozadini Maglić",
    ogImage: "/images/og/blog/vranovina-kanjon-tare-og.jpg",
    tags: ["vranovina", "kanjon reke tare", "kanjon Tare", "najdublji kanjon u Evropi", "Foča"],
    images: [
      { src: "/images/blog/vranovina/kanjon-tare-v-procjep-vranovina.webp", alt: "Duboki procjep u obliku slova V kanjona rijeke Tare, pogled sa Vranovine" },
      { src: "/images/blog/vranovina/vranovina-selo-drvene-kuce-snijeg.webp", alt: "Stare drvene kuće sela Vranovina u snijegu iznad kanjona Tare" },
      { src: "/images/blog/vranovina/pogled-vranovina-kanjon-tare-maglic-volujak.webp", alt: "Pogled sa Vranovine preko kanjona Tare na Maglić i Volujak" },
      { src: "/images/blog/vranovina/magla-preko-ivice-kanjona-tare.webp", alt: "Magla se preliva preko ivice kanjona Tare jednog zimskog jutra" },
      { src: "/images/blog/vranovina/borova-suma-magla-kanjon-tare.webp", alt: "Borova šuma pod snijegom u magli na padinama kanjona Tare" },
      { src: "/images/blog/vranovina/setnja-livadama-do-ivice-kanjona-tare.webp", alt: "Šetnja livadama do ivice kanjona Tare kod Vranovine" },
      { src: "/images/blog/vranovina/planinar-ivica-kanjona-tare-snijeg.webp", alt: "Planinar na zaleđenoj ivici kanjona Tare iznad Vranovine" },
    ],
    faqs: [
      { q: "Koliko je dubok kanjon Tare?", a: "Do oko 1.300 m, što ga čini najdubljim kanjonom u Evropi. Ispod Vranovine, na bosanskoj strani, dubok je skoro kilometar." },
      { q: "Može li se kanjon Tare vidjeti iz Bosne?", a: "Može. Zadnja 36 km kanjona su granica između Bosne i Hercegovine i Crne Gore. Iz Vranovine, iznad Foče, stojiš direktno na ivici." },
      { q: "Kako doći do Vranovine?", a: "Od Foče je 45 do 50 km: oko 20 km asfalta, pa makadam. Preporučuje se terensko vozilo. Od parkinga ima dvadesetak minuta hoda do ivice." },
      { q: "Koliko je Vranovina udaljena od Sarajeva?", a: "Oko tri i po sata vožnje." },
      { q: "Može li se do Vranovine sa vodičem?", a: "Može. Udahni Avanturu organizuje izlete do Vranovine za grupe od najmanje 4 osobe, po cijeni od 65 € po osobi." },
    ],
    content: `
<p>Većina slika kanjona Tare na internetu snimljena je u Crnoj Gori, sa mosta na Đurđevića Tari ili kod Žabljaka. Ali kanjon se tu ne završava. Njegov zadnji dio ide granicom Crne Gore i Bosne i Hercegovine, a na bosanskoj strani, iznad Foče, nalazi se malo selo Vranovina. Kuće stoje na livadama koje se završavaju na samoj ivici kanjona.</p>

<p>Otišli smo gore poslije prvog snijega u sezoni. Evo šta smo zatekli i šta treba da znaš ako želiš da ideš.</p>

<h2>Kanjon Tare: osnovne činjenice</h2>

<p>Kanjon rijeke Tare dug je oko 82 km i dubok do oko 1.300 m, što ga čini najdubljim kanjonom u Evropi. Veći dio je u Crnoj Gori, u Nacionalnom parku Durmitor, koji je pod zaštitom UNESCO-a. Zadnja 36 km kanjona su granica između Crne Gore i Bosne i Hercegovine. Kod Huma se Tara spaja sa Pivom i zajedno postaju Drina.</p>

<p>Bosanski dio Tare proglašen je zaštićenim područjem 2022. godine, kao park prirode kojim se upravlja iz Foče. Dio kanjona ispod Vranovine je u tom području.</p>

<h2>Vranovina: selo na ivici</h2>

<p>Vranovina je nekoliko starih drvenih kuća razbacanih po livadama iznad kanjona. U ovom kraju stalno živi desetak ljudi, uglavnom starijih. Ljeti se porodice vraćaju u sela i neko vrijeme borave u svojim starim kućama.</p>

<p>Nema vidikovca, ograde ni putokaza. Od mjesta gdje se ostavlja auto ima dvadesetak minuta hoda preko livada do ivice. Onda se zemlja jednostavno završi i ispod tebe se otvori kanjon.</p>

<h2>Šta se vidi sa ivice</h2>

<p>Ispod je kanjon Tare, na ovom mjestu dubok skoro kilometar. Preko puta gledaš pravo u Maglić, najvišu planinu u Bosni i Hercegovini, pored njega Volujak, a dalje vrhove Durmitora, među njima Bobotov kuk.</p>

<p>Tog jutra kad smo mi bili gore, u kanjonu je ležala magla i prelivala se preko ivice, a vrhovi iznad su bili pod čistim nebom. Rijeku sa većine ivice ne vidiš. Samo znaš da je dolje.</p>

<h2>Divlji svijet oko Vranovine</h2>

<p>Svježi snijeg je bio pun tragova životinja. Na putu gore vidjeli smo srndaće, a na stijenama ispod ivice divokozu. Studija urađena za zaštićeno područje navodi da u šumama kanjona žive medvjedi, vukovi i divokoze, a pronađeni su i tragovi risa.</p>

<p>Ovo je divlji kraj. Ako ideš sam, drži distancu od životinja i ne ostavljaj hranu za sobom.</p>

<h2>Kako doći do Vranovine</h2>

<p>Iz Sarajeva do Vranovine treba oko tri i po sata vožnje. Od Foče je 45 do 50 km. Prvih 20 km je asfalt, ostatak makadam. Preporučuje se terensko vozilo, naročito poslije kiše ili snijega. Od mjesta gdje parkiraš ima dvadesetak minuta hoda preko livada do ivice kanjona.</p>

<p>Javnog prevoza nema, a staza nije markirana. Ako ne poznaješ kraj, lakše je ići sa nekim ko ga zna.</p>

<h2>Kada ići</h2>

<p>Ljeti je makadam najlakši za vožnju i u selima ima više ljudi. Zimi su pogledi najjasniji, a hladnih jutara kanjon se često napuni maglom, ali za put treba terenac i iskustvo u vožnji po snijegu. U kom god godišnjem dobu išao, kreni rano: svjetlo nad kanjonom je najljepše ujutro.</p>

<h2>Izlet do Vranovine sa Udahni Avanturu</h2>

<p>Organizujemo izlete sa vodičem do Vranovine iz Foče. Izlet se organizuje za grupe od najmanje 4 osobe, po cijeni od 65 € po osobi.</p>

<p>Za rezervaciju nam piši na <a href="https://wa.me/38765797200" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:text-emerald-300 underline">WhatsApp</a> ili pošalji upit preko <a href="/#kontakt" class="text-emerald-400 hover:text-emerald-300 underline">kontakt forme</a>.</p>

<p>Ako ostaješ duže u ovom kraju, Vranovina se lako kombinuje sa <a href="/ture/rafting-tarom-na-nas-nacin" class="text-emerald-400 hover:text-emerald-300 underline">raftingom na Tari</a>, <a href="/vodici/uspon-na-maglic-savjeti" class="text-emerald-400 hover:text-emerald-300 underline">usponom na Maglić</a> ili danom u <a href="/sutjeska-nacionalni-park" class="text-emerald-400 hover:text-emerald-300 underline">Nacionalnom parku Sutjeska</a>.</p>
`,
  },
  {
    id: "tara-vol2",
    title: "Od Tare do Pive: avantura koja spaja prirodu, gradove i ljude",
    slug: "od-tare-do-pive-foca-pluzine",
    excerpt:
      "Rafting na Tari, osvijetljeni mostovi Foče, tirkizno Pivsko jezero i avanturistički sadržaji u Plužinama — dvije destinacije, dvije strane granice i jedno putovanje.",
    metadataTitle: "Od Tare do Pive: avantura kroz Foču i Plužine | Udahni Avanturu",
    metadataDescription:
      "Rafting na Tari, osvijetljeni mostovi Foče, tirkizno Pivsko jezero i avanturistički sadržaji u Plužinama — otkrijte Foču i Plužine kao jedno putovanje.",
    author: "Udahni Avanturu",
    date: "2026-11-24",
    image: "/images/tours/blog/tara-vol2-avantura-na-tari.webp",
    imageAlt: "Avantura na rijeci Tari kod Foče",
    coverImage: "/images/tours/blog/tara-vol2-avantura-na-tari.webp",
    coverAlt: "Avantura na rijeci Tari kod Foče",
    tags: ["Foča", "Plužine", "Tara", "Pivsko jezero", "T.A.R.A. v.2.0", "Sutjeska"],
    content: `
      <p>Od brzaka Tare i osvijetljenih mostova Foče do tirkiznog Pivskog jezera i novih avanturističkih sadržaja u Plužinama — dvije susjedne destinacije nude više nego dovoljno razloga da ih doživite kao jedno putovanje.</p>

      <p>Ima mjesta koja pamtimo po prirodi, druga po avanturi, a neka po ulicama, mostovima i pričama koje nose. Foča i Plužine imaju ponešto od svega.</p>

      <p>Smještene s dvije strane granice Bosne i Hercegovine i Crne Gore, povezuju ih rijeke, planinski pejzaži i bogata ponuda aktivnog odmora. To povezivanje dodatno je osnažila i Evropska unija, kroz projekat T.A.R.A. v.2.0 (Tourism, Adrenaline and Rafting Adventure), koji podržava razvoj prekogranične turističke ponude, bolju infrastrukturu i zajedničku promociju. Zahvaljujući tome, Foču i Plužine danas je sve lakše upoznati kao dva dijela iste priče.</p>

      <h2>Foča: od adrenalina na Tari do šetnje osvijetljenim gradom</h2>

      <figure><img src="/images/tours/blog/tara-vol2-rafting-na-tari.webp" alt="Rafting na rijeci Tari kod Foče" /><figcaption>Rafting na Tari — nezaobilazno iskustvo za posjetioce Foče</figcaption></figure>

      <p>Za ljubitelje avanture, Foča je odavno ime koje se vezuje za <a href="/ture" class="text-emerald-400 hover:text-emerald-300 underline">rafting na Tari</a>. Brzaci, moćan kanjon i netaknuta priroda čine ovu rijeku jednom od najpoznatijih rafting destinacija u regionu. Spust Tarom spaja adrenalin i mir prirode u isti dan — iskustvo zbog kojeg se mnogi i vraćaju.</p>

      <p>Avantura se nastavlja i na Drini, koja nastaje spajanjem Tare i Pive na Šćepan Polju i otvara prostor za još raftinga i kajaka. Da bi uživanje na vodi bilo i bezbjednije, kroz projekat T.A.R.A. v.2.0 nabavljena je oprema za spašavanje na Drini, a krajem oktobra 2025. održana je i vježba spašavanja s trideset učesnika.</p>

      <p>Ali Foča ne staje kad se avantura na rijeci završi.</p>

      <h2>Osvijetljeni grad kad padne mrak</h2>

      <figure><img src="/images/tours/blog/tara-vol2-osvijetljeni-most-foca.webp" alt="Osvijetljeni most preko Ćehotine u Foči" /><figcaption>Nova LED rasvjeta mostova na Ćehotini i Sat-kule</figcaption></figure>

      <p>Šetnja gradom danas nosi još jedan doživljaj. Dva mosta na Ćehotini i Sat-kula Mehmed-paše Kukavice, kulturno-istorijski spomenik iz 18. vijeka, dobili su novu LED rasvjetu. Svjetlo naglašava linije mostova i staru Sat-kulu, i gradskom jezgru uveče daje sasvim drugu atmosferu.</p>

      <p>Taj novi večernji izgled Foče rezultat je projekta T.A.R.A. v.2.0, koji finansira Evropska unija, a kroz koji su uređeni pojedini turistički i kulturno-istorijski lokaliteti grada. Tako Foča, uz svoje prirodne ljepote, daje posjetiocu još jedan razlog da nakon dana na Tari prošeta i samim gradom.</p>

      <h2>Novi sadržaji, drugačija Foča</h2>

      <figure><img src="/images/tours/blog/tara-vol2-elektricna-bicikla-foca.webp" alt="Električna bicikla i novi turistički sadržaji u Foči" /><figcaption>Četiri električna bicikla predata Turističkoj organizaciji Grada Foča</figcaption></figure>

      <p>Razvoj turizma nisu samo nove atrakcije, nego i bolji način da posjetilac otkrije ono što već postoji.</p>

      <p>U Foči je postavljen turistički LED bilbord koji promoviše atrakcije Foče i Plužina, pa sadržaji obje opštine dobijaju veću vidljivost. Nabavljena su i četiri električna bicikla, predata Turističkoj organizaciji Grada Foča — s njima se okolina grada može istražiti na posve drugačiji način, uključujući rute prema <a href="/vodici/zelengora-vodic-planina-bih" class="text-emerald-400 hover:text-emerald-300 underline">Zelengori</a>, u <a href="/sutjeska-nacionalni-park" class="text-emerald-400 hover:text-emerald-300 underline">Nacionalnom parku Sutjeska</a>, i prema Tari.</p>

      <p>Kroz projekat su postavljeni i nova turistička signalizacija i vidikovci, a na udaljenijim lokalitetima klupe sa solarnim panelima za punjenje telefona. Posjetioci se lakše snalaze, a i daleko od grada imaju gdje da stanu, odmore se i ostanu povezani.</p>

      <p>Sve to vodi istoj ideji — da Foča bude mjesto gdje se avantura, kultura i savremeni turistički sadržaji prirodno dopunjuju.</p>

      <h2>Preko granice: Plužine kao nastavak avanture</h2>

      <figure><img src="/images/tours/blog/tara-vol2-pivsko-jezero.webp" alt="Panorama Pivskog jezera u Crnoj Gori" /><figcaption>Tirkizno Pivsko jezero, jedan od najljepših prizora ovog dijela Crne Gore</figcaption></figure>

      <p>Nakon Foče, put se može nastaviti prema Plužinama, gdje čekaju drugačiji, ali jednako upečatljivi pejzaži. Pivsko jezero, poznato po tirkiznoj boji i planinama koje ga okružuju, jedan je od najljepših prizora ovog dijela Crne Gore. Park prirode Piva nudi prostor za aktivan odmor, istraživanje i uživanje u planini.</p>

      <p>Onima koji traže više adrenalina, poseban doživljaj je Via Ferrata Piva — uređena penjačka ruta koja, uz opremu i vođenje, vodi preko stjenovitog terena. Ponuda Plužina dodatno je obogaćena u septembru 2026, otvaranjem novog Avanturističkog parka.</p>

      <figure><img src="/images/tours/blog/tara-vol2-avanturisticki-park-pluzine.webp" alt="Novi Avanturistički park u Plužinama" /><figcaption>Novi Avanturistički park u Plužinama, otvoren u septembru 2026.</figcaption></figure>

      <h2>Dvije destinacije, jedno putovanje</h2>

      <figure><img src="/images/tours/blog/tara-vol2-fam-trip-foca-pluzine.webp" alt="Učesnici FAM tripa Foča–Plužine" /><figcaption>FAM trip koji je povezao turističke doživljaje s obje strane granice</figcaption></figure>

      <p>Ono što Foču i Plužine čini posebno zanimljivim jeste upravo mogućnost da se različita iskustva spoje u jedno putovanje. Rafting na Tari, večernja šetnja osvijetljenim centrom Foče, pejzaži Pive i avanturistički sadržaji u Plužinama — dovoljno razloga da se boravak u ovom kraju produži.</p>

      <p>Potencijal zajedničke ponude predstavljen je i na FAM tripu u septembru 2026, koji je povezao doživljaje s obje strane granice. Iza svega stoji projekat „Tourism, Adrenaline and Rafting Adventure – T.A.R.A. v.2.0", koji se realizuje uz podršku Evropske unije kroz IPA III Program prekogranične saradnje Bosna i Hercegovina – Crna Gora. Kroz bolju infrastrukturu, nove sadržaje i zajedničku promociju, projekat čini Foču i Plužine privlačnijima svima koji traže aktivan i sadržajan odmor.</p>

      <h2>Saradnja koja ostaje i nakon projekta</h2>

      <p>T.A.R.A. v.2.0 nije donio samo nove sadržaje, nego je i ojačao saradnju institucija s obje strane granice. Službe spašavanja iz Foče i Plužina održale su četiri koordinaciona sastanka i kroz zajedničke vježbe — na Drini u oktobru 2025. i na Pivskom jezeru u novembru 2026. — uvježbavale reagovanje u vanrednim situacijama.</p>

      <p>Jedan od najvažnijih trajnih rezultata je Integrisana strategija razvoja održive turističke destinacije Foča–Plužine 2026–2030, prvi zajednički planski dokument dvije zajednice. Uz Memorandum o razumijevanju o zajedničkom finansiranju turističkih projekata, ona postavlja temelj za nastavak saradnje i poslije projekta.</p>

      <p>Zajednička ponuda predstavljena je i na 46. i 47. Međunarodnom sajmu turizma u Beogradu, a promotivna kampanja u tradicionalnim i digitalnim medijima dosegla je više od 1,7 miliona ljudi — i dodatno povećala vidljivost Foče i Plužina kao povezane destinacije.</p>

      <h2>Avantura se ne završava na granici</h2>

      <p>Najbolja putovanja često su baš ona koja spajaju različite doživljaje. Foča nosi uzbuđenje Tare, bogato kulturno-istorijsko nasljeđe i znamenitosti koje su dobile novi sjaj. Plužine odgovaraju moćnim pejzažima Pive i sve bogatijom avanturističkom ponudom. Zajedno pokazuju da priroda, kultura i avantura mogu biti dio iste priče.</p>

      <p>Dvije destinacije, dvije strane granice — i mnogo razloga da ih otkrijete zajedno.</p>
    `,
  },
  {
    id: "1",
    title: "Trnovačko jezero: staza, kampovanje i uspon na Maglić – vodič (2027)",
    slug: "trnovacko-jezero-vodic",
    excerpt:
      "Jezero u obliku srca na 1.517 metara, ispod Maglića, tačno na granici BiH i Crne Gore. Kako se stiže sa Prijevora, koliko traje staza, gdje se kampuje i kako izgleda uspon na najviši vrh BiH sa obale jezera.",
    metadataTitle: "Trnovačko jezero: staza, kampovanje i uspon na Maglić – vodič (2027)",
    metadataDescription:
      "Kako doći do Trnovačkog jezera, koliko traje staza sa Prijevora, gdje kampovati i kako izgleda uspon na Maglić sa jezera. Savjeti licenciranog vodiča iz Foče.",
    content: `
      <p>Na Prijevoru, na oko 1.660 metara, sjedi Miloš. Cijeli život živi tu, u maloj kamenoj kući bez struje i interneta. Kada prođete pored njega ujutro, on već kuha kafu i nudi je svima. Negdje između te kafe i prvog pogleda prema jezeru kroz maglu počinje ono zbog čega se ide na Trnovačko.</p>

      <h2>Gdje se nalazi Trnovačko jezero</h2>

      <p>Trnovačko jezero leži na 1.517 metara nadmorske visine, ispod <a href="/vodici/uspon-na-maglic-savjeti" class="text-emerald-400 hover:text-emerald-300 underline">Maglića</a>, najvišeg vrha Bosne i Hercegovine. Samo jezero je na crnogorskoj strani granice, u Parku prirode Piva, ali svi do njega dolaze kroz Nacionalni park Sutjeska u BiH. Okružuju ga Maglić, Volujak i Bioč. Ledničkog je porijekla i ima oblik srca, koji se najbolje vidi sa vidikovca iznad jezera, 15 minuta penjanja od obale.</p>

      <p>Do jezera ne vodi put. Nema mobilne mreže ni struje. Ima planina, jezero i vi, a to je, ispostavi se, sasvim dovoljno.</p>

      <h2>Kako doći do Trnovačkog jezera</h2>

      <p><strong>Sa Prijevora (najčešća ruta).</strong> Od Foče do Prijevora ima oko 50 kilometara, sat vožnje, od toga dobar dio makadamom kroz NP Sutjeska. Zato idemo terenskim vozilima. Sa Prijevora do jezera je oko 5 kilometara pješačenja, sat i po do dva sata hoda. Staza nije tehnički zahtjevna i može je preći svako u normalnoj kondiciji, od tinejdžera do šezdesetogodišnjaka.</p>

      <p><strong>Iz Crne Gore, preko Mratinja.</strong> Duža ruta sa crnogorske strane, oko 5 sati hoda kroz planinske pašnjake. Lijepa je, ali za jednodnevni izlet preduga.</p>

      <p>Na Prijevoru su katuni, ljetni pastirski stanovi gdje se i danas živi kao prije 300 godina: ovce, konji, kamene kućice, dim iz dimnjaka. I Miloš sa kafom.</p>

      <p>Ulaz u NP Sutjeska košta 10 € po osobi, a dnevna posjeta Parku prirode Piva 1 € po osobi. Na našim turama ulaznice su uključene u cijenu, osim na <a href="/ture/trnovacko-jezero-iz-sarajeva" class="text-emerald-400 hover:text-emerald-300 underline">nedjeljnom izletu iz Sarajeva</a>, gdje se plaćaju na ulazu.</p>

      <h2>Jezero</h2>

      <p>Voda je kristalno bistra i hladna i usred ljeta. Kupati se može, i u julu i avgustu mnogi to i rade. Po mirnom danu u njoj se ogledaju Maglić, Volujak i Bioč.</p>

      <p>Na obali je mala planinska kafana kod Miloša i Ilije. Rakija, pivo, kafa, čaj, sve što vam treba poslije staze ili Maglića. Pivo se hladi u buretu od 100 litara, u ledenoj izvorskoj vodi. Ko sjedne tu i uzme to pivo, ne zaboravi taj ukus. Pije ga i ko nikad u životu nije pio pivo.</p>

      <h2>Spavaš u Crnoj Gori, penješ se u Bosni</h2>

      <p>Ovo malo ko zna prije nego dođe. Kada kampuješ na Trnovačkom jezeru, spavaš u Crnoj Gori. Ujutro se penješ na Maglić, najviši vrh Bosne i Hercegovine, i vraćaš se u Crnu Goru da spavaš. Sljedeće jutro pješice, kroz planinu, prelaziš nazad u Bosnu. Bez graničnog prelaza i bez pečata.</p>

      <h2>Uspon na Maglić sa jezera</h2>

      <p>Maglić (2.386 m) se diže direktno iznad jezera. Uspon od jezera do vrha traje oko 2,5 sata, a cijeli izlet sa povratkom do kampa četiri do pet sati, zavisno od tempa. Nije via ferrata, ali zadnji dio prema vrhu je strm i kamenit i traži pažnju. Sa vrha se po lijepom vremenu vide jezero ispod vas, Volujak i Bioč, Durmitor, Zelengora, Pivsko jezero i Foča.</p>

      <p>Ko ne želi na vrh, ostaje uz jezero, šeta obalom i kupa se ako je toplo. Više o samom usponu pročitaj u vodiču <a href="/vodici/uspon-na-maglic-savjeti" class="text-emerald-400 hover:text-emerald-300 underline">uspon na Maglić</a>.</p>

      <h2>Kampovanje na obali jezera</h2>

      <p>Livade oko jezera su idealne za šator. Vatra, zvijezde i tišina u kojoj čuješ samo vodu i vjetar. Telefon postaje fotoaparat i ništa više. Jutro počinje kafom dok magla još stoji nad vodom.</p>

      <p>Ako kampuješ sam, ponesi šator, vreću za spavanje za niske temperature, podlogu i toplu odjeću. Noći na 1.500 metara znaju biti hladne i u avgustu, a u junu i septembru temperatura pada blizu nule. Na našoj turi sa kampovanjem svu opremu obezbjeđujemo mi: šatore, vreće, podloge i kuhinju. Vi nosite samo lični prtljag.</p>

      <p>Drugo jutro, prije ili poslije Maglića, svraćamo na doručak na katun na Prijevoru. Uštipci, domaći kajmak, toplo ovčije mlijeko i pršut koji miriše na dim. Sve napravljeno tu, na planini.</p>

      <h2>Kada ići na Trnovačko jezero</h2>

      <p>Sezona je od juna do septembra. Jun i septembar su tiši, sa manje ljudi i svježijim zrakom, ali noći su hladne. Jul i avgust su najtopliji, jezero tada ima najljepšu boju i najbolje je za kupanje. Gužve su relativne, jer do jezera nema ceste.</p>

      <p>Planina radi šta hoće. Jutro može biti vedro, podne maglovito, a popodne opet lijepo. Zato oprema mora pokriti sve scenarije.</p>

      <h2>Šta ponijeti</h2>

      <p>Planinarske cipele su obavezne, ne patike i ne sandale. Uz to slojevita odjeća, vjetrovka i u avgustu, ruksak od 25 do 35 litara, najmanje litar i po vode, kapa i rukavice za noć u kampu, krema za sunce i telefon sa punom baterijom. Na stazi ima izvora, ali ponesi svoju vodu.</p>

      <h2>Mapa</h2>

      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.475!2d18.7358!3d43.2828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDE2JzU4LjEiTiAxOMKwNDQnMDguOSJF!5e0!3m2!1ssr!2sba!4v1709308800" width="100%" height="400" style="border:0;max-width:100%;border-radius:12px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Lokacija Trnovačkog jezera"></iframe>

      <h2>Organizovana tura na Trnovačko jezero</h2>

      <p>Imamo tri ture na Trnovačko jezero. <a href="/ture/trnovacko-jezero" class="text-emerald-400 hover:text-emerald-300 underline">Jednodnevni izlet</a> je opušteniji, samo jezero bez vrha. <a href="/ture/maglic-trnovacko-jezero" class="text-emerald-400 hover:text-emerald-300 underline">Maglić i Trnovačko jezero</a> spaja vrh i jezero u jednom, zahtjevnijem danu. <a href="/ture/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Kampovanje sa usponom na Maglić</a> traje tri dana i uključuje kamp na jezeru i doručak na katunu. Termini za 2027. su u <a href="/kalendar-2027" class="text-emerald-400 hover:text-emerald-300 underline">kalendaru sezone</a>.</p>

      <p>U istom kraju je i <a href="/vodici/prasuma-perucica-sta-treba-znati" class="text-emerald-400 hover:text-emerald-300 underline">prašuma Perućica</a>, pa mnogi spoje obje destinacije u istom dolasku.</p>
    `,
    faqs: [
      {
        q: "Da li je Trnovačko jezero u Bosni ili u Crnoj Gori?",
        a: "Jezero je na crnogorskoj strani granice, u Parku prirode Piva. Do njega se najčešće dolazi iz BiH, sa Prijevora u NP Sutjeska, i to bez graničnog prelaza.",
      },
      {
        q: "Koliko traje staza do Trnovačkog jezera?",
        a: "Sa Prijevora oko 5 kilometara, sat i po do dva sata hoda. Staza nije tehnički zahtjevna. Iz Crne Gore, preko Mratinja, treba oko 5 sati.",
      },
      {
        q: "Može li se do jezera automobilom?",
        a: "Ne. Automobilom, najbolje terenskim, stižete do Prijevora, a dalje samo pješice.",
      },
      {
        q: "Može li se kupati u jezeru?",
        a: "Može. Voda je hladna i ljeti, ali u julu i avgustu mnogi se kupaju.",
      },
      {
        q: "Koliko košta ulaz?",
        a: "NP Sutjeska 10 € po osobi, Park prirode Piva 1 € po osobi za dnevnu posjetu. Na našim turama ulaznice su uključene, osim na nedjeljnom izletu iz Sarajeva, gdje se plaćaju na ulazu.",
      },
      {
        q: "Koliko traje uspon na Maglić sa jezera?",
        a: "Oko 2,5 sata do vrha, a sa povratkom do kampa četiri do pet sati.",
      },
    ],
    author: "Petar Kostić",
    date: "2026-12-15",
    image: "/images/tours/blog/trnovacko-jezero-maglic-sutjeska.webp",
    imageAlt: "Trnovačko jezero ispod Maglića, na granici BiH i Crne Gore",
    coverImage: "/images/tours/blog/trnovacko-jezero-maglic-sutjeska.webp",
    coverAlt: "Trnovačko jezero ispod Maglića, na granici BiH i Crne Gore",
    ogImage: "/images/og/og-trnovacko.jpg",
    tags: ["Trnovačko jezero", "Maglić", "NP Sutjeska", "kampovanje"],
  },
  {
    id: "2",
    title: "Maglić (2.386 m) – najviši vrh BiH: uspon, staza i savjeti vodiča",
    slug: "uspon-na-maglic-savjeti",
    excerpt:
      "Maglić je sa 2.386 metara najviši vrh Bosne i Hercegovine. Koja staza vodi na vrh, koliko traje uspon, koliko je težak, gdje ima vode i kada ići, iz iskustva vodiča koji ga penje svake sezone.",
    metadataTitle: "Maglić (2.386 m) – najviši vrh BiH: uspon, staza i savjeti vodiča",
    metadataDescription:
      "Uspon na Maglić, najviši vrh BiH: staza sa Prijevora, trajanje, težina, voda na ruti, oprema i najbolje vrijeme. Savjeti licenciranog vodiča iz Foče.",
    content: `
      <p>Maglić je sa 2.386 metara najviši vrh Bosne i Hercegovine. Nalazi se u Nacionalnom parku Sutjeska, tačno na granici BiH i Crne Gore, iznad Trnovačkog jezera i prašume Perućice. Penjemo ga svake sezone i ovdje je sve što treba da znaš prije polaska.</p>

      <h2>Najviši vrh Bosne i Hercegovine</h2>

      <p>Kad neko pita koji je najviši vrh BiH, odgovor je Maglić, 2.386 metara. Vrh je na samoj granici, pa se sa njega jednim pogledom vide i Bosna i Crna Gora. Volujak i Bioč su odmah do njega, a ispod je kanjon Sutjeske.</p>

      <h2>Zašto se zove Maglić</h2>

      <p>Ime nije slučajno. Lokalno stanovništvo nazvalo ga je po magli koja ga često obavija. Čak i kad prognoza najavi lijepo vrijeme, planina zna da iznenadi. Jednom smo bili na samom vrhu kad je usred ljeta počeo grad, led veličine šljunka, munje i grmljavina, a okolo samo nebo i stijene. Ko to doživi, ne zaboravi nikad. To je Maglić.</p>

      <h2>Pogled sa vrha</h2>

      <p>Po lijepom vremenu sa Maglića se vidi skoro cijela regija: prašuma Perućica direktno ispod, Durmitor u daljini, Zelengora, Jahorina, Volujak, Bioč, Pivsko jezero, Mratinje, Plužine i Foča. Taj pogled se ne može opisati, treba ga doživjeti.</p>

      <h2>Staze do vrha</h2>

      <p><strong>Sa Prijevora (najčešća).</strong> Prijevor je na oko 1.660 metara, sat vožnje od Foče terenskim vozilom. Odatle uspon do vrha traje oko 2,5 sata. Ovo nije šetnja. Maglić ima strme dionice i kamenit teren, a zadnji dio prema vrhu traži pažnju.</p>

      <p><strong>Preko Trnovačkog jezera.</strong> Sa Prijevora sat i po do dva do <a href="/vodici/trnovacko-jezero-vodic" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačkog jezera</a>, pa oko 2,5 sata od jezera do vrha. Ovo je najljepša varijanta ako kampuješ na jezeru i vrh napadaš drugi dan.</p>

      <p><strong>Iz Crne Gore, preko Mratinja.</strong> Duga ruta sa crnogorske strane, za iskusne i za više dana.</p>

      <h2>Koliko je težak uspon</h2>

      <p>Težina zavisi od toga kako organizuješ posjetu. Ako kampuješ na Trnovačkom jezeru i na Maglić ideš drugi dan, tura je srednje zahtjevna, jer si već na visini i odmoran. Ako sve radiš u jednom danu, to je kružna tura od 8 do 9 sati hoda: oko 2,5 sata od Prijevora do vrha, 2,5 sata spusta do Trnovačkog jezera i 2 sata od jezera nazad do Prijevora. Tada je tura zahtjevna.</p>

      <p>Ne treba tehničko iskustvo, ali treba dobra kondicija. Ako se ne baviš redovno nekom fizičkom aktivnošću, iskreno ti preporučujemo da prvo odeš na Trnovačko jezero ili Zelengoru. Radije ćemo biti iskreni nego da se mučiš na stazi.</p>

      <h2>Voda na ruti</h2>

      <p>Na ruti prema Magliću postoji izvor na Carevom Dolu, ali zna da presuši, posebno ljeti. Zlatno pravilo je da uvijek nosiš svoju vodu, najmanje 2 do 3 litre. Na planini se ne eksperimentiše.</p>

      <h2>Spavaš u Crnoj Gori, penješ se u Bosni</h2>

      <p>Kad kampuješ na Trnovačkom jezeru, spavaš u Crnoj Gori, jer je jezero na crnogorskoj strani granice. Ujutro se penješ na najviši vrh Bosne i Hercegovine i vraćaš se u Crnu Goru da spavaš. Sljedeće jutro pješice prelaziš nazad u Bosnu. Sve kroz planinu, bez graničnog prelaza.</p>

      <h2>Kafana kod Miloša i Ilije</h2>

      <p>Ovo je možda najljepši detalj cijele ture. Na obali Trnovačkog jezera, na oko 1.520 metara, stoji mala planinska kafana kod Miloša i Ilije. Rakija, pivo, kafa, čaj, sve što ti treba poslije uspona. U buretu od 100 litara pivo se hladi u ledenoj izvorskoj vodi. Ko sjedne tu poslije Maglića i uzme to pivo, nikad ne zaboravi taj ukus.</p>

      <h2>Kada ići na Maglić</h2>

      <p>Maglić je lijep od juna do oktobra, svaki mjesec na svoj način. U junu se još topi snijeg i sve je bujno i zeleno. Jul i avgust su najtopliji, ali i najpromjenljiviji, i tada zna iznenaditi grad ili nevrijeme. Septembar je možda najljepši: stabilnije vrijeme, manje ljudi i zlatne boje na padinama. Zimski uspon je samo za iskusne, sa zimskom opremom.</p>

      <h2>Sigurnost</h2>

      <p>Na većem dijelu planine nema mobilne mreže, magla se spusti za par minuta, a staza nije svuda jasno označena. Na Magliću su ljudi stradali. Zato idi sa nekim ko zna planinu, javi nekome rutu i vrijeme povratka i okreni se nazad ako vrijeme krene da se kvari. Vrh će biti tu i sljedeći put.</p>

      <h2>Ko dolazi na Maglić</h2>

      <p>Svi. Mladi, stariji, iskusni planinari i oni koji prvi put stavljaju ruksak na leđa. Na početku ture niko nikoga ne zna, a na kraju svi postanu prijatelji. I dan danas postoje grupe koje su zajedno bile na Magliću prije dvije-tri godine i još si pišu i čestitaju praznike.</p>

      <h2>Šta ponijeti</h2>

      <ul>
        <li>Planinarske cipele, obavezno i bez kompromisa</li>
        <li>Ruksak od najmanje 40 litara</li>
        <li>Toplu jaknu, jer na vrhu zna biti hladno i ljeti</li>
        <li>Kišnu jaknu ili vjetrovku, jer Maglić je Maglić</li>
        <li>Najmanje 2 do 3 litre vode i hranu za energiju</li>
        <li>Kremu za sunce, kapu i štapove za spust</li>
      </ul>

      <h2>Organizovane ture na Maglić</h2>

      <p><a href="/ture/maglic-trnovacko-jezero" class="text-emerald-400 hover:text-emerald-300 underline">Maglić i Trnovačko jezero</a> je jednodnevna tura iz Foče, vrh i jezero u jednom danu. <a href="/ture/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">Kampovanje na Trnovačkom jezeru sa usponom na Maglić</a> traje tri dana i lakše je, jer vrh napadaš odmoran. Ko želi više, tu je <a href="/ture/tura-za-malo-jace-ljude-maglic-trnovacko-rafting" class="text-emerald-400 hover:text-emerald-300 underline">tura za malo jače ljude</a> sa raftingom Tarom. Termini za 2027. su u <a href="/kalendar-2027" class="text-emerald-400 hover:text-emerald-300 underline">kalendaru sezone</a>.</p>
    `,
    faqs: [
      {
        q: "Koji je najviši vrh Bosne i Hercegovine?",
        a: "Maglić, 2.386 metara. Nalazi se u NP Sutjeska, na granici BiH i Crne Gore.",
      },
      {
        q: "Koliko traje uspon na Maglić?",
        a: "Sa Prijevora oko 2,5 sata do vrha. Kružna tura u jednom danu (Prijevor – Maglić – Trnovačko jezero – Prijevor) je 8 do 9 sati hoda.",
      },
      {
        q: "Da li je uspon na Maglić težak?",
        a: "Nije tehnički, ali traži dobru kondiciju. Sa kampovanjem na jezeru je srednje zahtjevan, a u jednom danu zahtjevan.",
      },
      {
        q: "Da li mi treba vodič za Maglić?",
        a: "Preporučujemo ga. Nema mreže, magla se brzo spušta, a staza nije svuda označena.",
      },
      {
        q: "Kada je najbolje ići na Maglić?",
        a: "Od juna do oktobra. Septembar ima najstabilnije vrijeme i najmanje ljudi.",
      },
      {
        q: "Ima li vode na stazi?",
        a: "Ima izvor na Carevom Dolu, ali zna presušiti ljeti. Ponesi najmanje 2 do 3 litre.",
      },
    ],
    author: "Petar Kostić",
    date: "2026-12-15",
    image: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    imageAlt: "Uspon na Maglić, najviši vrh Bosne i Hercegovine",
    coverImage: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    coverAlt: "Uspon na Maglić, najviši vrh Bosne i Hercegovine",
    ogImage: "/images/og/og-maglic.jpg",
    tags: ["Maglić", "najviši vrh BiH", "NP Sutjeska", "planinarenje"],
  },
  {
    id: "3",
    title: "Šta ponijeti u NP Sutjeska",
    slug: "sta-ponijeti-np-sutjeska",
    excerpt:
      "Kompletan vodič o opremi i pripremi za posjetu Nacionalnom parku Sutjeska. Saznajte šta je obavezno, šta je preporučeno i kako se pravilno pripremiti za avanturu u prirodi.",
    content: `
      <h1>Šta ponijeti u NP Sutjeska – kompletan vodič</h1>
      
      <p>Nacionalni park Sutjeska je jedno od najljepših i najzahtjevnijih mjesta za planinarenje u Bosni i Hercegovini. Sa najvišim vrhom Maglićem, prekrasnim jezerima i netaknutom prirodom, NP Sutjeska zahtijeva pravilnu pripremu i opremu. Ovaj vodič će vam pomoći da se pripremite za nezaboravnu avanturu.</p>

      <h2>Zašto je priprema važna?</h2>
      
      <p>NP Sutjeska je divlja i netaknuta priroda sa izazovnim terenima i promjenjivim vremenskim prilikama. Pravilna oprema i priprema mogu značiti razliku između nezaboravnog iskustva i neugodne situacije. Bez obzira da li planirate jednodnevnu šetnju ili višednevnu avanturu, priprema je ključna.</p>

      <h2>Osnovna oprema</h2>
      
      <h3>Obuća</h3>
      <p>Planinske cipele su apsolutno obavezne. Tražite cipele koje:</p>
      <ul>
        <li>Imaju dobru prijanjanje (grip) na mokrim i suvim površinama</li>
        <li>Pružaju podršku za gležanj (visoke cipele)</li>
        <li>Su vodootporne ali prozračne</li>
        <li>Su udobne za duže šetnje</li>
      </ul>
      <p>Izbjegavajte tenisice ili obične cipele - tereni u NP Sutjeska su zahtjevni i zahtijevaju profesionalnu obuću.</p>

      <h3>Ruksak</h3>
      <p>Za jednodnevne ture preporučujemo ruksak od 30-40L, dok za višednevne ture trebate ruksak od 50-70L. Važno je da ruksak ima:</p>
      <ul>
        <li>Ergonomske ramenjake sa podrškom</li>
        <li>Pojas za stabilnost</li>
        <li>Vanjške džepove za brz pristup</li>
        <li>Vodootporni pokrivač (ili ugrađenu vodootpornost)</li>
      </ul>

      <h3>Odjeća</h3>
      <p>Sistem slojeva je ključan za udobnost i sigurnost:</p>
      
      <h4>Bazni sloj</h4>
      <ul>
        <li>Termo majica (sintetička ili merino vuna)</li>
        <li>Termo gaćice</li>
        <li>Čarape od merino vune ili sintetike</li>
      </ul>

      <h4>Izolacioni sloj</h4>
      <ul>
        <li>Fleece jakna ili džemper</li>
        <li>Dodatni sloj za hladnije dane</li>
      </ul>

      <h4>Vanjski sloj</h4>
      <ul>
        <li>Vodootporna i vjetrootporna jakna (Gore-Tex ili slično)</li>
        <li>Vodootporne pantalone</li>
        <li>Rezervna odjeća u ruksaku</li>
      </ul>

      <h2>Hrana i voda</h2>
      
      <h3>Voda</h3>
      <p>Voda je kritična. Preporučujemo:</p>
      <ul>
        <li>Minimalno 2L vode po osobi za jednodnevne ture</li>
        <li>3-4L za višednevne ture</li>
        <li>Termo boca za toplu vodu (posebno u hladnijim mjesecima)</li>
        <li>Filtar za vodu ako planirate koristiti prirodne izvore</li>
      </ul>

      <h3>Hrana</h3>
      <p>Hrana treba biti laka, hranjiva i energetska:</p>
      <ul>
        <li>Energetski barovi</li>
        <li>Orašasti plodovi (bademi, lješnjaci, orasi)</li>
        <li>Sušeno voće</li>
        <li>Sendviči sa masnoćom i proteinima</li>
        <li>Čokolada za brzu energiju</li>
        <li>Za višednevne ture: instant obroci, pasta, riža</li>
      </ul>

      <h2>Oprema za kampovanje</h2>
      
      <p>Ako planirate kampovanje u NP Sutjeska, dodatno trebate:</p>
      
      <h3>Šator</h3>
      <ul>
        <li>Vodootporan šator sa dobrim provjetravanjem</li>
        <li>Vodootporna podloga (tarp ili footprint)</li>
        <li>Štapovi za šator (rezervni dio)</li>
      </ul>

      <h3>Spavanje</h3>
      <ul>
        <li>Spavaća vreća prilagođena najnižim temperaturama (do -5°C za ljeto, do -15°C za jesen/proljeće)</li>
        <li>Karimat ili dušek za izolaciju</li>
        <li>Jastuk (inflatable ili odjeća)</li>
      </ul>

      <h3>Kuhanje</h3>
      <ul>
        <li>Portabilna štednja</li>
        <li>Posuđe za kuhanje</li>
        <li>Šolje i pribor</li>
        <li>Upaljač ili šibice (u vodootpornom pakovanju)</li>
      </ul>

      <h2>Sigurnosna oprema</h2>
      
      <h3>Prva pomoć</h3>
      <p>Osnovni set prve pomoći treba uključivati:</p>
      <ul>
        <li>Zavoje različitih veličina</li>
        <li>Dezinfekcija</li>
        <li>Lijekovi protiv bolova</li>
        <li>Lijekovi protiv alergija</li>
        <li>Pinceta</li>
        <li>Škarice</li>
        <li>Aluminijumska folija (za toplotu)</li>
      </ul>

      <h3>Navigacija</h3>
      <ul>
        <li>GPS uređaj ili aplikacija sa offline mapama</li>
        <li>Kompas (rezervna opcija)</li>
        <li>Papirnate mape (rezervna opcija)</li>
        <li>Fenjer ili čarobna svjetiljka (sa rezervnim baterijama)</li>
      </ul>

      <h3>Komunikacija</h3>
      <ul>
        <li>Punjen telefon (power bank za višednevne ture)</li>
        <li>Satelitski telefon ili PLB (Personal Locator Beacon) za udaljene ture</li>
      </ul>

      <h2>Dodatna oprema</h2>
      
      <ul>
        <li><strong>Krema za sunce</strong> - SPF 50+ (UV zraci su jači na visini)</li>
        <li><strong>Naočale za sunce</strong> - sa UV zaštitom</li>
        <li><strong>Kapa</strong> - za zaštitu od sunca i hladnoće</li>
        <li><strong>Rukavice</strong> - lagane za ljeto, tople za jesen/proljeće</li>
        <li><strong>Račve za planinarenje</strong> - posebno korisne na spustu</li>
        <li><strong>Fotoaparat</strong> - sa rezervnim baterijama i memorijskim karticama</li>
        <li><strong>Multi-tool</strong> - švicarski nož ili slično</li>
      </ul>

      <h2>Šta ne ponijeti</h2>
      
      <p>Izbjegavajte:</p>
      <ul>
        <li>Tešku i nepotrebnu opremu</li>
        <li>Staklene boce (koristite plastične)</li>
        <li>Puno novih stvari koje niste testirali</li>
        <li>Skupocjene stvari koje možete izgubiti</li>
        <li>Višak hrane (planirajte realno)</li>
      </ul>

      <h2>Priprema prije polaska</h2>
      
      <h3>Provjera opreme</h3>
      <p>Prije polaska, provjerite:</p>
      <ul>
        <li>Da li sva oprema radi (fenjer, GPS, štednja)</li>
        <li>Da li je obuća udobna i pripremljena</li>
        <li>Da li imate sve potrebno</li>
        <li>Da li je ruksak pravilno upakovan (teže stvari gore, lakske dole)</li>
      </ul>

      <h3>Informisanje</h3>
      <ul>
        <li>Informišite nekoga o vašoj ruti i očekivanom vremenu povratka</li>
        <li>Provjerite vremensku prognozu</li>
        <li>Pregledajte mape i rute</li>
        <li>Kontaktirajte NP Sutjeska za najnovije informacije</li>
      </ul>

      <h2>Organizovane ture</h2>
      
      <p>Ako niste sigurni u svoju opremu ili pripremu, najbolje je ići sa organizovanom turom. Naše ture uključuju:</p>
      <ul>
        <li>Iskusnog vodiča sa licencom</li>
        <li>Osnovnu opremu za kampiranje</li>
        <li>Transfer i logistiku</li>
        <li>Osiguranje</li>
        <li>Obroke tokom ture</li>
      </ul>

      <p>Pogledajte naše <a href="/ture/kampovanje-trnovacko-jezero-maglic" class="text-emerald-400 hover:text-emerald-300 underline">ture u NP Sutjeska</a> ili kontaktirajte nas za više informacija o opremi i pripremi.</p>

      <h2>Zaključak</h2>
      
      <p>Pravilna oprema i priprema su ključni za sigurnu i ugodnu avanturu u NP Sutjeska. Ne štedite na kvalitetnoj opremi - to je investicija u vašu sigurnost i uživanje. Ako imate pitanja o opremi ili pripremi, kontaktirajte nas - rado ćemo pomoći.</p>
    `,
    author: "Nevena Matović",
    date: "2026-02-01",
    image: "/images/tours/blog/sta-popnijeti-u-np-sutjeska.webp",
    imageAlt: "Šta ponijeti u NP Sutjeska",
    coverImage: "/images/tours/blog/sta-popnijeti-u-np-sutjeska.webp",
    coverAlt: "Šta ponijeti u NP Sutjeska – spisak opreme za jednodnevne i višednevne ture",
    tags: ["NP Sutjeska", "oprema", "priprema", "savjeti"],
  },
  {
    id: "4",
    title: "Prašuma Perućica i vodopad Skakavac: kako je posjetiti (vodič)",
    slug: "prasuma-perucica-sta-treba-znati",
    excerpt:
      "Perućica je jedna od posljednjih prašuma u Evropi, u srcu NP Sutjeska, sa vodopadom Skakavac od 75 metara. Šta ćeš vidjeti, kako se ulazi, koliko traje obilazak i zašto se ne ide bez vodiča.",
    metadataTitle: "Prašuma Perućica i vodopad Skakavac: kako je posjetiti (vodič)",
    metadataDescription:
      "Kako posjetiti prašumu Perućicu u NP Sutjeska: pravila ulaska, staza do vodopada Skakavac, trajanje, oprema i najbolje vrijeme. Savjeti licenciranog vodiča iz Foče.",
    content: `
      <p>Perućica nije šuma. Perućica je drugi svijet. Jedna od posljednjih prašuma u Evropi, zaštićena i netaknuta, u Nacionalnom parku Sutjeska, gdje stabla rastu i padaju po svojim zakonima, bez čovjeka.</p>

      <h2>Šta je prašuma Perućica</h2>

      <p>Perućica je strogi prirodni rezervat od oko 1.400 hektara u NP Sutjeska, ispod Maglića i Volujka, iznad Tjentišta. U njoj se nikad nije sjeklo. Neka stabla su starija od 300 godina i visoka do 60 metara. Pored njih leže stabla koja su pala ko zna kada, obrasla mahovinom, i polako se vraćaju u zemlju. Prirodni krug bez ikakvog uplitanja čovjeka.</p>

      <h2>Šta ćeš vidjeti</h2>

      <p>Ogromne bukve, jele i smrče koje i dan danas stoje uspravno. Mahovinu po svemu. I tišinu prašume koja te polako uvuče, a onda počne šum. Postaje sve jači. I odjednom, Skakavac.</p>

      <h2>Vodopad Skakavac, 75 metara slobodnog pada</h2>

      <p>Skakavac pada sa 75 metara i to se osjeti: zvuk, prskanje, snaga vode. Postoji i staza koja te dovede tačno iznad vodopada. Pogled odozgo na taj slobodni pad je nešto što malo koji vodopad na Balkanu može da pruži. Više o samom vodopadu imaš u vodiču za <a href="/vodici/vodopad-skakavac-perucica-vodic" class="text-emerald-400 hover:text-emerald-300 underline">vodopad Skakavac</a>.</p>

      <h2>Kako se ulazi u Perućicu</h2>

      <p>Perućica je strogi rezervat i ulazak u unutrašnjost prašume dozvoljen je samo uz licenciranog vodiča. To nije formalnost. Staze nisu svuda označene, spust prema vodopadu je strm i klizav, a mreže nema. Priča se da su dva Slovenca ušla sama i da ih nikad nisu pronašli.</p>

      <p>Iz Foče idemo terenskim vozilom kroz NP Sutjeska do Dragoš sedla, gdje ostavljamo vozilo. Odatle se kroz srce Perućice do vodopada pješači oko dva sata, i isto toliko nazad. Cijela tura iz Foče traje 6 do 7 sati.</p>

      <p>Taksa za ulazak u Perućicu je 35 € po osobi i plaća se na ulazu. Ona pokriva i ulaz u NP Sutjeska.</p>

      <h2>Čuvari prašume</h2>

      <p>Na jednom izvoru u prašumi već više od 10 godina žive tri poskoka. Uvijek su tu. Zovemo ih čuvari Perućice. Veličanstveni su, ali im se prilazi oprezno kad se toči voda. Nisu agresivni ako ih ne uznemiriš. Dio su prašume kao i svako stablo.</p>

      <h2>Pravila u prašumi</h2>

      <p>Ide se samo stazom i samo sa vodičem. Ne bere se ništa i ništa se ne nosi iz prašume. Nema paljenja vatre, nema smeća i nema buke. Medvjedi, vukovi i divokoze ovdje su kod kuće, a mi smo gosti.</p>

      <h2>Kada ići u Perućicu</h2>

      <p>Od maja do oktobra. Ljeto je idealno, vegetacija je bujna, a vodopad ima punu snagu. Poslije kiše Skakavac je posebno moćan, ali staza je tada klizavija.</p>

      <h2>Šta ponijeti</h2>

      <p>Planinarske cipele sa dobrim đonom, jer su staze vlažne i strme. Kišnu jaknu, jer je u prašumi vlažno. Ruksak sa vodom i hranom za cijeli dan. I fotoaparat, jer Perućicu je teško opisati, a lakše pokazati.</p>

      <h2>Organizovane ture u Perućicu</h2>

      <p><a href="/ture/prasuma-perucica-vodopad-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Prašuma Perućica i vodopad Skakavac</a> je jednodnevna tura iz Foče sa licenciranim vodičem. Ako želiš i adrenalin, <a href="/ture/hrcavka-perucica-kanjoning-prasuma-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">Hrčavka kanjoning sa Perućicom</a> traje tri dana. U istom parku su i <a href="/vodici/trnovacko-jezero-vodic" class="text-emerald-400 hover:text-emerald-300 underline">Trnovačko jezero</a> i <a href="/vodici/uspon-na-maglic-savjeti" class="text-emerald-400 hover:text-emerald-300 underline">Maglić</a>, pa ih mnogi spoje u istom dolasku.</p>
    `,
    faqs: [
      {
        q: "Može li se u Perućicu bez vodiča?",
        a: "Ne. Perućica je strogi rezervat i u unutrašnjost prašume ulazi se samo uz licenciranog vodiča.",
      },
      {
        q: "Koliko traje obilazak Perućice?",
        a: "Od Dragoš sedla do vodopada Skakavac oko 2 sata hoda, i isto toliko nazad. Cijela tura iz Foče traje 6 do 7 sati.",
      },
      {
        q: "Koliko košta ulaz u Perućicu?",
        a: "Taksa je 35 € po osobi, plaća se na ulazu i pokriva i ulaz u NP Sutjeska.",
      },
      {
        q: "Koliko je visok vodopad Skakavac?",
        a: "75 metara slobodnog pada.",
      },
      {
        q: "Da li je staza teška?",
        a: "Spust prema vodopadu je strm i zna biti klizav, pa treba normalna kondicija i dobre cipele. Tehnički nije zahtjevna.",
      },
      {
        q: "Kada je najbolje vrijeme za posjetu?",
        a: "Od maja do oktobra. Ljeti je vegetacija najbujnija, a poslije kiše vodopad je najjači.",
      },
    ],
    author: "Petar Kostić",
    date: "2026-12-15",
    image: "/images/tours/blog/skakavac.webp",
    imageAlt: "Vodopad Skakavac u prašumi Perućici, NP Sutjeska",
    coverImage: "/images/tours/blog/skakavac.webp",
    coverAlt: "Vodopad Skakavac u prašumi Perućici, NP Sutjeska",
    ogImage: "/images/og/og-perucica.jpg",
    tags: ["Prašuma Perućica", "vodopad Skakavac", "NP Sutjeska", "priroda"],
  },
  {
    id: "6",
    title: "Vodopad Skakavac u Perućici: šta treba znati prije ture",
    slug: "vodopad-skakavac-perucica-vodic",
    excerpt:
      "Vodopad Skakavac, visok 75 metara, nalazi se u prašumi Perućici. Evo svega što trebate znati prije posjete – rute, oprema, najbolje vrijeme.",
    content: `
      <h1>Vodopad Skakavac u Perućici: šta treba znati prije ture</h1>
      
      <p>Vodopad Skakavac je jedan od najimpresivnijih vodopada u Bosni i Hercegovini. Sa visinom od 75 metara, smješten je u <a href="/vodici/prasuma-perucica-sta-treba-znati" class="text-emerald-400 hover:text-emerald-300 underline">prašumi Perućici</a>, unutar Nacionalnog parka Sutjeska. Ovaj vodič će vam pomoći da se pripremite za posjetu i uživate u ovom spektakularnom prirodnom fenomenu.</p>

      <h2>Gdje se nalazi Skakavac?</h2>
      
      <p>Vodopad Skakavac se nalazi unutar prašume Perućica, jedne od posljednjih prašuma u Evropi. Pristup je moguć samo uz licenciranog vodiča, jer je prašuma striktno zaštićena. Od Dragoš sedla do vodopada pješači se oko dva sata kroz srce Perućice, i isto toliko nazad. Taksa za ulazak je 35 € po osobi i plaća se na ulazu.</p>

      <h2>Šta vidjeti na putu?</h2>
      
      <p>Put do Skakavca vodi kroz stara stabla, bujnu vegetaciju i potoke. Prašuma sama po sebi je atrakcija – možete vidjeti stabla stara preko 300 godina i brojne vrste biljaka i životinja. Vodopad se otkriva naglo, nakon posljednjeg uspona – impresivan i bučan.</p>

      <h2>Najbolje vrijeme za posjetu</h2>
      
      <p>Pro proljeće i ljeto (maj–septembar) su idealni – voda je obilna, a priroda u punom cvijetu. U jesen je takođe lijepo zbog boja lišća. Zimi može biti opasno zbog klizavih staza.</p>

      <h2>Šta ponijeti?</h2>
      
      <ul>
        <li>Planinske cipele sa dobrim prijanjanjem (staze mogu biti vlažne)</li>
        <li>Vodootporna jakna (prašuma je vlažna, kiša moguća)</li>
        <li>Ruksak sa vodom i hranom</li>
        <li>Fotoaparat – Skakavac je spektakularan za fotografisanje</li>
      </ul>

      <h2>Organizovane ture</h2>
      
      <p>Pristup Perućici i Skakavcu je moguć samo uz vodiča. Naša <a href="/ture/prasuma-perucica-vodopad-skakavac" class="text-emerald-400 hover:text-emerald-300 underline">jednodnevna tura Prašuma Perućica i vodopad Skakavac</a> uključuje transfer, vodiča, lunch paket i edukativni sadržaj. Taksa za Perućicu (35 €) plaća se na ulazu. Pogledajte datume i <a href="/#kontakt" class="text-emerald-400 hover:text-emerald-300 underline">kontaktirajte nas</a> za rezervaciju.</p>
    `,
    author: "Udahni Avanturu",
    date: "2026-02-12",
    image: "/images/tours/blog/djevojka-na-vodopadu-skakavac.webp",
    imageAlt: "Vodopad Skakavac u Perućici – šta treba znati",
    tags: ["Vodopad Skakavac", "Prašuma Perućica", "NP Sutjeska"],
  },
  {
    id: "7",
    title: "Prvomajska avantura: kako nam je bilo prošle godine",
    slug: "prvomajska-avantura-utisci",
    excerpt:
      "Prošlog prvog maja – skoro 70 učesnika, edukativni program u petak, odlična prognoza, Trnovačko i Zelengora. Kratak recap naše Prvomajske avanture.",
    content: `
      <h1>Prvomajska avantura: kako nam je bilo prošle godine</h1>
      
      <p>Prošlog prvog maja organizovali smo Prvomajsku avanturu na Tjentištu – aranžman u bungalovima sa turama po izboru (Trnovačko jezero ili Prašuma Perućica u subotu, Zelengora u nedjelju). Evo kratkog recap-a.</p>

      <h2>Brojke i atmosfera</h2>
      
      <p>Skoro 70 učesnika – grupa koju smo dugo željeli vidjeti. Petak je bio posvećen dolasku, smještaju i edukativnom programu o NP Sutjesci i prašumi Perućici. Vecera, druženje i priprema za subotu.</p>

      <h2>Subota – izbor avanture</h2>
      
      <p>Subota je bila dan za veliki izbor: ili Trnovačko jezero (srednje zahtjevno) ili Prašuma Perućica (zahtjevnije). Vrijeme je bilo odlično – sunce, vedro nebo. Grupe su se vratile zadovoljne, a uveče je bila žurka i druženje uz muziku.</p>

      <h2>Nedjelja – Zelengora</h2>
      
      <p>Nedjelja je bila rezervisana za laganu turu po Zelengori – Donje i Gornje bare, vidikovac Borić. Idealno za opuštanje prije povratka kući. Prognoza je i dalje bila odlična.</p>

      <h2>Šta nas čeka ove godine?</h2>
      
      <p>Ponovo organizujemo Prvomajsku avanturu – bungalovi, hrana, ulaznice, ture po izboru. Ako želite biti dio sljedeće ekipe, pogledajte naše <a href="/ture" class="text-emerald-400 hover:text-emerald-300 underline">ture</a> i <a href="/#kontakt" class="text-emerald-400 hover:text-emerald-300 underline">kontaktirajte nas</a> za rezervaciju.</p>
    `,
    author: "Udahni Avanturu",
    date: "2026-02-14",
    image: "/images/tours/blog/prvi-maj-blog.webp",
    imageAlt: "Prvomajska avantura – utisci",
    tags: ["Prvomajska", "Tjentište", "recap", "avantura"],
  },
  {
    id: "9",
    title: "Zašto višednevna tura kroz BiH i Crnu Goru mijenja perspektivu",
    slug: "visednevne-avanture-bih-crna-gora",
    excerpt:
      "Postoje destinacije koje posjećuješ i destinacije koje te promijene. BiH i Crna Gora su druga vrsta. Ovdje ću ti ispričati zašto višednevna tura kroz ove dvije zemlje nije samo odmor — nego iskustvo koje nosiš sa sobom.",
    metadataTitle: "Višednevne avanture BiH i Crna Gora — perspektiva koja ostaje | Udahni Avanturu",
    metadataDescription:
      "Maglić, Trnovačko jezero, katuni, Zelengora, Hrčavka, Tara, Durmitor i Pivsko jezero — zašto višednevna tura kroz Bosnu i Hercegovinu i Crnu Goru mijenja način na koji gledaš putovanje.",
    content: `
    <p>Svake sezone me ljudi pitaju isto: &quot;Petar, zašto baš ovdje? Zašto ne Alpe, zašto ne Norveška, zašto ne neko &apos;poznatije&apos; mjesto?&quot;</p>
    <p>I svaki put im kažem isto: dođite jednom. Samo jednom. Pa mi recite.</p>
    <p>BiH i Crna Gora su dvije zemlje koje turistički svijet još uvijek nije sasvim otkrio. I upravo to ih čini posebnim. Ovdje nema gužvi na stazama, nema restorana na vrhovima planina, nema Instagram filtera koji bi popravili ono što priroda nije uspjela sama. Ovdje je sve sirovo, autentično i snažno — baš onako kako priroda treba da bude.</p>

    <h2>Maglić i Trnovačko jezero — gdje sve počinje</h2>
    <p>Svaka višednevna tura koju organizujemo počinje na Magliću. Najviši vrh Bosne i Hercegovine — 2.386 metara — nije tehnički zahtjevan kao neki alpski vrhovi, ali ima nešto što ti vrhovi nemaju: tišinu. Na Magliću nema gondola, nema kafića, nema organizovanih grupa od 50 ljudi. Samo ti, planina i pogled koji seže do Jadrana.</p>
    <p>A onda se spustiš na Trnovačko jezero. Jedno od najljepših planinskih jezera na Balkanu, u obliku srca, okruženo vrhovima. Šator na obali, vatra uveče, bez mreže i bez telefona. Mnogi mi kažu da je to prva noć u godinama da su stvarno spavali.</p>

    <h2>Katuni — autentični život koji nestaje</h2>
    <p>Drugi dan ture vodim ljude na katune. Kamene kućice, stoka, domaćini koji žive bez struje i mreže — ne zbog filozofije, nego zato što je to tu uvijek tako bilo. Doručak koji nam spreme: uštipci, kajmak, toplo mlijeko direktno od krave, pršut, sir.</p>
    <p>Jednom mi je jedan gost iz Berlina rekao: &quot;Ovo je prva hrana u godinama za koju znam odakle dolazi.&quot;</p>
    <p>To je ono što ne možeš kupiti ni na jednom drugom putovanju. To je ono zašto dolaze ljudi iz Njemačke, Holandije, Skandinavije — ne da vide planinu, nego da osjete da takav život još postoji.</p>

    <h2>Zelengora — planina koja liječi</h2>
    <p>Zelengora je drugačija od Maglića. Niža, zelenija, prostranija. Jezera, dinarske livade, vidikovci sa kojih se vidi pola Balkana. Ovo je dan za hodanje bez pritiska, za razgovor, za disanje.</p>
    <p>Nakon dva zahtjevna dana — Maglić i katuni — Zelengora dolazi kao poklon. Lagana tura, ručak u prirodi, povratak na Tjentište. Mnogi mi kažu da je ovo njihov omiljeni dan cijele ture.</p>

    <h2>Kanjoning Hrčavka — voda i stijene</h2>
    <p>Hrčavka nije ekstremna. Ali jeste intenzivna. Ulaz u kanjon, voda, stijene, prirodni bazeni, skokovi za one koji žele. Nekoliko sati potpunog fokusa na ono što je pred vama — ne možeš razmišljati o poslu kad se spaštaš niz vodopad.</p>
    <p>Ovo je dan koji grupu spoji. Uvijek. Bez izuzetka.</p>

    <h2>Rafting Tarom — deset godina na ovoj rijeci</h2>
    <p>Tara je posebna priča. Licencirani sam skipper sa više od deset godina iskustva na ovoj rijeci i mogu vam reći — svaki spust je drugačiji. Kanjon koji je drugi po dubini u svijetu, voda koja mijenja boju sa svjetlom, pauze na mjestima gdje nije stao ni jedan autobus turistima.</p>
    <p>Rafting radimo na naš način: bez žurbe, bez vremenskog pritiska, sa ručkom direktno na rijeci. Cijeli dan. To nije rafting tura za mase — to je dan na jednoj od najljepših rijeka u Evropi.</p>

    <h2>Durmitor i Pivsko jezero — Crna Gora kao finale</h2>
    <p>Durmitor je UNESCO svjetska baština i to s razlogom. Foto safari kroz masiv, Žabljak, Crno jezero ispod Medjeda — to je jedan od onih dana kad shvatiš koliko je ova regija zaista bogata.</p>
    <p>A onda Pivsko jezero. 45 kilometara dužine, okruženo kanjonima. Kajak ujutru, tišina između stijena koje se ogledaju u vodi. To je kraj ture — ali ne kraj iskustva.</p>

    <h2>Zašto BiH i Crna Gora a ne Alpe ili Skandinavija?</h2>
    <p>Alpe su lijepe. Skandinavija je spektakularna. Ali ni jedno ni drugo ti ne može dati ono što daju BiH i Crna Gora: autentičnost.</p>
    <p>Ovdje još uvijek možeš sjediti sa čovjekom koji je cijeli život proveo na planini i čuti priču koja se prenosi generacijama. Ovdje još uvijek možeš hodati satima bez da vidiš drugog čovjeka. Ovdje planina još nije postala produkt.</p>
    <p>I upravo zato, dok još traje — vrijedi doći.</p>
    <p>Ako te zanima neka od naših višednevnih tura, pogledaj <a href="/ture/srce-sutjeske-5-dana" class="text-emerald-400 hover:text-emerald-300 underline">Srce Sutjeske – 5 dana</a> ili <a href="/ture/divlja-bosna-i-crna-gora-7-dana" class="text-emerald-400 hover:text-emerald-300 underline">Divlja Bosna i Crna Gora – 7 dana</a>. Za sve informacije i rezervacije, slobodno nam se javi.</p>
  `,
    author: "Petar",
    date: "2026-03-29",
    image: "/images/tours/gallery/zelengora.webp",
    imageAlt: "Višednevne avanture u Bosni i Hercegovini i Crnoj Gori – Zelengora, Maglić, Durmitor",
    coverImage: "/images/tours/gallery/zelengora.webp",
    coverAlt: "Zašto višednevna tura kroz BiH i Crnu Goru mijenja perspektivu",
    tags: ["višednevne ture", "BiH", "Crna Gora", "Maglić", "Tara", "Durmitor"],
  },
  {
    id: "10",
    title: "Izlet iz Sarajeva do Maglića i Sutjeske — 2 sata i drugi svijet",
    slug: "izlet-iz-sarajeva-sutjeska-maglic",
    excerpt:
      "Iz Sarajeva do najvišeg vrha BiH i najstarije prašume Evrope — svega 2 sata vožnje. Većina Sarajlija ne zna da im je jedna od najljepših avantura na Balkanu doslovno iza leđa.",
    metadataTitle:
      "Izlet iz Sarajeva do Maglića i Sutjeske — 2 sata vožnje | Udahni Avanturu",
    metadataDescription:
      "Put Sarajevo–NP Sutjeska, Maglić, Trnovačko jezero, Perućica, vikend tura i kako doći autom, autobusom ili organizovanim transferom.",
    content: `
    <p>Jedna od najčešćih rečenica koju čujemo od gostiju iz Sarajeva je: &quot;Nisam znao da je ovo tako blizu.&quot;</p>

    <p>Dva sata. Toliko dijeli Sarajevo od Nacionalnog parka Sutjeska — od najvišeg vrha Bosne i Hercegovine, od najstarije prašume u Evropi, od planinskog jezera u obliku srca na 1.517 metara. Dva sata i — drugi svijet.</p>

    <h2>Put od Sarajeva do Tjentišta</h2>
    <p>Kreće se iz Sarajeva magistralnim putem prema Foči — kroz Kijevo, Trnovo, Dobro Polje, Miljevinu. Već na ovom dijelu puta počinje show: kanjon Bistrice. Stijene s obje strane, rijeka dolje, asfalt kroz sredinu. Nije to autoput — ali to mu je i prednost.</p>
    <p>Od Foče do Tjentišta je još 30 kilometara. Krivine, planine okolo, rijeka Sutjeska uz put. Kad stigneš na Tjentište i vidiš Dolinu heroja pred sobom — shvatiš zašto su ti rekli da dođeš.</p>
    <p><strong>Organizovani transfer:</strong> Ako ne voziš, organizujemo transfer iz Sarajeva direktno do Tjentišta. Sjedneš u kombi i budiš se u planini.</p>

    <h2>Šta radiš kad stigneš</h2>

    <h3>Jednodnevni izlet — Maglić i Trnovačko jezero (95€)</h3>
    <p>Ovo je naša najpoznatija tura u regiji i nije slučajno.</p>
    <p>Terenskim vozilom idemo do Prijevora na 1.520 metara. Odatle uspon na Maglić — 2.386 metara, najviši vrh BiH. Sa vrha se vide Durmitor, Zelengora, Jahorina, Volujak i — po lijepom vremenu — Jadransko more u daljini.</p>
    <p>Zatim silazimo direktno na Trnovačko jezero. Jezero u obliku srca, tirkizna voda, tišina. Kod Miloša i Ilije možeš popiti kafu, pivo ili rakiju — u kafani na skoro 1.520 metara, pivo hladi se u buretu od 100 litara na izvorskoj vodi.</p>
    <p>Tura traje cijeli dan. Fizički je zahtjevna ali nagrađujuća.</p>

    <h3>Jednodnevni izlet — Prašuma Perućica i vodopad Skakavac (70€)</h3>
    <p>Ako planinarenje nije tvoja stvar, ovo je alternativa koja ne prašta na impresivnosti.</p>
    <p>Perućica je jedna od dvije preostale prašume u Evropi. Stabla stara 300 godina, tišina kakvu u gradu nikad nisi čuo, i na kraju — Skakavac. Vodopad koji pada 75 metara slobodnog pada. Zvuk, prskanje, moć.</p>
    <p>Izlet traje oko 5-6 sati. Idealno za one koji žele prirodu bez zahtjevnog uspona.</p>

    <h3>Vikend — Maglić, Trnovačko jezero i katuni (170€)</h3>
    <p>Ovo je ono zbog čega se vraćaju.</p>
    <p>Petak uveče dolazak, subota uspon na Maglić i spust na Trnovačko jezero gdje postavljamo kamp. Spavaš uz jezero bez mreže, bez signala, bez žurbe. Nedjelja ujutro — šetnja do katuna. Kamene kućice bez struje, ovce, konji, domaćin koji pravi uštipce i toplo mlijeko. Život kakav se živio prije 400 godina, na 1.500 metara nadmorske visine.</p>
    <p>Nije to izlet. To je iskustvo koje nosiš sa sobom.</p>

    <h2>Priča koja govori sama za sebe</h2>
    <p>Prošle sezone stigao je Tim iz Holandije sa djevojkom — rezervisali jednodnevni izlet na Maglić i Trnovačko jezero. Standardna stvar.</p>
    <p>Na kraju dana — nisu otišli.</p>
    <p>Ostali su još četiri dana. Prvog dana Maglić i Trnovačko. Drugog Perućica i Skakavac. Trećeg Zelengora — jezera, vidikovci, tišina. Četvrtog — samo sjedili uz rijeku Sutjesku.</p>
    <p>Ove godine dolaze ponovo. Na rasporedu je Volujak.</p>
    <p>Nije ih zadržala infrastruktura ni hoteli. Zadržala ih je planina.</p>

    <h2>Usputan: Pješčane piramide u Foči</h2>
    <p>Ako kreneš autom iz Sarajeva, vrijedi napraviti kratku pauzu u Foči. Na izlazu iz grada, uz cestu, stoje prirodne pješčane piramide — geološka zanimljivost kakvu rijetko gdje možeš vidjeti. Desetak minuta zaustavljanja, fotografija i nastavljaš prema Tjentištu. Malo poznato mjesto, vrijedi vidjeti.</p>

    <h2>Kako doći iz Sarajeva</h2>
    <p><strong>Autom:</strong> Sarajevo → Kijevo → Trnovo → Dobro Polje → Miljevina → Foča → Tjentište. Oko 2 sata, 130 km.</p>
    <p><strong>Autobusom:</strong> Iz Istočnog Sarajeva svakodnevne linije prema Foči — polasci u 7:45, 8:00, 9:00, 11:00, 13:00, 14:00, 16:00, 18:00, 19:00, 20:00h. Sa Foče organizujemo transfer do Tjentišta.</p>
    <p><strong>Organizovani transfer:</strong> Direktan kombi iz Sarajeva do Tjentišta — organizujemo po dogovoru za grupe. Pitaj nas na WhatsApp +387 65 797 200.</p>
    <p><strong>Aerodrom Sarajevo</strong> je samo 85 km od Tjentišta — najbliži aerodrom za dolazak u NP Sutjeska.</p>

    <h2>Krenite</h2>
    <p>Sutjeska je za Sarajlije ono što Alpe nisu za Bečlije — blizu, ali neistraženo. Dvije trećine Bosanaca nikad nije bilo na Magliću, a pred nosom im je.</p>
    <p>Dođite jednom. Posle toga odlučite sami.</p>
  `,
    author: "Petar & Nevena",
    date: "2026-04-22",
    image: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    imageAlt: "Pogled sa Maglića na Trnovačko jezero — NP Sutjeska",
    coverImage: "/images/tours/blog/uspon-na-maglic-savjeti.webp",
    coverAlt: "Pogled sa Maglića na Trnovačko jezero — NP Sutjeska",
    tags: ["Sarajevo", "Maglić", "NP Sutjeska", "Trnovačko jezero", "izlet"],
  },
  {
    id: "11",
    slug: "zelengora-vodic-planina-bih",
    title: "Zelengora: jezera, staze i vidikovci – kompletan vodič (2027)",
    metadataTitle: "Zelengora: jezera, staze i vidikovci – kompletan vodič (2027)",
    metadataDescription:
      "Zelengora od A do Š: devet jezera, uspon na Bregoč, vidikovac Borić, jeep safari, katuni i kako doći. Savjeti vodiča i ture iz Foče.",
    excerpt:
      "Zelengora nije planina u uobičajenom smislu. Nema špicastih vrhova ni ledenih litica. Ima nešto drugačije — prostrane pašnjake zelene kao baršun, devet planinskih jezera i tišinu koja te uvlači polako, bez nasilja.",
    content: `
    <h2>Zašto se zove Zelengora</h2>
<p>Ime nije metafora. Zelengora doslovno znači — Zelen Gora. Kad je Jovo Popović 1935. pisao o njoj u svojoj knjizi "Kroz planine Bosne i Hercegovine", opisao je planinu kakvu je rijetko gdje vidio: "Nema nijedne planine u našim krajevima, koju je priroda tako lijepo, pitomo-romantički nakitila." Devedeset godina kasnije — ništa se nije promijenilo.</p>

<p>Za razliku od Maglića koji te udari snagom i visinom, Zelengora te osvoji polako. Nema dramatičnih litica ni zahtjevnih uspona. Ima prostrane pašnjake, devet jezera, stotine izvora bistre vode i — u avgustu — borovnice koje rastu uz stazu. Gosti koji ih prvi put vide ne mogu da vjeruju da im je dozvoljena da ih beru direktno sa planine.</p>

<h2>Jezera Zelengore — koja su i gdje se nalaze</h2>
<p>Zelengora ima devet glacijalnih jezera. Popović je 1935. precizno opisao ona najveća: Štirinsko je najveće, Kotlaničko najdublje, a Crno jezero najljepše po prirodnom položaju — mada bi se o tome dalo raspravljati.</p>

<p>Sa jedne strane planine, dostupne makadamskim putem (loš put, preporučujemo terensko vozilo), nalaze se: <strong>Orlovačko jezero, Kotlaničko jezero, Štirinsko jezero i Jugovo jezero</strong>. Do njih se dolazi iz pravca Kalinovika ili preko Tjentišta pa Čemerna. Orlovačko je "proglašeno" najljepšim jezerom Zelengore — uglavnom zato što je najdostupnije i najviše fotografisano. Mi se s tim ne bismo složili.</p>

<p>Sa druge strane planine, iz pravca Tjentišta, nalaze se <strong>Donje i Gornje Bare</strong> — dva jezera do kojih se dolazi sat vremena po lošem putu iz Tjentišta, isključivo terenskim vozilima. Ili pješice — što je prelijepa staza kroz šumu gdje smo vidjeli divokoze kako trče pored nas.</p>

<h2>Tri cjeline Zelengore</h2>
<p>Zelengora nije jedna ruta. Ima tri različite cjeline i svaka ima svoju priču. Jezera su Orlovačko, Štirinsko, Kotlaničko, Bijelo, Crno, Kladopoljsko, Borlovačko, Donje bare i Gornje bare, i svako ima svoju boju i svoje okruženje.</p>

<p><strong>Prva cjelina: Borić, Donje i Gornje bare, Uglješin vrh.</strong> Sa vidikovca Borić vidi se kanjon Sutjeske, a Maglić ti je pred čelom. U dubini kanjona ispod Borića leži prašuma Perućica. Odmah su tu Donje i Gornje bare, a u blizini Uglješin vrh.</p>

<p><strong>Druga cjelina: Bregoč i najpoznatija jezera.</strong> Bregoč, najviši vrh Zelengore, i jezera Orlovačko, Kotlaničko, Štirinsko i Borlovačko. Ovo je dio koji većina ljudi zna sa fotografija.</p>

<p><strong>Treća cjelina: Pašina poljana, Crno i Bijelo jezero.</strong> Mirniji i udaljeniji dio, za one koji žele tišinu daleko od glavnih ruta. Tu se može jahati konj i obići Crno i Bijelo jezero.</p>

<h2>Bregoč — uspon koji nije strašan</h2>
<p>Bregoč je najviši vrh Zelengore na 2.015 metara. Zvuči zastrašujuće — nije. Uspon traje nekih sat i četrdeset minuta laganog hoda i tehnički nije zahtjevan. Sa vrha se vidi sve: Maglić, Volujak, Jahorina, Treskavica, u daljini se nazire pravac prema Jadranskom moru.</p>

<p>Direktno preko puta Bregoča nalaze se <strong>Kozje strane</strong> — greben koji izgleda kao obična planinska stazica, ali sa obje strane su provalije. Naziv nije slučajan — samo koze (i iskusni planinari) se osjećaju sasvim sigurno. Ko ima smisla za adrenalin bez tehničkih poteškoća — Kozje strane su obavezan usputni posjet.</p>

<h2>Vidikovac Borić — naš favorit</h2>
<p>Trideset minuta hoda od Donjih bara nalazi se vidikovac Borić. Za nas — najljepši vidikovac na cijeloj Zelengori. Sa Borića se vidi kanjon rijeke Sutjeske, Maglić u pozadini, Volujak i Zelengora pred tobom. Fotografije koje odavde izađu ne trebaju nikakvu obradu.</p>

<p>Iznad Donjih bara odmah je Uglješin vrh — odakle se pruža fantastičan panoramski pogled na sve strane.</p>

<h2>Titova vila na Donjim barama</h2>
<p>Josip Broz Tito je znao birati mjesta. Na Donjim barama je imao vilu gdje je odmarao sa Jovankom. Tito je u Nacionalnom parku Sutjeska imao dvije vile — jedino mjesto u cijeloj Jugoslaviji gdje je to sebi dozvolio unutar granica nacionalnog parka. Donje bare su mu bile dovoljno lijepe da napravi izuzetak. Ostaci vile i danas stoje.</p>

<h2>Katuni — život koji se nije promijenio</h2>
<p>Po cijeloj Zelengori rasuti su katuni — ljetni pastirski stanovi gdje ljudi izlaze sa stokom u ljeto i ostaju do kasne jeseni. Kamene kućice, ovce, konji, dim iz dimnjaka. Jovo Popović ih je popisao 1935. — mnogi od tih katuna postoje i danas, na istim mjestima.</p>

<p>Kod domaćina na katunu možeš kupiti svježi kajmak, mlijeko, ponekad sir. Nije to prodavnica — to je kuća u kojoj neko živi. Svratiti, pozdraviti se, kupiti kajmak i popiti kafu — to je dio iskustva koje ne možeš naći u turističkim vodičima.</p>

<h2>Palićeve omorike — endemska vrsta</h2>
<p>Na stazi od Tjentišta prema Donjim barama prolazi se kroz šumu Palićevih omorika — endemske vrste drveta koja raste samo na ovim prostorima. Popović ih je zabilježio 1935. na Husad planini, ali ih ima i duž staze prema Donjim barama. Malo koji posjetilac zna što gleda — mi uvijek kažemo grupi šta je to i zašto je posebno.</p>

<h2>Borovnice u avgustu</h2>
<p>Ovo je detalj koji ne stoji ni u jednom turističkom opisu Zelengore. U avgustu, uz skoro sve staze na Zelengori, rastu divlje borovnice. Branje je slobodno — samo protegneš ruku i bereš. Gosti koji prvi put dođu ne mogu da vjeruju. Borovnice direktno sa planine, bez pesticida, bez plastičnih kutija — samo planina i ti.</p>

<h2>Čemerno — gdje se susreću dva mora</h2>
<p>Na prevoju Čemerno, koji presijecate na putu prema Zelengori, nalazi se jedna od najinteresantnijih geoloških tačaka u regionu. Sa jedne strane prevoja voda teče prema <strong>Jadranskom moru</strong> (u Neretvu). Sa druge strane — prema <strong>Crnom moru</strong> (u Drinu, pa Savu, pa Dunav). Dvije rijeke, dva mora, jedna planinska tačka. Malo koji turistički vodič pominje ovo.</p>

<h2>Jeep safari: zvučnik od kanistera i chill muzika</h2>
<p>Zelengora se može doživjeti i drugačije, iz džipa bez cerade, sa udobnim sjedištima i zvučnikom ugrađenim u gvozdeni kanister. Kad krene chill muzika kroz planinu, a pred tobom se otvori Kotlaničko jezero i počne Hercegovina, to je osjećaj koji se ne zaboravlja. Dobra opcija za porodice i za sve koji žele vidjeti planinu bez dugog pješačenja.</p>

<h2>Divlje životinje</h2>
<p>Na Zelengori nisi sam. Divokoze su česte i viđamo ih redovno. Srndaće smo gledali kako trče preko proplanaka. Ovo je dom divljini koja ne zna šta je turista.</p>

<h2>Kampovanje pored jezera</h2>
<p>Na Zelengori se može kampovati pored jezera. Šator uz vodu, zvijezde iznad i tišina planine, to je Zelengora u punom sjaju. Na našoj trodnevnoj turi kamp, opremu i hranu obezbjeđujemo mi.</p>

<h2>Kako doći na Zelengoru</h2>
<p>Zelengora je dostupna iz dva pravca:</p>

<p><strong>Iz pravca Tjentišta</strong> (prema Donjim i Gornjim barama i vidikovcu Borić) — sat vremena lošim makadamskim putem. Isključivo terenskim vozilima. Iz Foče je do Tjentišta 30km asfaltom, pa makadamom na planinu.</p>

<p><strong>Iz pravca Kalinovika</strong> (prema Orlovačkom, Štirinskom i Kotlaničkom jezeru) — loš makadamski put, ne preporučujemo osobnim automobilom. Dolazite ili kroz Kalinovik ili preko Čemerna.</p>

<p>Mi organizujemo prijevoz terenskim vozilima iz Foče — i na Donje bare i na Orlovačko jezero. Ne trebaš brinuti o putu.</p>

<h2>Kada ići na Zelengoru</h2>
<p>Zelengora je prelijepa od juna do oktobra. Juni donosi cvijeće i bujno zelenilo koje je planinu i nazvalo. Juli i august — borovnice, toplo, idealno za kampovanje. Septembar — možda najljepše: zlatne boje, manje posjetilaca, bistro nebo. Popović je 1935. pisao da je "najugodnija posjeta od juna do kraja septembra" — i danas vrijedi isto.</p>

<h2>Naše organizovane ture na Zelengoru</h2>
<p>Nudimo četiri formata tura da doživite Zelengoru:</p>

<p><strong>Jeep safari Zelengora</strong> (70€) — panoramska vožnja terenskim vozilima sa zaustavljanjima na jezerima i vidikovcima. Idealno za one koji žele vidjeti planinu bez dugog pješačenja. <a href="/ture/jeep-safari-zelengora" class="text-emerald-400 hover:text-emerald-300 underline">Pogledaj turu →</a></p>

<p><strong>Zelengora — jezera i vidikovci</strong> (70€) — lagana jednodnevna šetnja kroz Zelengoru. Donje bare, Gornje bare, vidikovac Borić. <a href="/ture/zelengora-jezera-vidikovci" class="text-emerald-400 hover:text-emerald-300 underline">Pogledaj turu →</a></p>

<p><strong>Zelengora — uspon na Bregoč</strong> (70€) — za one koji žele najviši vrh. Sat i četrdeset minuta do vrha, panorama na sve strane. <a href="/ture/zelengora-uspon-bregoč" class="text-emerald-400 hover:text-emerald-300 underline">Pogledaj turu →</a></p>

<p><strong>Kampovanje na Zelengori + Jeep safari</strong> (160€) — tri dana uz jezero, uspon na Bregoč i safari kroz planinu. <a href="/ture/kampovanje-zelengora-bregoč-jeep-safari" class="text-emerald-400 hover:text-emerald-300 underline">Pogledaj turu →</a></p>
`,
    author: "Petar & Nevena",
    date: "2026-12-15",
    image: "/images/tours/gallery/vidikovac-zelengora.webp",
    imageAlt: "Vidikovac Zelengora NP Sutjeska",
    coverImage: "/images/tours/gallery/vidikovac-zelengora.webp",
    coverAlt: "Vidikovac Zelengora NP Sutjeska",
    ogImage: "/images/og/og-zelengora.jpg",
    images: [
      { src: "/images/tours/gallery/izlet-na-zelengoru.webp", alt: "Planinari na vidikovcu Zelengore s pogledom na vrhove" },
      { src: "/images/tours/gallery/gornje-bare.webp", alt: "Zelena dolina i jezerca Gornjih Bara na Zelengori" },
      { src: "/images/tours/gallery/pogled-boric-zelengora.webp", alt: "Pogled na Maglić sa Zelengore kroz planinske borove" },
      { src: "/images/tours/gallery/setnja-gornje-bare.webp", alt: "Šetnja pored jezera Gornje Bare na Zelengori" },
      { src: "/images/tours/gallery/pogled-na-volujak.webp", alt: "Masiv Volujaka viđen sa Zelengore" },
      { src: "/images/tours/gallery/ugljesin-vrh-zelengora.webp", alt: "Panorama grebena sa Uglješinog vrha na Zelengori" },
      { src: "/images/tours/gallery/setnja-zelengorom.webp", alt: "Uspon zelenim padinama Zelengore" },
      { src: "/images/tours/gallery/zelen-gora.webp", alt: "Kampovanje na cvjetnim livadama Zelengore" },
      { src: "/images/tours/gallery/put-ugljesin-vrh-vidikovac.webp", alt: "Planinar na putu ka Uglješinom vrhu na Zelengori" },
      { src: "/images/tours/gallery/zelengora-izlet.webp", alt: "Pogled sa vrha Zelengore na okolne planinske grebene" },
    ],
    faqs: [
      {
        q: "Koliko jezera ima Zelengora?",
        a: "Devet glacijalnih jezera: Orlovačko, Štirinsko, Kotlaničko, Bijelo, Crno, Kladopoljsko, Borlovačko, Donje bare i Gornje bare.",
      },
      {
        q: "Koliko traje uspon na Bregoč?",
        a: "Oko sat i četrdeset minuta laganog hoda do vrha. Uspon nije tehnički zahtjevan.",
      },
      {
        q: "Može li se na Zelengoru automobilom?",
        a: "Do jezera vode loši makadamski putevi. Preporučujemo terensko vozilo, a na našim turama prevoz terencima iz Foče je organizovan.",
      },
      {
        q: "Koja je najlakša tura na Zelengori?",
        a: "Jeep safari ili tura jezera i vidikovci. Ne traže posebnu kondiciju i dobre su za porodice.",
      },
      {
        q: "Kada je najbolje ići na Zelengoru?",
        a: "Od juna do oktobra. U avgustu uz stazu rastu divlje borovnice, a u septembru su boje najljepše i ljudi najmanje.",
      },
    ],
    tags: ["zelengora", "planinarenje", "jezera", "np sutjeska", "bosna"],
  },
  {
    id: "12",
    slug: "perucica-zelengora-rafting-tara-iskustvo",
    title: "Ruskinja koja je obišla Antarktik i trojica Amerikanaca — ostali bez teksta u Perućici",
    metadataTitle: "Strani gosti u NP Sutjeska — Perućica, Zelengora i Rafting Tarom | Udahni Avanturu",
    metadataDescription:
      "Anastasija je obišla cijeli svijet uključujući Antarktik. Alex, Marco i Lin su Amerikanci japanskog porijekla. Svi su ostali bez teksta u Perućici. Evo šta se desilo.",
    excerpt:
      "Anastasija putuje po svijetu već godinama. Bila je na Antarktiku. A onda je stigla u Bosnu i rekla nešto što nisam zaboravio: 'Ne mogu da vjerujem šta sve imate na tako malom prostoru.'",
    content: `
<p>Anastasija putuje po svijetu već godinama. Bila je na Antarktiku. Vidjela je stvari koje većina nas nikad neće. A onda je stigla u Bosnu i rekla nešto što nisam zaboravio: "Ne mogu da vjerujem šta sve imate na tako malom prostoru."</p>

<p>Sa njom su bila tri prijatelja iz Amerike — Alex, Marco i Lin, japanskog porijekla. Četvero potpuno različitih ljudi, sa iskustvima iz cijeloga svijeta. I svi su ostali bez teksta na istom mjestu — ispred Skakavca.</p>

<h2>Kada počuješ vodopad prije nego ga vidiš</h2>

<p><a href="/vodici/prasuma-perucica-sta-treba-znati" class="text-emerald-400 hover:text-emerald-300 underline">Perućica</a> te ne udari odmah. Ulazi se polako, kroz šumu koja postaje sve gušća, stabla sve viša, svjetlost sve rjeđa. A onda počneš čuti zvuk. Tiho, pa sve glasnije.</p>

<p>Alex je bio prvi koji je stao. "Ovo zvuči ludo" — rekao je, još uvijek kroz šumu, prije nego smo izašli na čistinu.</p>

<p>Taj dan je Skakavac bio u punom sjaju. Zima je ostavila dosta snijega, pritoci nabujali, i 75 metara vode padalo je s punom snagom. Prskanje se osjećalo na tri metra udaljenosti, vjetar od vodopada nosio je sitne kapljice i hladnoću koja para kožu.</p>

<p>Marco i Lin su odmah krenuli prema njemu. Htjeli su se kupati. Na tri metra od njega — zaustavili su se, nasmijali i odustali. Temperatura vode i vjetar nije ostavljao nikakvu drugu opciju. Što je vjerovatno i dobro.</p>

<h2>Prašuma koja nikad nije dotaknuta</h2>

<p>Japanci imaju poseban odnos prema prirodi i drevnosti. Kad smo im na putu kroz Perućicu pričali o stablu starom 300 godina koje stoji na nekoliko metara od nas, i o stablu pored njega koje je palo ko zna kada i polako se vraća u zemlju — Alex, Marco i Lin su prestali hodati.</p>

<p>Stali su. Gledali. Bila je tišina koju u gradu nikad ne čuješ.</p>

<p>"Dakle ovo niko nije dirao?" — pitao je Lin.</p>

<p>"Niko. Ni jedna ljudska ruka."</p>

<p>Ostali su zatečeni. U Japanu postoje drevne šume, ali većinom su upravljane, čuvane, dotjerivane. Prašuma koja živi i umire po sopstvenim pravilima — to je nešto drugo. To ih je ostavilo bez teksta više od samog vodopada.</p>

<h2>Anastasija i loši putevi</h2>

<p>Na jednom od naših puteva — a naši putevi su ono što jesu — Anastasija je gledala kroz prozor i rekla: "Petar, stvarno ne mogu da vjerujem kako su ovi putevi loši."</p>

<p>Rekao sam joj: "Misliš da bi bila ovako divlja priroda da su putevi dobri?"</p>

<p>Nasmijala se. Razmislila. "U pravu si. Da su dobri putevi, oko nas bi sada bilo još 100 ljudi. Ovako smo sami."</p>

<p>Anastasija je obišla Antarktik. Vidjela je mjesta do kojih se ne stiže ni dobrim putevima. I rekla je da Bosna ima veliki potencijal — ali i da je nešto posebno upravo u toj nedostupnosti. Da je divljina divlja jer je niko ne posjeduje ni ne uređuje.</p>

<h2>Rafting Tarom — od Brstenovice</h2>

<p>Rafting smo radili od Brstenovice — tačke od koje kreće pravi rafting, ne ona skraćena varijanta od pola trase. Imam preko deset godina iskustva na Tari, na njoj sam naučio plivati i skakati "laste", i znam je dovoljno dobro da znam kada je sigurno ići od početka i kada nije.</p>

<p>Taj dio koji većina izbjegava — nije izbjegan slučajno. Brzaci su veći, voda brža, camac manje predvidljiv. Ali mi smo bili dobra ekipa, i Tara nas je nagradila.</p>

<p>Na jednom od velikih brzaka — camac se nakrenuo, val je udario, voda pljusnula unutra. Anastasija je pala na dno camca, zgrabila veslo, sjela nazad na mjesto.</p>

<p>I rekla, glasno, dok smo se svi smijali: "Ovo je jebeno dobro. Ovo je jebeno ludilo."</p>

<p>Savršeno opisano.</p>

<h2>Maglić — sljedeći put</h2>

<p>Htjeli su na Maglić. Bila je jaka zima, snijeg i led na stazi, i nismo se penjali — sigurnost je uvijek ispred ambicije. Kada zemlja nije sigurna, ne idemo gore bez obzira koliko je nebo lijepo.</p>

<p>Anastasija je rekla da se vraća sljedeće godine. Sa prijateljicom koja se "odušila slikama i video snimcima". Maglić je na listi.</p>

<p>Alex, Marco i Lin — ko zna. Ali Perućica ih je promijenila na načine koje nisam očekivao. Kad čovjek koji je odrastao u japanskoj kulturi poštovanja prema prirodi stane ispred prašume stare hiljadama godina i kaže "niko ovo nije dirao" — i u tišini shvati šta to znači — tada znaš da je tvoj kraj nešto posebno.</p>

<h2>Što se mene tiče</h2>

<p>Vodim ture godinama. Vidio sam reakcije stotina ljudi. Ali ova ekipa me podsjetila zašto radim ovo što radim.</p>

<p>Anastasija koja je bila na Antarktiku — i odušila se Bosnom. Alex koji je čuo Skakavac kroz šumu i rekao "ovo zvuči ludo". Lin koji je stao ispred drevnog stabla i pitao da li ga je neko ikad dirao.</p>

<p>Nisu došli ovdje jer je lako doći. Došli su jer je vrijedno.</p>

<p>I to je, na kraju, jedini turistički vodič koji ikad ima smisla.</p>
    `,
    author: "Petar & Nevena",
    date: "2026-05-23",
    image: "/images/tours/blog-trnovacko-perucica-rafting/japanci-na-trnovackom-jezeru.webp",
    imageAlt: "Gosti na Trnovačkom jezeru NP Sutjeska",
    tags: ["NP Sutjeska", "Perućica", "Trnovačko jezero", "Zelengora", "rafting"],
    images: [
      { src: "/images/tours/blog-trnovacko-perucica-rafting/ekipa-prasuma.webp", alt: "Ekipa u Prašumi Perućica" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/odmor-perucica.webp", alt: "Odmor u Perućici" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/japanci-na-trnovackom-jezeru.webp", alt: "Japanci na Trnovačkom jezeru" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/alex-na-trnovackom-jezeru.webp", alt: "Alex na Trnovačkom jezeru" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/ekipa-na-trnovackom.webp", alt: "Ekipa na Trnovačkom jezeru" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/trnovacko-u-maju.webp", alt: "Trnovačko jezero u maju" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/zelengora-gornje-bare.webp", alt: "Zelengora Gornje bare" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/gornje-bare-anastasija.webp", alt: "Anastasija na Gornjim barama" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/put-za-boric-anastasija.webp", alt: "Put za Borić" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/boric-anastasija-pogled.webp", alt: "Pogled sa Borića" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/vidikovac-bešikta.webp", alt: "Vidikovac Bešikta" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/skakavac-vodopad-pogled.webp", alt: "Vodopad Skakavac" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/boric-pogled-maglic-perucica.webp", alt: "Pogled sa Borića na Maglić i Perućicu" },
      { src: "/images/tours/blog-trnovacko-perucica-rafting/pored-puta-za-tjentiste.webp", alt: "Pored puta za Tjentište" },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const s = decodeURIComponent(slug).trim().toLowerCase();
  return blogPosts.find((post) => post.slug.trim().toLowerCase() === s);
}
