/**
 * Content for destinations, packages, gallery, testimonials and FAQs.
 * Photos are free Unsplash images used as placeholders until Blessup Holidays supplies its own.
 */

export const img = (id: string, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  heroHouseboat: img("1595815771614-ade9d652a65d", 2400),
  dalBoats: img("1715457573748-8e8a70b2c1be"),
  dalIsland: img("1564329494258-3f72215ba175"),
  shikaraMountain: img("1600845747913-e33543f94892"),
  shikaraLeaves: img("1641910389345-5a30d4c01d90"),
  smallBoat: img("1695667937079-b59c63660cfc"),
  lakeHouses: img("1614591276564-7b3e69347a48"),
  boatman: img("1674108438393-7c3160409eff"),
  floatingVillage: img("1768147765107-5eef8e032a62"),
  canal: img("1761387829550-d4b6af443008"),
  houseboatReflection: img("1780036782018-2d49f377d8b2"),
  shikaraFleet: img("1707381076957-ec19b90e9cbe"),
  floatingMarket: img("1564327287902-0ccf559d839e"),
  shikaraClose: img("1662887957904-201296e951cb"),
  gulmargLift: img("1651509094074-e8acaeb84d8f"),
  gondola: img("1568889753852-196c487a536e"),
  snowboard: img("1637558929744-024c00b06075"),
  gulmargForest: img("1621232082074-1a7750ecc557"),
  gulmargFlowers: img("1631693558359-f7afa9e8e883"),
  horsesMountain: img("1666545380922-1296a4ac9521"),
  snowField: img("1620293967466-36d1a62e353d"),
  pahalgamMeadow: img("1701957494338-95527b753a7f"),
  pahalgamCliff: img("1668173443752-bdec2fbb3c79"),
  pahalgamHouse: img("1646204892016-711ed35535ec"),
  pahalgamCottage: img("1609412489711-2f037d8f4c77"),
  pahalgamRiver: img("1666688449550-26a765798090"),
  pahalgamForest: img("1641593758596-39b200b51e8d"),
  sheep: img("1636000412010-0df8743754a2"),
  sonamargPeaks: img("1623996243194-fd281057d568"),
  sonamargHorse: img("1696679492831-a7686ea301b3"),
  sonamargTrail: img("1674108886859-3f968080f012"),
  sonamargRiver: img("1688562167973-18d8b64624d1"),
  sonamargRiders: img("1643449415972-87d4cfe882a1"),
  sonamargField: img("1716447340468-5521e4746230"),
  snowRocks: img("1726828628576-c9b4f3ba231d"),
  horseSnowPeak: img("1598091383021-15ddea10925d"),
  flowerField: img("1566837497312-7be7830ae9b1"),
};

export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  altitude: string;
  bestTime: string;
};

export const destinations: Destination[] = [
  {
    slug: "srinagar",
    name: "Srinagar",
    tagline: "The Venice of the East",
    description:
      "Glide across Dal Lake on a shikara at sunrise, sleep in a carved cedar houseboat and wander the Mughal gardens of Nishat and Shalimar.",
    image: photos.dalBoats,
    altitude: "1,585 m",
    bestTime: "Mar – Oct",
  },
  {
    slug: "gulmarg",
    name: "Gulmarg",
    tagline: "Meadow of Flowers",
    description:
      "Ride one of the world's highest cable cars, ski powder slopes in winter and walk through flower-carpeted meadows in summer.",
    image: photos.gulmargLift,
    altitude: "2,650 m",
    bestTime: "Dec – Mar · May – Sep",
  },
  {
    slug: "pahalgam",
    name: "Pahalgam",
    tagline: "Valley of Shepherds",
    description:
      "Pine forests, the roaring Lidder river and the postcard valleys of Aru, Betaab and Chandanwari.",
    image: photos.pahalgamMeadow,
    altitude: "2,740 m",
    bestTime: "Apr – Oct",
  },
  {
    slug: "sonamarg",
    name: "Sonamarg",
    tagline: "Meadow of Gold",
    description:
      "Gateway to the Thajiwas glacier — pony rides, alpine streams and snow peaks that glow gold at sunset.",
    image: photos.sonamargPeaks,
    altitude: "2,800 m",
    bestTime: "Apr – Oct",
  },
  {
    slug: "doodhpathri",
    name: "Doodhpathri",
    tagline: "Valley of Milk",
    description:
      "An untouched bowl of green meadows and milk-white streams, perfect for slow picnics far from the crowds.",
    image: photos.horseSnowPeak,
    altitude: "2,730 m",
    bestTime: "May – Oct",
  },
  {
    slug: "gurez",
    name: "Gurez",
    tagline: "Kashmir's Hidden Valley",
    description:
      "Wooden villages, the turquoise Kishanganga river and the pyramid-shaped Habba Khatoon peak — offbeat Kashmir at its best.",
    image: photos.sonamargRiver,
    altitude: "2,400 m",
    bestTime: "Jun – Sep",
  },
];

