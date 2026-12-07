/** Hajj & Umrah programmes. Dates, hotels and price are confirmed in each quotation. */
export interface PilgrimagePlan {
  slug: string;
  name: string;
  kind: "Umrah" | "Hajj";
  summary: string;
  image: { src: string; alt: string };
  duration: string;
  stay: string;
  hotels: string;
  included: string[];
  notIncluded: string[];
  journey: { title: string; text: string }[];
}

const UMRAH_INCLUDED = [
  "Return flights from Paris",
  "Umrah visa assistance",
  "Hotel accommodation in Makkah and Madinah",
  "Airport and intercity transfers",
  "Guidance on the Umrah rites before departure",
];

const UMRAH_NOT_INCLUDED = [
  "Meals, unless stated in your quotation",
  "Vaccinations and medical certificate",
  "Personal expenses and extra baggage",
  "Sacrifice (hady), where it applies",
];

const UMRAH_RITES = {
  title: "Umrah",
  text: "Enter ihram at the miqat, perform tawaf around the Kaaba and sa’i between Safa and Marwa, then shorten or shave the hair.",
};

export const PILGRIMAGE_PLANS: PilgrimagePlan[] = [
  {
    slug: "umrah-essential",
    name: "Umrah Essential",
    kind: "Umrah",
    summary: "A focused first Umrah with comfortable, practical hotels.",
    image: { src: "/assets/photos/hajj/tawaf.jpg", alt: "Pilgrims performing tawaf around the Kaaba at night" },
    duration: "10 days",
    stay: "5 nights Makkah, 4 nights Madinah",
    hotels: "3-star, shuttle or walking distance",
    included: UMRAH_INCLUDED,
    notIncluded: UMRAH_NOT_INCLUDED,
    journey: [
      { title: "Paris to Jeddah", text: "Fly out, enter ihram before the miqat and transfer to Makkah." },
      UMRAH_RITES,
      { title: "Days in Makkah", text: "Prayers at Masjid al-Haram and time for your own worship." },
      { title: "Madinah", text: "Travel to Madinah, pray at Al-Masjid an-Nabawi and visit Quba mosque." },
      { title: "Return", text: "Transfer to the airport for your flight home." },
    ],
  },
  {
    slug: "umrah-comfort",
    name: "Umrah Comfort",
    kind: "Umrah",
    summary: "Longer in Makkah, in hotels closer to the Haram.",
    image: { src: "/assets/photos/hajj/umbrellas-twilight.jpg", alt: "The courtyard umbrellas and Green Dome of Al-Masjid an-Nabawi at twilight" },
    duration: "12 days",
    stay: "7 nights Makkah, 4 nights Madinah",
    hotels: "4-star, close to the Haram",
    included: [...UMRAH_INCLUDED, "Breakfast at the hotels", "Visit of the historic sites (ziyarah)"],
    notIncluded: UMRAH_NOT_INCLUDED,
    journey: [
      { title: "Paris to Jeddah", text: "Fly out, enter ihram before the miqat and transfer to Makkah." },
      UMRAH_RITES,
      { title: "Days in Makkah", text: "Prayers at Masjid al-Haram, with a ziyarah to Mina, Arafat and Jabal al-Nour." },
      { title: "Madinah", text: "Al-Masjid an-Nabawi, Quba mosque and the site of Uhud." },
      { title: "Return", text: "Transfer to the airport for your flight home." },
    ],
  },
  {
    slug: "umrah-ramadan",
    name: "Ramadan Umrah",
    kind: "Umrah",
    summary: "Umrah in Ramadan, with the last ten nights in Makkah.",
    image: { src: "/assets/photos/hajj/ramadan-twilight.jpg", alt: "Masjid al-Haram illuminated with golden lanterns on a Ramadan night" },
    duration: "15 days",
    stay: "4 nights Madinah, 10 nights Makkah",
    hotels: "Category chosen with you; book early",
    included: UMRAH_INCLUDED,
    notIncluded: UMRAH_NOT_INCLUDED,
    journey: [
      { title: "Paris to Madinah", text: "Fly out and settle near Al-Masjid an-Nabawi." },
      { title: "Days in Madinah", text: "Fasting, prayers and visits at a calm pace." },
      { title: "To Makkah", text: "Enter ihram at the miqat of Dhul Hulayfah and travel to Makkah." },
      UMRAH_RITES,
      { title: "Last ten nights", text: "Night prayers at Masjid al-Haram, then return after Ramadan." },
    ],
  },
  {
    slug: "hajj",
    name: "Hajj",
    kind: "Hajj",
    summary: "Help with registration, documents and flights for the pilgrimage.",
    image: { src: "/assets/photos/hajj/mina.jpg", alt: "The tents of Mina lit at night" },
    duration: "About 2 to 3 weeks",
    stay: "Makkah, Mina, Arafat, Muzdalifah, Madinah",
    hotels: "Depends on the official package you select",
    included: [
      "Help with registration on Saudi Arabia’s official Nusuk Hajj platform",
      "Document and passport check",
      "Flight booking from Paris",
      "Preparation session on the rites",
    ],
    notIncluded: [
      "The Hajj package fee paid on the official platform",
      "Vaccinations and medical certificate",
      "Sacrifice (hady) and personal expenses",
    ],
    journey: [
      { title: "8 Dhul Hijjah", text: "Enter ihram and go to Mina." },
      { title: "9 Dhul Hijjah", text: "Stand at Arafat, then spend the night at Muzdalifah." },
      { title: "10 Dhul Hijjah", text: "Stone Jamrat al-Aqabah, offer the sacrifice, shave or shorten the hair and perform tawaf al-ifadah." },
      { title: "11 to 13 Dhul Hijjah", text: "Stay in Mina and stone the three Jamarat." },
      { title: "Farewell", text: "Perform the farewell tawaf before leaving Makkah." },
    ],
  },
];

export const PILGRIM_DOCUMENTS = [
  "Passport valid at least 6 months, with blank pages",
  "French residence permit, if you are not an EU citizen",
  "Recent passport photos on a white background",
  "Meningococcal ACWY vaccination certificate, and any other the season requires",
];
