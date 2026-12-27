import type { Place } from "@/types/place";

/**
 * The 8 iconic destinations featured in Discover Jordan,
 * with cover images hosted on Cloudflare R2.
 */
export const places: Place[] = [
  {
    slug: "petra",
    name: "Petra",
    governorate: "Ma'an",
    shortDescription:
      "Walk through the narrow Siq to the rose-red city carved into sandstone cliffs by the Nabataeans over 2,000 years ago.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/Al-khazneh.jpg",
    coverImageAlt: "The Treasury (Al-Khazneh) carved into rose-red rock at Petra",
    coordinates: { lat: 30.3285, lng: 35.4444 },
        description:
      "Petra, the capital of the Nabataean Kingdom, is one of the New Seven Wonders of the World. Entered through the Siq, a narrow canyon over a kilometre long, the city reveals the Treasury (Al-Khazneh), the Monastery (Ad-Deir), royal tombs and a Roman-era theatre, all carved directly into the rock.",
    story: [
      "Petra was the capital of the Nabataeans, an Arab people who prospered by controlling the ancient incense and spice trade routes. More than two thousand years ago, they carved an entire city directly into the rose-red sandstone cliffs of southern Jordan.",
      "The journey begins through the Siq, a narrow canyon winding for over a kilometre between dramatic rock walls. At its end, the Treasury, known locally as Al-Khazneh, suddenly appears in the sunlight with its grand columns sculpted into the mountain.",
      "Beyond the Treasury, the valley opens onto royal tombs, a colonnaded street, ingenious water channels and a rock-cut theatre. A climb of around eight hundred steps leads high into the hills to the Monastery, or Ad-Deir, one of Petra's largest monuments.",
      "Inscribed as a UNESCO World Heritage Site in 1985, Petra was named one of the New Seven Wonders of the World in 2007. On selected evenings, Petra by Night illuminates the Siq and the Treasury with hundreds of flickering candles.",
    ],
    gallery: [
      
      "/images/petra/petra-treasury.webp",
      "/images/petra/petra-siq.webp",
       "/images/petra/petra-treasury-night.webp",
       "/images/petra/petra-theater.webp",
       "/images/petra/petra-church.webp",
       "/images/petra/petra-archaelogical.webp",
      
    ],
    youtubeId: "YKk-JGeU_yY",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798313663613!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREVxN1daMkFF!2m2!1d30.32845441867348!2d35.44436223716296!3f205.06568376636807!4f33.093811342104615!5f0.7820865974627469",
  },
  {
    slug: "jerash",
    name: "Jerash",
    governorate: "Jerash",
    shortDescription:
      "Stroll colonnaded streets, grand temples and theatres in one of the best-preserved Roman provincial cities in the world.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/Jerash.webp",
    coverImageAlt: "The Oval Plaza and colonnade of ancient Jerash",
    coordinates: { lat: 32.2747, lng: 35.8961 },
    description:
  "Jerash is one of the best-preserved Greco-Roman cities in the world, about 48 km north of Amman. Walk the Cardo Maximus colonnaded street, the Oval Plaza, the Temple of Zeus and the South Theatre.",
    story: [
      "Jerash, known in Roman times as Gerasa, lies about forty-eight kilometres north of Amman and is one of the best-preserved Roman provincial cities in the world. Visitors enter through Hadrian's Arch, built in 129 AD alongside a grand hippodrome that once hosted chariot races.",
      "At the heart of the city, the famous Oval Plaza is framed by sweeping Ionic columns that open onto the Cardo Maximus. The original stone blocks along this colonnaded avenue still bear deep grooves worn by ancient chariot wheels.",
      "High above the streets rise the Temple of Zeus and the Temple of Artemis, while the South Theatre still carries a soft whisper from its stage to the top row. Ornate public fountains and colourful Byzantine church mosaics reveal centuries of vibrant city life.",
      "Every summer, the Jerash Festival of Culture and Arts brings music, poetry and dance back to its ancient theatres and plazas. Today, Jerash stands as a living bridge between classical antiquity and modern Jordanian culture.",
    ],
gallery: [
  "/images/jerash/jerash-arch-of-hadrian.webp",
  "/images/jerash/jerash-cardo.webp",
  "/images/jerash/jerash-nymphaeum.webp",
  "/images/jerash/jerash-mosaic.webp",
  "/images/jerash/jerash-theatre.webp",
  "/images/jerash/jerash-city.webp",
],
youtubeId: "kUzsWjxFPr4",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798311872139!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQzIycDI5VGc.!2m2!1d32.28119716225417!2d35.89255900045712!3f215.90653240748063!4f-3.178417146302877!5f0.7411270453531741",
  },
  {
    slug: "wadi-rum",
    name: "Wadi Rum",
    governorate: "Aqaba",
    shortDescription:
      "Explore the Valley of the Moon — red dunes, towering sandstone mountains and star-filled Bedouin nights in the desert.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/wadiRum.webp",
    coverImageAlt: "Red sand dunes and sandstone mountains in Wadi Rum",
    coordinates: { lat: 29.5764, lng: 35.4195 },
    description:
  "Wadi Rum is a protected desert landscape in southern Jordan, a UNESCO World Heritage site since 2011. Towering sandstone and granite mountains, red dunes and Bedouin camps make it ideal for jeep tours, hiking and stargazing.",
    story: [
      "Wadi Rum, often called the Valley of the Moon, is a vast protected desert wilderness in southern Jordan. Towering sandstone and granite mountains rise out of soft red dunes, creating a landscape that feels almost out of this world.",
      "Rock carvings and ancient inscriptions tucked along canyon walls record more than twelve thousand years of human presence across the valley. In 2011, UNESCO inscribed Wadi Rum as a World Heritage Site for both its natural grandeur and cultural heritage.",
      "Bedouin tribes have called Wadi Rum home for generations, welcoming travellers with cardamom coffee, sweet tea and traditional zarb cooked beneath the desert sand. Visitors explore natural rock arches and sweeping dunes by jeep, on camelback or on foot.",
      "Its dramatic red terrain has stood in for distant planets in several acclaimed science-fiction films. After sunset, far from city lights, the desert sky blazes with thousands of stars above peaceful Bedouin camps.",
    ],
gallery: [
  "/images/wadi-rum/wadi-rum-1.webp",
  "/images/wadi-rum/wadi-rum-2.webp",
  "/images/wadi-rum/wadi-rum-3.webp",
  "/images/wadi-rum/wadi-rum-4.webp",
  "/images/wadi-rum/wadi-rum-5.webp",
  "/images/wadi-rum/wadi-rum-6.webp",

],
youtubeId: "rJ3GD_T1JE8",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798313412144!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ2tfYy0xUFE.!2m2!1d29.53467003160336!2d35.40791000569853!3f7.293838627528874!4f10.327315962725308!5f0.4000000000000002",
  },
  {
    slug: "dead-sea",
    name: "Dead Sea",
    governorate: "Balqa & Madaba",
    shortDescription:
      "Float effortlessly in mineral-rich waters at the lowest point on Earth, framed by golden cliffs and healing black mud.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/Dead-Sea.webp",
    coverImageAlt: "Salt formations along the calm shore of the Dead Sea",
    coordinates: { lat: 31.559, lng: 35.4732 },
    description:
  "The Dead Sea shore is the lowest point on land, around 430 metres below sea level. Its water is roughly ten times saltier than the ocean, so swimmers float effortlessly, and its mineral-rich mud is famous for skin care.",
    story: [
      "The Dead Sea sits at the lowest point on dry land, more than four hundred and thirty metres below sea level in the Jordan Rift Valley. Golden cliffs and quiet desert hills frame its mirror-like turquoise waters.",
      "Because its water is nearly ten times saltier than the ocean, swimmers float effortlessly on the surface without even trying. This intense salinity prevents fish and marine plants from surviving, giving the lake its famous name.",
      "For millennia, travellers from Cleopatra's era to modern times have prized the Dead Sea's mineral-rich black mud and warm sunlit air for natural wellness. Just north of the shore lies Bethany Beyond the Jordan, a UNESCO-listed pilgrimage site steeped in ancient history.",
      "With water levels dropping by roughly a metre each year, preserving this rare natural wonder has become an urgent priority. Watching the evening sun melt across its calm, salt-crusted shoreline remains an unforgettable Jordanian experience.",
    ],
gallery: [
  "/images/dead-sea/dead-sea-1.webp",
  "/images/dead-sea/dead-sea-2.webp",
  "/images/dead-sea/dead-sea-3.webp",
  "/images/dead-sea/dead-sea-4.webp",
  "/images/dead-sea/dead-sea-5.webp",
  "/images/dead-sea/dead-sea-6.webp",

],
youtubeId: "gJwfWsvzKmw",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798312599861!6m8!1m7!1sj34nMKJMp3nnw6CYfqmQrw!2m2!1d31.67823020874371!2d35.57633763413831!3f233.2425346264955!4f6.156615466745734!5f0.7820865974627469",
  },
  {
    slug: "ajloun",
    name: "Ajloun",
    governorate: "Ajloun",
    shortDescription:
      "Discover the 12th-century Ajloun Castle crowning green hills of oak and pine forest in Jordan's lush, cool north.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/ajloun.webp",
    coverImageAlt: "Ajloun Castle overlooking forested hills",
    coordinates: { lat: 32.3255, lng: 35.7272 },
    description:
  "Ajloun Castle was built in the 1180s by a general of Saladin to guard the region against the Crusaders. It overlooks the oak and pine forests of the Ajloun hills, one of the greenest areas of Jordan.",
    story: [
      "Set among rolling hills in northern Jordan, Ajloun offers cool mountain air and thick Mediterranean forests of oak, pine and wild pistachio. Its lush green valleys provide a refreshing contrast to Jordan's southern deserts.",
      "Crowning a high ridge above the valley stands Ajloun Castle, known in Arabic as Qal'at Ar-Rabad. Built in the 1180s by Izz al-Din Usama, one of Saladin's commanders, the fortress protected vital trade routes and iron mines against Crusader advances.",
      "From its lofty watchtowers, defenders monitored the Jordan Valley and relayed messages by beacon fires and carrier pigeons between Damascus and Cairo. Visitors today wander through stone-vaulted halls, dry moats, arrow slits and winding staircases.",
      "Close by, the Ajloun Forest Reserve shelters roe deer, wildflowers and scenic hiking trails connecting traditional hillside villages. Local families welcome guests with homemade olive oil soap, orchard fruits and warm rural hospitality.",
    ],
gallery: [
  "/images/ajloun/ajloun-1.webp",
  "/images/ajloun/ajloun-2.webp",
  "/images/ajloun/ajloun-3.webp",
  "/images/ajloun/ajloun-4.webp",
  "/images/ajloun/ajloun-5.webp",
  "/images/ajloun/ajloun-6.webp",
],
youtubeId: "sOuxXmZ81Hc",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798313055496!6m8!1m7!1sGbCgQlmHVQgAAAQfDjrsOA!2m2!1d32.32511183201393!2d35.72764600949359!3f220.26801331682424!4f-5.231311811297246!5f0.4000000000000002",
  },
  {
    slug: "umm-qais",
    name: "Umm Qais",
    governorate: "Irbid",
    shortDescription:
      "Admire the black-basalt ruins of ancient Jadara, with sweeping views over the Sea of Galilee and the Jordan Valley.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/Umm-Qais-Jordan.webp",
    coverImageAlt: "Basalt columns of ancient Jadara at Umm Qais",
    coordinates: { lat: 32.6556, lng: 35.687 },
    description:
  "Umm Qais is the site of ancient Jadara, a city of the Decapolis built from black basalt. Visitors explore its theatre and colonnaded street, with wide views over the Sea of Galilee, the Golan Heights and the Jordan Valley.",
    story: [
      "Perched on a scenic ridge in Jordan's far north-west, Umm Qais rises over the ruins of ancient Jadara, a celebrated Greco-Roman city of the Decapolis. In classical antiquity, Jadara flourished as a vibrant crossroads of poets, scholars and philosophers.",
      "Unlike most Roman sites carved from pale limestone, much of Jadara was built from dark volcanic basalt that gives its columns, baths and paved streets a dramatic character. Visitors can still sit inside the remarkably intact basalt West Theatre, which once held around three thousand spectators.",
      "From the terrace edge, one of the widest panoramas in the Middle East stretches simultaneously across the Jordan Valley, the Sea of Galilee and the Golan Heights. In spring, green hillsides carpeted with wildflowers frame the dark stone ruins.",
      "Beside the classical site stands the restored late-Ottoman stone village of Umm Qais, complete with vaulted courtyards and a heritage museum. Staying until late afternoon rewards travellers with golden sunset views over the valley below.",
    ],
gallery: [
  "/images/umm-qais/umm-qais-1.webp",
  "/images/umm-qais/umm-qais-2.webp",
  "/images/umm-qais/umm-qais-3.webp",
  "/images/umm-qais/umm-qais-4.webp",
  "/images/umm-qais/umm-qais-5.webp",
  "/images/umm-qais/umm-qais-6.webp",
],
youtubeId: "l1AvSQNZrK4",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798313571809!6m8!1m7!1sndZA9n8KSbwTnuht1-5CuA!2m2!1d32.65637869125388!2d35.67763492467414!3f92.24134605294958!4f4.4083907890900775!5f0.7820865974627469",
  },
  {
    slug: "as-salt",
    name: "As-Salt",
    governorate: "Balqa",
    shortDescription:
      "Wander golden limestone lanes and Ottoman-era mansions in a UNESCO-listed city celebrated for tolerance and hospitality.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/As%20Salt.webp",
    coverImageAlt: "Golden limestone houses stacked on the hills of As-Salt",
    coordinates: { lat: 32.0392, lng: 35.7272 },
    description:
  "As-Salt is a hillside city of golden limestone buildings from the late Ottoman period, inscribed on the UNESCO World Heritage List in 2021 as a place of tolerance and urban hospitality. Its stepped lanes and old market are best explored on foot.",
    story: [
      "As-Salt is a historic town tucked into three steep hills about thirty kilometres north-west of Amman. Clusters of golden-yellow limestone homes and arched stairways climb the slopes, glowing richly in the afternoon light.",
      "During the late nineteenth and early twentieth centuries, As-Salt thrived as a regional administrative and trading centre linking merchants across the Levant. Master stonemasons crafted grand family mansions adorned with tall arched windows, carved facades and painted ceilings.",
      "In 2021, UNESCO inscribed As-Salt on the World Heritage List as a living model of tolerance and urban hospitality. Muslim and Christian neighbours have shared courtyards, schools, markets and daily traditions here in harmony for generations.",
      "Today, As-Salt is best discovered on foot along historic Hammam Street, past spice shops, traditional bakeries and welcoming cafés. The Historic Old Salt Museum inside the Abu Jaber Mansion brings the city's architectural and social story vividly to life.",
    ],
gallery: [
  "/images/as-salt/as-salt-1.webp",
  "/images/as-salt/as-salt-2.webp",
  "/images/as-salt/as-salt-3.webp",
  "/images/as-salt/as-salt-4.webp",
  "/images/as-salt/as-salt-5.webp",
  "/images/as-salt/as-salt-6.webp",
],
youtubeId: "k8uOgJwmgps",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798312853072!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRGg1OGY3S2c.!2m2!1d32.0382095678498!2d35.72908805723254!3f181.22142869785444!4f7.327275618384377!5f0.7820865974627469",
  },
  {
    slug: "amman",
    name: "Amman",
    governorate: "Amman",
    shortDescription:
      "Experience Jordan's vibrant capital, where the ancient Citadel and Roman Theatre meet buzzing souks and modern cafés.",
    coverImage:
      "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/romisches-theater-amman.webp",
    coverImageAlt: "The Roman Theatre in downtown Amman",
    coordinates: { lat: 31.9539, lng: 35.9106 },
    description:
  "Amman, Jordan's capital, was built on seven hills and layers ancient and modern life. The Citadel, with the Temple of Hercules and the Umayyad Palace, and the 2nd-century Roman Theatre sit above a downtown of souks, cafés and Rainbow Street.",
    story: [
      "Amman, Jordan's bustling capital, began on seven hills and ranks among the oldest continuously inhabited cities on Earth. Known as Rabbath Ammon in the Iron Age and later as Philadelphia in the Roman Decapolis, the city carries thousands of years of layered history.",
      "Overlooking the heart of the city stands the Amman Citadel, where the towering columns of the Temple of Hercules meet the carved domes of the Umayyad Palace. Directly below sits the second-century Roman Theatre, carved into the hillside for six thousand spectators and still hosting cultural events today.",
      "Around the theatre beats Al-Balad, Amman's lively downtown of aromatic spice markets, gold souks and historic street-side falafel shops. Visitors gather in small alleyways for cups of mint tea and warm plates of golden kunafa.",
      "Up on the surrounding hills, tree-lined neighbourhoods like Jabal Amman, Rainbow Street and Jabal Al-Weibdeh blend heritage stone houses with independent art galleries, bookshops and rooftop cafés. Together, ancient ruins and modern creativity make Amman an unforgettable gateway to Jordan.",
    ],
gallery: [
  "/images/amman/amman-1.webp",
  "/images/amman/amman-2.webp",
  "/images/amman/amman-3.webp",
  "/images/amman/amman-4.webp",
  "/images/amman/amman-5.webp",
  "/images/amman/amman-6.webp",

],
youtubeId: "fyeN5Pm8fuA",
    streetViewUrl:
      "https://www.google.com/maps/embed?pb=!4v1798313736714!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREVzcmpFMmdF!2m2!1d31.95153397237788!2d35.9393270286747!3f142.01371072265718!4f2.305300024394029!5f0.7820865974627469",
  },
];

/** Look up a destination by slug (used by `/places/[slug]` later). */
export function getPlaceBySlug(slug: string): Place | undefined {
  return places.find((place) => place.slug === slug);
}

/** Build the canonical detail-page path for a destination. */
export function getPlaceHref(slug: string): string {
  return `/places/${slug}`;
}
