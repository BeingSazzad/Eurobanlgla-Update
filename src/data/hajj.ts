/**
 * Hajj & Umrah packages, departing Dhaka.
 * PRICES ARE DEMO FIGURES: replace them with the agency's real rates before launch.
 * Hajj 2027 dates come from press reports of the 21 July 2026 announcement.
 */
export interface PilgrimagePlan {
  slug: string;
  type: "Umrah" | "Hajj";
  name: string;
  /** Demo price per person */
  price: string;
  summary: string;
  image: { src: string; alt: string };
  duration: string;
  rooms: string;
  about: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  goodToKnow: string;
}

const UMRAH_NOT_INCLUDED = [
  "Personal expenses and shopping",
  "Lunch",
  "Travel insurance upgrade",
  "Room upgrade to double or triple",
  "Qurbani or extra ziyarah trips",
];

const UMRAH_GOOD_TO_KNOW =
  "Prices can change because flight and hotel prices change. We tell you the final price when you ask. Once we start your visa, you cannot get your deposit back. Ramadan trips cost more and fill up months early.";

const HAJJ_NOT_INCLUDED = [
  "Personal expenses and shopping",
  "Qurbani",
  "Meals not listed above",
  "Travel insurance upgrade",
  "Extra ziyarah trips",
];

const HAJJ_GOOD_TO_KNOW =
  "Hajj 2027 will be around 15 May 2027, depending on the moon. Flights from Bangladesh start on 8 April. The last date to register for 2027 was 26 September 2026. Ask us if there is still a seat, or register early for 2028. Prices can change.";

const umrahIncluded = (nights: number, rooms: string) => [
  "Return group air ticket from Dhaka",
  "Umrah visa and processing",
  `${nights} nights, ${rooms}`,
  "Breakfast and dinner daily",
  "All coach transfers and Makkah–Madinah leg",
  "Ziyarah tours in both cities",
  "Bangla-speaking guide throughout",
];

