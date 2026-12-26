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
  "Umm Qais is the site of ancient Gadara, a city of the Decapolis built from black basalt. Visitors explore its theatre and colonnaded street, with wide views over the Sea of Galilee, the Golan Heights and the Jordan Valley.",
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