export type ItineraryDay = { title: string; detail: string };

export type TourPackage = {
  slug: string;
  title: string;
  duration: string;
  nights: number;
  category: "Honeymoon" | "Family" | "Adventure" | "Winter" | "Offbeat" | "Classic";
  tag?: string;
  image: string;
  gallery: string[];
  route: string[];
  summary: string;
  bestFor: string;
  season: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
};

const commonInclusions = [
  "Hotel / houseboat stay with breakfast & dinner",
  "Private cab for all transfers & sightseeing",
  "Airport pick-up and drop at Srinagar",
  "Shikara ride on Dal Lake",
  "24×7 on-trip support from our local team",
];

const commonExclusions = [
  "Flights / train tickets",
  "Gondola tickets, pony rides & local union cabs",
  "Entry fees, lunch and personal expenses",
  "Anything not mentioned in inclusions",
];

export const packages: TourPackage[] = [
  {
    slug: "kashmir-paradise-escape",
    title: "Kashmir Paradise Escape",
    duration: "4 Nights / 5 Days",
    nights: 4,
    category: "Classic",
    tag: "Bestseller",
    image: photos.shikaraMountain,
    gallery: [photos.dalIsland, photos.gondola, photos.pahalgamMeadow],
    route: ["Srinagar", "Gulmarg", "Pahalgam"],
    summary:
      "The perfect first taste of Kashmir — a night on a houseboat, the Gulmarg gondola and the pine valleys of Pahalgam.",
    bestFor: "First-time visitors & couples",
    season: "All year",
    highlights: [
      "Night stay on a heritage houseboat",
      "Sunset shikara ride on Dal Lake",
      "Gulmarg Gondola (Phase 1 & 2)",
      "Betaab & Aru valley in Pahalgam",
      "Mughal Gardens – Nishat & Shalimar",
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    itinerary: [
      { title: "Arrive in Srinagar · Houseboat check-in", detail: "Our team welcomes you at Srinagar airport and transfers you to a deluxe houseboat. Evening shikara ride to see the floating markets and lotus gardens." },
      { title: "Srinagar → Gulmarg", detail: "Drive through apple orchards to Gulmarg. Take the gondola up to Kongdoori and Apharwat for snow views. Overnight in Gulmarg." },
      { title: "Gulmarg → Pahalgam", detail: "Scenic drive to Pahalgam via the saffron fields of Pampore and Awantipora ruins. Evening walk by the Lidder river." },
      { title: "Pahalgam valleys", detail: "Explore Betaab Valley, Aru Valley and Chandanwari by local cab. Return to Srinagar and visit the Mughal Gardens." },
      { title: "Departure", detail: "Breakfast, last-minute shopping for pashmina and dry fruits, then drop at Srinagar airport." },
    ],
  },
  {
    slug: "heavenly-kashmir-honeymoon",
    title: "Heavenly Kashmir Honeymoon",
    duration: "5 Nights / 6 Days",
    nights: 5,
    category: "Honeymoon",
    tag: "Couples' favourite",
    image: photos.houseboatReflection,
    gallery: [photos.shikaraLeaves, photos.gulmargFlowers, photos.sonamargField],
    route: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    summary:
      "Candle-lit houseboat dinners, flower-decked rooms and private shikara rides — Kashmir at its most romantic.",
    bestFor: "Newly-weds & anniversaries",
    season: "Mar – Nov",
    highlights: [
      "Flower bed decoration & honeymoon cake",
      "Private candle-light dinner",
      "Kashmiri traditional dress photoshoot",
      "Thajiwas glacier, Sonamarg",
      "Romantic sunset shikara ride",
    ],
    inclusions: [...commonInclusions, "Honeymoon cake, flower decoration & candle-light dinner"],
    exclusions: commonExclusions,
    itinerary: [
      { title: "Welcome to Srinagar", detail: "Airport pick-up, check-in to a flower-decorated houseboat and a private sunset shikara ride." },
      { title: "Sonamarg day trip", detail: "Drive along the Sindh river to Sonamarg. Pony ride to the Thajiwas glacier. Return to Srinagar." },
      { title: "Srinagar → Gulmarg", detail: "Gondola ride, snow activities and a cosy evening by the fireplace in Gulmarg." },
      { title: "Gulmarg → Pahalgam", detail: "Drive to Pahalgam with a stop at the saffron fields. Candle-light dinner at the resort." },
      { title: "Pahalgam valleys", detail: "Betaab, Aru and Chandanwari valleys. Kashmiri dress photoshoot in the meadows." },
      { title: "Departure", detail: "Breakfast and drop at Srinagar airport with memories for a lifetime." },
    ],
  },
  {
    slug: "complete-kashmir-explorer",
    title: "Complete Kashmir Explorer",
    duration: "6 Nights / 7 Days",
    nights: 6,
    category: "Family",
    tag: "Most complete",
    image: photos.sonamargRiders,
    gallery: [photos.lakeHouses, photos.horseSnowPeak, photos.pahalgamRiver],
    route: ["Srinagar", "Sonamarg", "Gulmarg", "Pahalgam", "Doodhpathri"],
    summary:
      "Every icon of the valley in one relaxed journey — lakes, glaciers, meadows and the hidden Doodhpathri.",
    bestFor: "Families & groups",
    season: "Apr – Oct",
    highlights: [
      "5 destinations in one trip",
      "Doodhpathri meadow picnic",
      "Thajiwas glacier pony ride",
      "Gondola in Gulmarg",
      "Houseboat + hotel stays",
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    itinerary: [
      { title: "Arrive Srinagar", detail: "Airport pick-up, hotel check-in and evening shikara ride on Dal Lake." },
      { title: "Srinagar local", detail: "Mughal Gardens, Shankaracharya temple, Hazratbal shrine and the old city bazaars." },
      { title: "Sonamarg excursion", detail: "Full day at Sonamarg with optional pony ride to the glacier." },
      { title: "Gulmarg", detail: "Drive to Gulmarg, gondola ride and meadow walks. Overnight in Gulmarg." },
      { title: "Doodhpathri day trip", detail: "Picnic by the milky streams of Doodhpathri, a quiet meadow few travellers see." },
      { title: "Pahalgam", detail: "Drive to Pahalgam and explore Betaab and Aru valleys." },
      { title: "Departure", detail: "Return to Srinagar airport for your onward journey." },
    ],
  },
  {
    slug: "winter-wonderland-gulmarg",
    title: "Winter Wonderland Gulmarg",
    duration: "3 Nights / 4 Days",
    nights: 3,
    category: "Winter",
    tag: "Snow season",
    image: photos.snowField,
    gallery: [photos.gulmargLift, photos.snowboard, photos.snowRocks],
    route: ["Srinagar", "Gulmarg"],
    summary:
      "Fresh powder, frozen pines and the Apharwat gondola — the ultimate Kashmir snow holiday.",
    bestFor: "Snow lovers & skiers",
    season: "Dec – Mar",
    highlights: [
      "Skiing & snowboarding sessions",
      "Gondola to Apharwat (3,980 m)",
      "Sledge rides on fresh snow",
      "Frozen Dal Lake views",
      "Heated rooms with kangri warmth",
    ],
    inclusions: [...commonInclusions.slice(0, 3), "Snow boots & jackets on rent arranged", "24×7 on-trip support from our local team"],
    exclusions: [...commonExclusions, "Ski instructor & equipment fees"],
    itinerary: [
      { title: "Arrive Srinagar", detail: "Pick-up and transfer to a heated houseboat. Evening kahwa and walk on the boulevard." },
      { title: "Srinagar → Gulmarg", detail: "Drive to snow-covered Gulmarg. Sledge rides and snow play in the afternoon." },
      { title: "Gulmarg snow day", detail: "Gondola to Apharwat, beginner skiing session and sunset over the Himalaya." },
      { title: "Departure", detail: "Return to Srinagar and drop at the airport." },
    ],
  },
  {
    slug: "tulip-spring-special",
    title: "Tulip Spring Special",
    duration: "4 Nights / 5 Days",
    nights: 4,
    category: "Classic",
    tag: "Spring only",
    image: photos.flowerField,
    gallery: [photos.gulmargFlowers, photos.pahalgamHouse, photos.dalBoats],
    route: ["Srinagar", "Gulmarg", "Pahalgam"],
    summary:
      "Time your trip with Asia's largest tulip garden, almond blossoms at Badamwari and snow still on the peaks.",
    bestFor: "Photographers & nature lovers",
    season: "Mar – Apr",
    highlights: [
      "Indira Gandhi Tulip Garden",
      "Almond blossom at Badamwari",
      "Spring snow in Gulmarg",
      "Lidder river walks, Pahalgam",
      "Houseboat stay on Dal Lake",
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    itinerary: [
      { title: "Arrive Srinagar", detail: "Pick-up and check-in. Evening shikara ride as the lake glows in spring light." },
      { title: "Tulip Garden & Mughal Gardens", detail: "Spend the morning among a million tulips, then Nishat, Shalimar and Badamwari." },
      { title: "Gulmarg", detail: "Day trip to Gulmarg with gondola ride and spring snow." },
      { title: "Pahalgam", detail: "Day trip to Pahalgam valleys with blossoms along the way." },
      { title: "Departure", detail: "Breakfast and airport drop." },
    ],
  },
  {
    slug: "offbeat-gurez-doodhpathri",
    title: "Offbeat Kashmir: Gurez & Doodhpathri",
    duration: "6 Nights / 7 Days",
    nights: 6,
    category: "Offbeat",
    tag: "Hidden gems",
    image: photos.sonamargRiver,
    gallery: [photos.pahalgamForest, photos.sheep, photos.canal],
    route: ["Srinagar", "Gurez", "Doodhpathri", "Yusmarg"],
    summary:
      "Leave the crowds behind for wooden villages on the Kishanganga, the Habba Khatoon peak and quiet shepherd meadows.",
    bestFor: "Explorers & repeat visitors",
    season: "Jun – Sep",
    highlights: [
      "Camping / homestay in Gurez valley",
      "Habba Khatoon peak & Kishanganga river",
      "Razdan Pass drive",
      "Doodhpathri & Yusmarg meadows",
      "Authentic Kashmiri wazwan dinner",
    ],
    inclusions: [...commonInclusions.slice(0, 2), "Gurez permits arranged", "Airport pick-up and drop at Srinagar", "24×7 on-trip support from our local team"],
    exclusions: commonExclusions,
    itinerary: [
      { title: "Arrive Srinagar", detail: "Airport pick-up, houseboat stay and evening shikara ride." },
      { title: "Srinagar → Gurez", detail: "A dramatic drive over Razdan Pass into the Gurez valley. Overnight homestay/camp." },
      { title: "Gurez valley", detail: "Explore Dawar village, Habba Khatoon peak and the banks of the Kishanganga." },
      { title: "Gurez → Srinagar", detail: "Return drive with stops at Wular Lake viewpoints." },
      { title: "Doodhpathri", detail: "Full day in the meadows of Doodhpathri." },
      { title: "Yusmarg", detail: "Pine forests and the Nilnag lake trail at Yusmarg. Farewell wazwan dinner." },
      { title: "Departure", detail: "Drop at Srinagar airport." },
    ],
  },
  {
    slug: "family-kashmir-holiday",
    title: "Family Kashmir Holiday",
    duration: "5 Nights / 6 Days",
    nights: 5,
    category: "Family",
    image: photos.pahalgamCottage,
    gallery: [photos.sonamargHorse, photos.floatingMarket, photos.gulmargForest],
    route: ["Srinagar", "Pahalgam", "Gulmarg"],
    summary:
      "Kid-friendly pacing, comfortable family rooms and plenty of pony rides, snow play and lake time.",
    bestFor: "Families with kids & elders",
    season: "All year",
    highlights: [
      "Family rooms & relaxed pacing",
      "Pony rides & snow play",
      "Floating vegetable market (early morning)",
      "Pahalgam riverside stay",
      "Gondola ride in Gulmarg",
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    itinerary: [
      { title: "Arrive Srinagar", detail: "Pick-up and houseboat check-in. Easy evening shikara ride." },
      { title: "Srinagar sightseeing", detail: "Early floating market, Mughal Gardens and Chashme Shahi." },
      { title: "Srinagar → Pahalgam", detail: "Drive to Pahalgam and relax by the river." },
      { title: "Pahalgam valleys", detail: "Betaab & Aru valleys with pony rides for the kids." },
      { title: "Gulmarg", detail: "Gondola and snow play in Gulmarg, return to Srinagar." },
      { title: "Departure", detail: "Breakfast and airport drop." },
    ],
  },
];

export const categories = ["All", "Classic", "Honeymoon", "Family", "Winter", "Offbeat"] as const;

export type GalleryItem = { src: string; alt: string; group: "Lakes" | "Snow" | "Meadows" | "Culture"; tall?: boolean };

export const gallery: GalleryItem[] = [
  { src: photos.heroHouseboat, alt: "Houseboat on Dal Lake beneath snow peaks", group: "Lakes", tall: true },
  { src: photos.gondola, alt: "Red gondola cabin in Gulmarg", group: "Snow" },
  { src: photos.pahalgamMeadow, alt: "Green meadow in Pahalgam with mountains", group: "Meadows" },
  { src: photos.floatingMarket, alt: "Fruit seller on a shikara, Dal Lake", group: "Culture", tall: true },
  { src: photos.shikaraLeaves, alt: "Shikara among autumn chinar leaves", group: "Lakes" },
  { src: photos.snowboard, alt: "Snowboarding down a Gulmarg road", group: "Snow", tall: true },
  { src: photos.sonamargRiders, alt: "Pony riders on a Sonamarg hillside", group: "Meadows" },
  { src: photos.lakeHouses, alt: "Wooden houses by the water in Srinagar", group: "Culture" },
  { src: photos.canal, alt: "Boat on a calm canal with distant mountains", group: "Lakes", tall: true },
  { src: photos.snowRocks, alt: "Snow-covered mountain slope", group: "Snow" },
  { src: photos.sheep, alt: "Sheep grazing in a green valley", group: "Meadows", tall: true },
  { src: photos.shikaraFleet, alt: "Shikaras lined up on the lake", group: "Culture" },
  { src: photos.houseboatReflection, alt: "Traditional houseboat reflected on still water", group: "Lakes" },
  { src: photos.gulmargLift, alt: "Ski lift on a snowy Gulmarg slope", group: "Snow", tall: true },
  { src: photos.flowerField, alt: "Field of spring flowers in Kashmir", group: "Meadows" },
  { src: photos.boatman, alt: "Boatman in the middle of a Kashmir lake", group: "Culture", tall: true },
];

// TODO: replace with real reviews from Blessup Holidays travellers before launch.
export const testimonials = [
  { name: "Aarav & Meera", from: "Mumbai", trip: "Honeymoon Package", quote: "The houseboat was decorated with flowers when we arrived and our driver felt like family by day two. Every detail was taken care of." },
  { name: "Rohit Sharma", from: "Delhi", trip: "Complete Kashmir Explorer", quote: "We travelled with parents and kids. The pacing was perfect, rooms were clean and the team answered WhatsApp within minutes, every time." },
  { name: "Fatima Shaikh", from: "Hyderabad", trip: "Winter Wonderland", quote: "Gulmarg in fresh snow was magical. They arranged boots, jackets and a ski instructor without us having to ask twice." },
  { name: "Priya Nair", from: "Bengaluru", trip: "Tulip Spring Special", quote: "Timing the trip with the tulip garden was the best advice. Honest pricing and no hidden charges anywhere." },
  { name: "Karan & Simran", from: "Chandigarh", trip: "Paradise Escape", quote: "Short trip, but we saw everything we wanted. The sunset shikara ride is a memory we'll keep forever." },
  { name: "Ankit Verma", from: "Pune", trip: "Offbeat Gurez", quote: "Gurez was unreal. Permits, homestay, drive — all sorted by the team. Felt like travelling with local friends." },
];

export const faqs = [
  { q: "What is the best time to visit Kashmir?", a: "Kashmir is beautiful all year. March–April brings tulips and blossoms, May–September is ideal for green meadows and offbeat valleys, October–November for golden chinar trees, and December–February for snow in Gulmarg and Pahalgam." },
  { q: "Can I customise a package?", a: "Absolutely. Every package is a starting point — share your dates, budget and travel style on WhatsApp and we'll tailor the hotels, destinations and pace for you." },
  { q: "How do I book a trip with Blessup Holidays?", a: "Send us an enquiry on WhatsApp, call us or fill in the contact form. We'll share a detailed itinerary and quote, and confirm your booking once you're happy with the plan." },
  { q: "Is Kashmir safe for tourists and families?", a: "Yes. Thousands of families, couples and solo travellers visit every month. Our local team stays in touch throughout your trip and is available 24×7 on call and WhatsApp." },
  { q: "Do you arrange airport pick-up and cabs?", a: "Yes. All our packages include Srinagar airport pick-up and drop, plus a private cab with an experienced local driver for transfers and sightseeing." },
  { q: "Are houseboat stays included?", a: "Most of our packages include at least one night on a deluxe or premium houseboat on Dal or Nigeen Lake. Tell us if you'd like more nights on the water." },
];

export const stats = [
  { value: 6, suffix: "+", label: "Iconic destinations" },
  { value: 7, suffix: "", label: "Curated packages" },
  { value: 24, suffix: "×7", label: "On-trip support" },
  { value: 100, suffix: "%", label: "Customisable trips" },
];