export const PILGRIMAGE_PLANS: PilgrimagePlan[] = [
  {
    slug: "umrah-essential",
    type: "Umrah",
    name: "Umrah Essential",
    price: "BDT 1,55,000",
    summary: "Our most-booked Umrah trip, in shared rooms a short walk from each Haram.",
    image: { src: "/assets/photos/hajj/tawaf-twilight.jpg", alt: "Pilgrims performing tawaf around the Holy Kaaba at twilight" },
    duration: "14 days",
    rooms: "4-bed shared",
    about:
      "Our most-booked Umrah trip: 14 days split between Madinah and Makkah, in shared four-bed rooms a short walk from each Haram. Group flights leave Dhaka together and a Bangla-speaking guide stays with the group from the airport to the final departure.",
    highlights: [
      "Group flights from Dhaka with Umrah visa",
      "Hotels in Makkah and Madinah near Haram",
      "Guided Tawaf, Sa’i and ziyarah",
    ],
    included: umrahIncluded(13, "4-bed shared rooms"),
    notIncluded: UMRAH_NOT_INCLUDED,
    goodToKnow: UMRAH_GOOD_TO_KNOW,
  },
  {
    slug: "umrah-comfort",
    type: "Umrah",
    name: "Umrah Comfort",
    price: "BDT 2,10,000",
    summary: "More privacy, in double or triple rooms closer to the Haram.",
    image: { src: "/assets/photos/hajj/umbrellas-twilight.jpg", alt: "The courtyard umbrellas and Green Dome of Al-Masjid an-Nabawi in the afternoon light" },
    duration: "12 days",
    rooms: "Double or triple",
    about:
      "A 12-day Umrah split between Madinah and Makkah, in double or triple rooms closer to each Haram. Group flights leave Dhaka together and a Bangla-speaking guide stays with the group throughout.",
    highlights: [
      "Group flights from Dhaka with Umrah visa",
      "Double or triple rooms closer to Haram",
      "Guided Tawaf, Sa’i and ziyarah",
    ],
    included: umrahIncluded(11, "double or triple rooms"),
    notIncluded: UMRAH_NOT_INCLUDED.filter((item) => !item.startsWith("Room upgrade")),
    goodToKnow: UMRAH_GOOD_TO_KNOW,
  },
  {
    slug: "umrah-ramadan",
    type: "Umrah",
    name: "Ramadan Umrah",
    price: "BDT 2,25,000",
    summary: "Umrah in the blessed month, with Madinah and Makkah.",
    image: { src: "/assets/photos/hajj/ramadan.jpg", alt: "Worshippers outside Masjid al-Haram on a Ramadan night" },
    duration: "15 days",
    rooms: "4-bed shared",
    about:
      "A 15-day Umrah during Ramadan, split between Madinah and Makkah, in shared four-bed rooms. Group flights leave Dhaka together and a Bangla-speaking guide stays with the group throughout.",
    highlights: [
      "Group flights from Dhaka with Umrah visa",
      "Ramadan nights at Masjid al-Haram",
      "Guided Tawaf, Sa’i and ziyarah",
    ],
    included: umrahIncluded(14, "4-bed shared rooms").map((item) =>
      item === "Breakfast and dinner daily" ? "Suhoor and iftar daily" : item
    ),
    notIncluded: UMRAH_NOT_INCLUDED,
    goodToKnow: UMRAH_GOOD_TO_KNOW,
  },
  {
    slug: "hajj-economy",
    type: "Hajj",
    name: "Hajj Economy",
    price: "BDT 5,25,000",
    summary: "The full pilgrimage at a lower price, in shared rooms further from the Haram.",
    image: { src: "/assets/photos/hajj/kaaba-dusk.jpg", alt: "The Holy Kaaba in Masjid al-Haram at dusk" },
    duration: "35–40 days",
    rooms: "Up to 8 per room",
    about:
      "A 35 to 40 day Hajj journey from Dhaka for pilgrims who want a lower price. Rooms are shared and further from the Haram, with transport to reach it. The Hajj rites take five to six days, from 8 to 12 or 13 Dhul-Hijjah, with a Bangla-speaking guide.",
    highlights: [
      "Help with registration and documents",
      "Shared rooms with transport to the Haram",
      "Guided rites with a Bangla-speaking guide",
    ],
    included: [
      "Return air ticket from Dhaka",
      "Hajj registration and visa processing",
      "Shared hotel in Makkah with transport to Masjid al-Haram",
      "Shared hotel in Madinah",
      "Meals in Mina and Arafat",
      "Transfers between the holy sites",
      "Bangla-speaking guide throughout",
    ],
    notIncluded: HAJJ_NOT_INCLUDED,
    goodToKnow: HAJJ_GOOD_TO_KNOW,
  },
  {
    slug: "hajj-standard",
    type: "Hajj",
    name: "Hajj Standard",
    price: "BDT 6,50,000",
    summary: "The full pilgrimage, with registration help and a Bangla-speaking guide.",
    image: { src: "/assets/photos/hajj/mina.jpg", alt: "Pilgrims gathered around the Holy Kaaba under a bright blue sky" },
    duration: "35–40 days",
    rooms: "Up to 6 per room",
    about:
      "A 35 to 40 day Hajj journey from Dhaka. The Hajj rites take five to six days, from 8 to 12 or 13 Dhul-Hijjah, in Mina, Arafat, Muzdalifah and Makkah. The rest of the stay is for worship in Makkah and Madinah, with a Bangla-speaking guide.",
    highlights: [
      "Help with registration and documents",
      "Mina and Arafat tents with transport",
      "Guided rites with a Bangla-speaking guide",
    ],
    included: [
      "Return air ticket from Dhaka",
      "Hajj registration and visa processing",
      "Hotels within 3 km of Masjid al-Haram",
      "Madinah hotel within 1 km of the Prophet’s Mosque",
      "Meals in Mina and Arafat",
      "Transfers between the holy sites",
      "Bangla-speaking guide throughout",
    ],
    notIncluded: HAJJ_NOT_INCLUDED,
    goodToKnow: HAJJ_GOOD_TO_KNOW,
  },
  {
    slug: "hajj-premium",
    type: "Hajj",
    name: "Hajj Premium",
    price: "BDT 8,75,000",
    summary: "Hotels closer to the Haram and fewer people in each room.",
    image: { src: "/assets/photos/hajj/hajj-premium.jpg", alt: "The Holy Kaaba and its golden door in Masjid al-Haram at dawn" },
    duration: "35–40 days",
    rooms: "3 or 4 per room",
    about:
      "A 35 to 40 day Hajj journey from Dhaka with a shorter walk to both mosques and fewer people per room. The Hajj rites take five to six days, from 8 to 12 or 13 Dhul-Hijjah, and a Bangla-speaking guide stays with the group.",
    highlights: [
      "Hotels closer to both mosques",
      "3 or 4 per room",
      "Guided rites with a Bangla-speaking guide",
    ],
    included: [
      "Return air ticket from Dhaka",
      "Hajj registration and visa processing",
      "Hotels about 1 km from Masjid al-Haram",
      "Madinah hotel near the Prophet’s Mosque",
      "Meals in Mina and Arafat",
      "Transfers between the holy sites",
      "Bangla-speaking guide throughout",
    ],
    notIncluded: HAJJ_NOT_INCLUDED,
    goodToKnow: HAJJ_GOOD_TO_KNOW,
  },
];

/** The two pilgrimages: group heading on the list page, label inside every package. */
export const PILGRIMAGE_TYPES = [
  {
    type: "Umrah",
    label: "Umrah · lesser pilgrimage",
    about: "Most of the year. The rites take a few hours; our trips run 12 to 15 days.",
  },
  {
    type: "Hajj",
    label: "Hajj · main pilgrimage",
    about: "Once a year, in Dhul-Hijjah. The rites take 5 to 6 days; our trips run 35 to 40 days.",
  },
] as const;

export const PILGRIM_DOCUMENTS = [
  "Passport valid at least 6 months, with blank pages",
  "National ID card",
  "Recent passport photos on a white background",
  "Meningitis vaccine certificate (ACWY)",
];

/** The key facts under the price, on the package page and in its PDF. */
export const planFacts = (plan: PilgrimagePlan) =>
  [
    ["Duration", plan.duration],
    ["Rooms", plan.rooms],
    ["Departure", "Dhaka"],
    ["Travel date", plan.type === "Hajj" ? "Around 15 May 2027" : "Ask for the next group"],
  ] as const;

/** One entry point for a plan, so a future API call only changes here. */
export const getPilgrimagePlan = (slug: string) => PILGRIMAGE_PLANS.find((p) => p.slug === slug);
