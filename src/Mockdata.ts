import type { LegalDocKey, SupportedLanguage } from "./redux/slices/travelSlice";

export const ASSETS = {
  flagSprite: "/assets/figma/31fe448c-8e44-40e7-9a33-a9b31deb670b.png",
  logoHeader: "/assets/brand/euro-bangla-logo.png",
  logoFooter: "/assets/brand/euro-bangla-logo.png",
  heroBg: "/assets/figma/2ae7e3cf-3a45-4c81-bc30-884a001e25fb.png",
  heroCloud1: "/assets/figma/87806303-bcae-405b-b1b8-eda69ad00e34.svg",
  heroCloud2: "/assets/figma/b77a26b8-dbf2-4aba-b325-f1dbba42b0c3.svg",
  heroBarcode: "/assets/figma/ad674b6c-cc8d-41c3-b2cf-35b7a67b3e12.svg",
  heroTicketPlane: "/assets/figma/98212d61-5890-42e7-b63a-2c53050f4037.svg",
  waveCommunity: "/assets/figma/847f2b6b-a9ed-47d2-a257-2a18fe9b6e7f.png",
  waveSpecialist: "/assets/figma/e893f5cd-f541-4c6e-a4ea-a4383c3773d5.png",
  wavePackages: "/assets/figma/27132897-c08c-4ec2-851f-19b3279ab0a8.png",
  waveStats: "/assets/figma/972b5218-f11e-4162-b74f-0c14d5a007ca.png",
  specialistPhoto: "/assets/figma/04fd89a6-eeb5-400f-937a-ed7e63ddf88b.png",
  formalitiesPhoto: "/assets/generated/formalities-flight-hd.jpg",
  eiffelPhoto: "/assets/generated/paris-eiffel-hd.jpg",
  parisAgencyPhoto: "/assets/generated/agency-aubervilliers.jpg",
  flightDividerBase: "/assets/figma/bdd3204e-1975-4929-aad4-836746188b0a.svg",
  flightDividerPlane: "/assets/figma/7a5a2ea7-085f-4362-b9c6-8f80221bf21e.svg",
  quoteLoopBg: "/assets/figma/7e11d82e-8b1f-40c8-a6e2-64abf560d93a.svg",
  quoteLoopPlane: "/assets/figma/858e8367-5856-4f82-92af-5fd95f883d74.svg",
  mapDotPlane: "/assets/figma/c57602da-a556-4126-9bf9-35c09a9423e3.svg",
  facebookCircleIcon: "/assets/figma/3fec35e4-4add-4c6d-af4b-f70d10dd860f.svg",
};

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeName: string;
  flagIndex: number;
}

export const WEBSITE_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "EN", nativeName: "English", flagIndex: 1 },
  { code: "fr", label: "FR", nativeName: "Français", flagIndex: 0 },
  { code: "bn", label: "BN", nativeName: "বাংলা", flagIndex: 4 },
  { code: "hi", label: "HI", nativeName: "हिन्दी", flagIndex: 2 },
  { code: "ta", label: "TA", nativeName: "தமிழ்", flagIndex: 3 },
];

export const AGENCY_LANGUAGES = [
  { label: "Français", flagIndex: 0, native: true },
  { label: "বাংলা", flagIndex: 4, native: true },
  { label: "English", flagIndex: 1, native: true },
  { label: "हिन्दी", flagIndex: 2, native: true },
  { label: "தமிழ்", flagIndex: 3, native: true },
  { label: "اردو", flagIndex: null as number | null, native: true },
];

export interface CountryDestination {
  slug: string;
  name: string;
  region: "South Asia" | "Sub-Saharan Africa";
  flagIndex: number;
  tagline: string;
  description: string;
  image: string;
  airportCode: string;
  capital: string;
  flightDuration: string;
  bestSeason: string;
  highlights: string[];
}

export const COUNTRIES: CountryDestination[] = [
  // South Asia (3)
  {
    slug: "bangladesh",
    name: "Bangladesh",
    region: "South Asia",
    flagIndex: 4,
    tagline: "Land of rivers and tea",
    description:
      "Still off the beaten track, Bangladesh offers the world's longest beach, tiger-roamed mangroves, tea gardens stretching to the horizon and an authentic Bengali heritage.",
    image: "/assets/figma/f6c077fa-0020-473b-bb41-45693b32091f.png",
    airportCode: "DAC · Dhaka",
    capital: "Dhaka",
    flightDuration: "~11h – 13h (1 stop)",
    bestSeason: "November – March",
    highlights: [
      "Cox's Bazar — the world's longest uninterrupted natural sea beach",
      "Sundarbans mangrove forest & Royal Bengal Tiger habitat",
      "Srimangal tea gardens and Sylhet hills",
      "Historic Old Dhaka (Lalbagh Fort & Ahsan Manzil)",
    ],
  },
  {
    slug: "india",
    name: "India",
    region: "South Asia",
    flagIndex: 2,
    tagline: "Palaces, temples and endless colour",
    description:
      "From the Himalayas to the beaches of Goa, India is a continent unto itself: legendary monuments, deep spirituality, spice-laden cuisine and warm hospitality.",
    image: "/assets/figma/c37ded8b-da7f-4e57-a8f4-48c6f3f1071e.png",
    airportCode: "DEL · Delhi / BOM · Mumbai / CCU · Kolkata",
    capital: "New Delhi",
    flightDuration: "~8h30 direct from Paris CDG",
    bestSeason: "October – March",
    highlights: [
      "The Taj Mahal in Agra & Golden Triangle palaces",
      "Kolkata's Bengali cultural heritage & temples",
      "Kerala backwaters, Tamil Nadu sanctuaries & Goa beaches",
      "Full e-Visa & OCI application guidance in agency",
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    region: "South Asia",
    flagIndex: 3,
    tagline: "The resplendent island",
    description:
      "A compact island packing golden beaches, tea-clad mountains, leopard jungles and ancient cities, all within a few hours' drive.",
    image: "/assets/figma/b9e38ad2-b445-4da4-ad75-b75e279772f1.png",
    airportCode: "CMB · Colombo",
    capital: "Colombo",
    flightDuration: "~10h30 direct / 1 stop",
    bestSeason: "December – April",
    highlights: [
      "Sigiriya Lion Rock ancient citadel & Kandy Temple",
      "Nuwara Eliya emerald tea plantations & scenic trains",
      "Jaffna Tamil heritage and southern golden beaches",
      "Yala National Park leopard and elephant safaris",
    ],
  },

  // Sub-Saharan Africa (16)
  {
    slug: "senegal",
    name: "Senegal",
    region: "Sub-Saharan Africa",
    flagIndex: 5,
    tagline: "Teranga, land of hospitality",
    description:
      'Gateway to West Africa, Senegal blends ocean, savannah and a vibrant culture, all in the spirit of "teranga" (hospitality).',
    image: "/assets/figma/848091c3-b91f-4ea0-9211-feddecb85312.png",
    airportCode: "DSS · Dakar",
    capital: "Dakar",
    flightDuration: "~5h45 direct from Paris",
    bestSeason: "November – May",
    highlights: [
      "Gorée Island, Dakar plateau and colourful markets",
      "Lac Rose & Saint-Louis colonial architecture",
      "Saloum Delta mangroves and Petite Côte beaches",
    ],
  },
  {
    slug: "mali",
    name: "Mali",
    region: "Sub-Saharan Africa",
    flagIndex: 6,
    tagline: "At the gates of the Sahara",
    description:
      "Cradle of great empires, Mali captivates with its earthen architecture, caravan cities and the richness of its Mandinka culture.",
    image: "/assets/figma/c4f9f6a0-d5b5-4290-8dc9-15f4c2463777.png",
    airportCode: "BKO · Bamako",
    capital: "Bamako",
    flightDuration: "~6h direct from Paris",
    bestSeason: "November – March",
    highlights: [
      "Bamako along the Niger River & craft markets",
      "Great Mosque of Djenné earthen heritage",
      "Rich griot musical and Mandinka traditions",
    ],
  },
  {
    slug: "ivory-coast",
    name: "Ivory Coast",
    region: "Sub-Saharan Africa",
    flagIndex: 7,
    tagline: "The pearl of West Africa",
    description:
      "Dynamic and welcoming, Ivory Coast offers modern cities, palm-fringed beaches, forests and a rich colonial heritage.",
    image: "/assets/figma/f7026a46-b6ea-40ed-9446-b9be5a132eea.png",
    airportCode: "ABJ · Abidjan",
    capital: "Yamoussoukro / Abidjan",
    flightDuration: "~6h30 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Abidjan lagoon skyline and Cocody districts",
      "Basilica of Our Lady of Peace in Yamoussoukro",
      "Grand-Bassam beaches and UNESCO historic town",
    ],
  },
  {
    slug: "ghana",
    name: "Ghana",
    region: "Sub-Saharan Africa",
    flagIndex: 8,
    tagline: "The gateway to West Africa",
    description:
      "Welcoming and stable, Ghana combines Atlantic beaches, tropical forests, Ashanti kingdoms and memorial sites of the slave trade.",
    image: "/assets/generated/guide-ghana.jpg",
    airportCode: "ACC · Accra",
    capital: "Accra",
    flightDuration: "~6h30 direct / 1 stop",
    bestSeason: "November – March",
    highlights: [
      "Cape Coast Castle & Elmina coastal fortresses",
      "Kakum National Park rainforest canopy walk",
      "Kumasi Ashanti royal craft and Accra coastal life",
    ],
  },
  {
    slug: "benin",
    name: "Benin",
    region: "Sub-Saharan Africa",
    flagIndex: 9,
    tagline: "The birthplace of voodoo",
    description:
      "A small country with a great past, Benin is the cradle of voodoo and the kingdoms of Dahomey, between lakeside villages and beaches.",
    image: "/assets/figma/2a72799c-df6d-4c96-a8cf-cbabcfb5d1a1.png",
    airportCode: "COO · Cotonou",
    capital: "Porto-Novo / Cotonou",
    flightDuration: "~6h20 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Ganvié stilt village on Lake Nokoué",
      "Abomey royal palaces (UNESCO World Heritage)",
      "Ouidah cultural route and Atlantic coastline",
    ],
  },
  {
    slug: "togo",
    name: "Togo",
    region: "Sub-Saharan Africa",
    flagIndex: 10,
    tagline: "West Africa in miniature",
    description:
      "Between palm-lined beaches, lush mountains and traditional villages, Togo charms with its diversity packed into a small territory.",
    image: "/assets/figma/e47da8f9-feba-476e-9cae-45a7b7f1620b.png",
    airportCode: "LFW · Lomé",
    capital: "Lomé",
    flightDuration: "~6h20 direct from Paris",
    bestSeason: "November – March",
    highlights: [
      "Koutammakou Batammariba earthen tower houses",
      "Kpalimé plateaus and cascading waterfalls",
      "Lomé oceanfront boulevard and artisanal markets",
    ],
  },
  {
    slug: "guinea",
    name: "Guinea",
    region: "Sub-Saharan Africa",
    flagIndex: 11,
    tagline: "The water tower of West Africa",
    description:
      "From the mountains of Fouta-Djalon to the Atlantic islands, Guinea charms with its waterfalls, unspoiled nature and music.",
    image: "/assets/generated/guide-guinea.jpg",
    airportCode: "CKY · Conakry",
    capital: "Conakry",
    flightDuration: "~6h15 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Loos Islands beaches just off Conakry",
      "Fouta-Djalon highlands, canyons and waterfalls",
      "Mount Nimba Strict Nature Reserve",
    ],
  },
  {
    slug: "cameroon",
    name: "Cameroon",
    region: "Sub-Saharan Africa",
    flagIndex: 12,
    tagline: "Africa in miniature",
    description:
      'Nicknamed "Africa in miniature", Cameroon brings together beaches, a volcano, elephant-roamed savannahs, forests and traditional chiefdoms.',
    image: "/assets/figma/bb5fa2ee-af3d-49e2-9c47-68a750551977.png",
    airportCode: "DLA · Douala / NSI · Yaoundé",
    capital: "Yaoundé",
    flightDuration: "~6h40 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Mount Cameroon & black-sand beaches of Limbe",
      "Kribi turquoise shores and Lobé waterfalls",
      "West Region chefferies and Waza savannah",
    ],
  },
  {
    slug: "gabon",
    name: "Gabon",
    region: "Sub-Saharan Africa",
    flagIndex: 13,
    tagline: "Africa's green Eden",
    description:
      "Covered by almost 85% forest, Gabon is a sanctuary of nature: elephants on the beach, gorillas, whales and lagoons.",
    image: "/assets/figma/c2f22864-3eae-43b3-9604-a03d55f83a90.png",
    airportCode: "LBV · Libreville",
    capital: "Libreville",
    flightDuration: "~7h00 direct from Paris",
    bestSeason: "May – September",
    highlights: [
      "Loango National Park wildlife along the surf",
      "Pongara beaches & Lambaréné Ogooué river",
      "Pongara & Ivindo rainforest biodiversity",
    ],
  },
  {
    slug: "congo",
    name: "Congo",
    region: "Sub-Saharan Africa",
    flagIndex: 14,
    tagline: "Forests, gorillas and a majestic river",
    description:
      "The Republic of the Congo (Brazzaville) reveals spectacular nature: gorilla forests, a mighty river and an Atlantic coast.",
    image: "/assets/figma/f38b1aa4-f842-4e59-87a1-7960900ccba8.png",
    airportCode: "BZV · Brazzaville / PNR · Pointe-Noire",
    capital: "Brazzaville",
    flightDuration: "~7h40 direct from Paris",
    bestSeason: "June – September",
    highlights: [
      "Sainte-Anne Basilica and Congo River rapids",
      "Pointe-Noire coastal cliffs and Diosso gorges",
      "Odzala-Kokoua rainforest & silverback gorillas",
    ],
  },
  {
    slug: "dr-congo",
    name: "DR Congo",
    region: "Sub-Saharan Africa",
    flagIndex: 15,
    tagline: "The green giant of Central Africa",
    description:
      "A vast country crossed by the Congo River, DR Congo is home to equatorial forests, active volcanoes and mountain gorillas.",
    image: "/assets/figma/d81a51dd-78f7-4eba-9b04-a33fbc48aa61.png",
    airportCode: "FIH · Kinshasa",
    capital: "Kinshasa",
    flightDuration: "~8h00 direct from Paris",
    bestSeason: "June – September",
    highlights: [
      "Kinshasa vibrant arts, rumba and gastronomy",
      "Lola ya Bonobo sanctuary & Chutes de Zongo",
      "Virunga National Park mountain landscapes",
    ],
  },
  {
    slug: "nigeria",
    name: "Nigeria",
    region: "Sub-Saharan Africa",
    flagIndex: 16,
    tagline: "The energy of Africa",
    description:
      "Africa's most populous country, Nigeria pulses to the rhythm of Lagos, its music and its culture, between beaches, savannahs and history.",
    image: "/assets/figma/b706b005-2af9-4714-bef6-b767ffe68f1b.png",
    airportCode: "LOS · Lagos / ABV · Abuja",
    capital: "Abuja",
    flightDuration: "~6h25 direct from Paris",
    bestSeason: "November – March",
    highlights: [
      "Victoria Island & Ikoyi vibrant Lagos skyline",
      "Lekki Conservation Centre canopy walkway",
      "Yankari savannah and Yoruba cultural heritage",
    ],
  },
  {
    slug: "angola",
    name: "Angola",
    region: "Sub-Saharan Africa",
    flagIndex: 17,
    tagline: "Between ocean and wide-open spaces",
    description:
      "A vast Portuguese-speaking country on the Atlantic coast, Angola reveals beaches, spectacular waterfalls and unique deserts.",
    image: "/assets/figma/7012aa23-4c77-40ad-85c5-74c076d73473.png",
    airportCode: "LAD · Luanda",
    capital: "Luanda",
    flightDuration: "~8h20 direct / 1 stop",
    bestSeason: "May – October",
    highlights: [
      "Kalandula Falls — among Africa's grandest cascades",
      "Luanda Marginal promenade & Ilha do Cabo",
      "Tundavala escarpment & Namib coastal dunes",
    ],
  },
  {
    slug: "cape-verde",
    name: "Cape Verde",
    region: "Sub-Saharan Africa",
    flagIndex: 18,
    tagline: "The islands of the morna",
    description:
      "An Atlantic archipelago of ten islands, Cape Verde blends idyllic beaches, volcanoes, hiking trails and the gentle music of Cesária Évora.",
    image: "/assets/figma/a363c96b-68f8-4b6c-901c-e03612f45356.png",
    airportCode: "RAI · Praia / SID · Sal",
    capital: "Praia",
    flightDuration: "~6h15 direct / 1 stop",
    bestSeason: "November – June",
    highlights: [
      "Pico do Fogo volcanic crater & wine terraces",
      "Santo Antão lush hiking valleys & Mindelo music",
      "Sal & Boa Vista endless turquoise dunes",
    ],
  },
  {
    slug: "comoros",
    name: "Comoros",
    region: "Sub-Saharan Africa",
    flagIndex: 19,
    tagline: "The fragrant archipelago",
    description:
      "Four volcanic islands in the Indian Ocean, the Comoros are perfumed with ylang-ylang and vanilla, between deserted beaches and a volcano.",
    image: "/assets/figma/8a712183-ee51-4440-8501-7504089bfdcc.png",
    airportCode: "HAH · Moroni",
    capital: "Moroni",
    flightDuration: "~11h30 (1 stop)",
    bestSeason: "May – November",
    highlights: [
      "Mount Karthala crater above Grande Comore",
      "Mohéli marine park & sea turtle beaches",
      "Moroni old medina and spice plantations",
    ],
  },
  {
    slug: "central-african-republic",
    name: "Central African Republic",
    region: "Sub-Saharan Africa",
    flagIndex: 20,
    tagline: "At the wild heart of Africa",
    description:
      "A land of forests and savannahs, the Central African Republic is home to exceptional wildlife, from forest elephants to gorillas.",
    image: "/assets/figma/3a8a1ebb-6236-4db9-bd17-d0441c53fef4.png",
    airportCode: "BGF · Bangui",
    capital: "Bangui",
    flightDuration: "~7h30 direct / 1 stop",
    bestSeason: "December – April",
    highlights: [
      "Dzanga-Sangha Reserve forest elephants & gorillas",
      "Boali Waterfalls north-west of Bangui",
      "Oubangui Riverbanks & lush equatorial biodiversity",
    ],
  },
];

export const HERO_AFRICA_PREVIEW = COUNTRIES.filter((c) =>
  [
    "togo",
    "dr-congo",
    "comoros",
    "congo",
    "nigeria",
    "cape-verde",
    "mali",
    "ghana",
    "guinea",
  ].includes(c.slug)
);

export const SOUTH_ASIA_COUNTRIES = COUNTRIES.filter(
  (c) => c.region === "South Asia"
);

export const SUB_SAHARAN_COUNTRIES = COUNTRIES.filter(
  (c) => c.region === "Sub-Saharan Africa"
);

export const DEPARTURE_AIRPORTS = [
  "Paris (CDG)",
  "Paris (ORY)",
  "Lyon (LYS)",
  "Marseille (MRS)",
  "Toulouse (TLS)",
  "Nice (NCE)",
  "Bordeaux (BOD)",
  "Nantes (NTE)",
];

export type FootfallLevel = "quiet" | "moderate" | "busy";

export interface AgencyFootfallRow {
  slot: string;
  startHour: number;
  endHour: number;
  levels: FootfallLevel[];
}

export interface AgencyLocation {
  id: "paris" | "aubervilliers";
  badge: string;
  cityTitle: string;
  image: string;
  street: string;
  postalCity: string;
  accessLabel: string;
  metroBadges: { code: string; bg: string; darkText?: boolean }[];
  phone: string;
  email: string;
  hoursShort: string;
  openDays: number[]; // JS getDay(): 1=Mon..6=Sat
  stationName: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  footfallDays: string[];
  footfallDayIndexes: number[];
  footfallRows: AgencyFootfallRow[];
}

export const AGENCIES: AgencyLocation[] = [
  {
    id: "paris",
    badge: "Our agency",
    cityTitle: "Paris · Louis Blanc",
    image: ASSETS.parisAgencyPhoto,
    street: "65 Rue Louis Blanc",
    postalCity: "75010 Paris",
    // Nearest metro: not listed on eurobanglatravels.com, verify before launch.
    accessLabel: "Louis Blanc",
    metroBadges: [
      { code: "7", bg: "#fa9aba", darkText: true },
      { code: "7b", bg: "#6eca97", darkText: true },
    ],
    phone: "+33 9 60 41 94 87",
    email: "eurobanglatravel@yahoo.com",
    hoursShort: "Mon–Sat · 8am–5pm",
    openDays: [1, 2, 3, 4, 5, 6],
    stationName: "Louis Blanc",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=65%20Rue%20Louis%20Blanc%2C%2075010%20Paris&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=65+Rue+Louis+Blanc+75010+Paris",
    footfallDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    footfallDayIndexes: [1, 2, 3, 4, 5, 6],
    footfallRows: [
      {
        slot: "8am – 10am",
        startHour: 8,
        endHour: 10,
        levels: ["quiet", "quiet", "quiet", "quiet", "quiet", "moderate"],
      },
      {
        slot: "10am – 12pm",
        startHour: 10,
        endHour: 12,
        levels: ["moderate", "quiet", "quiet", "quiet", "quiet", "moderate"],
      },
      {
        slot: "12pm – 2pm",
        startHour: 12,
        endHour: 14,
        levels: ["busy", "moderate", "moderate", "moderate", "moderate", "busy"],
      },
      {
        slot: "2pm – 5pm",
        startHour: 14,
        endHour: 17,
        levels: ["busy", "moderate", "moderate", "moderate", "busy", "busy"],
      },
    ],
  },
];

export const EXCLUSIVES = [
  {
    number: "01",
    title: "No.1 for Bangladesh",
    subtitle: "The specialist in flights and travel to Bangladesh.",
    description:
      "Our expertise and volumes on Bangladesh allow us to secure the best conditions.",
    icon: "/assets/figma/a5185333-fcaa-4485-bf06-e4d053b4f38e.svg",
  },
  {
    number: "02",
    title: "Negotiated fares",
    subtitle: "Attractive prices and baggage allowances.",
    description:
      "Our partner-agency status lets us obtain attractive prices and baggage allowances.",
    icon: "/assets/figma/25006ee4-13de-4d20-bebe-15cc0986ce15.svg",
  },
  {
    number: "03",
    title: "Payment facilities",
    subtitle: "Pay in 2, 3 or 4 instalments, with no fees.",
    description:
      "Spread the cost of your trip with peace of mind, with no hidden fees.",
    icon: "/assets/figma/e85c07b7-3dd8-4ee1-9282-977fc4943de9.svg",
  },
  {
    number: "04",
    title: "Flexi ticket",
    subtitle: "Changeable and refundable tickets.",
    description:
      "Enjoy full flexibility if your plans change or something unexpected comes up.",
    icon: "/assets/figma/96ee9558-8770-4b77-a8da-2d48f5c731ca.svg",
  },
  {
    number: "05",
    title: "Cancellation insurance",
    subtitle: "Cancel with no reason or proof.",
    description:
      "Insure your trip and cancel freely, without having to justify your decision.",
    icon: "/assets/figma/b6e8df1c-cbd0-4564-b5d3-13794820e24e.svg",
  },
  {
    number: "06",
    title: "Chèques Vacances",
    subtitle:
      "Pay for your tickets with Chèques Vacances (French holiday vouchers), in agency.",
    description:
      "We accept Chèques Vacances directly in our agencies to pay for your tickets.",
    icon: "/assets/figma/7af5c378-342e-4117-b02f-267e2276896d.svg",
  },
];

export const COMMUNITY_PERKS = [
  {
    title: "Visa assistance",
    description: "India (e-Visa, OCI), Umrah and more, depending on your situation.",
    icon: "/assets/figma/56eade51-377e-456c-88f4-c089d1759261.svg",
  },
  {
    title: "Since 2012",
    description: "12+ years of trusted travel services.",
    icon: "/assets/figma/912270b6-521a-40ac-bc9d-5307b87b880d.svg",
  },
  {
    title: "Financial guarantee",
    description: "Licensed agency: your payment is protected.",
    icon: "/assets/figma/91518145-9610-4086-8b6e-3945c55298bc.svg",
  },
  {
    title: "Pay in 3 or 4 instalments",
    description: "Spread the payment, with no hidden fees.",
    icon: "/assets/figma/3fd781f3-6d7e-4729-9bc5-80c6c96c5fa6.svg",
  },
  {
    title: "Negotiated baggage",
    description: "Favourable baggage allowances on our airlines.",
    icon: "/assets/figma/0eaf30ba-98dd-4998-bd9a-80464d973c63.svg",
  },
  {
    title: "A dedicated advisor",
    description: "One contact person, in 6 languages.",
    icon: "/assets/figma/92044ac5-5080-479a-bcbe-fd7374b58bcc.svg",
  },
  {
    title: "Negotiated fare",
    description: "The best prices thanks to our airline agreements.",
    icon: "/assets/figma/e8384ca6-74fe-462f-97c7-5b3c166c5b2f.svg",
  },
];

export const AIRLINES_ROW_1 = [
  { name: "Saudia", logo: "/assets/figma/8d996675-35ff-41fd-81a5-f10daea79e33.png" },
  { name: "Kuwait Airways", logo: "/assets/figma/0176392b-bc90-4bff-b911-8bdef844d519.png" },
  { name: "Emirates", logo: "/assets/figma/2f43ba13-8e66-4b7f-a2ac-11a8c66b9bae.png" },
  { name: "Etihad Airways", logo: "/assets/figma/81557349-29f9-4b71-908e-a0bb63c5aade.png" },
  { name: "Qatar Airways", logo: "/assets/figma/33059dcb-6424-4d9f-b989-690c67978684.png" },
  { name: "Gulf Air", logo: "/assets/figma/dfb3cb4d-0df7-4a14-aa52-85dff1b862e1.png" },
  { name: "Oman Air", logo: "/assets/figma/839f6383-54ff-49ec-a082-c87e671c8f44.png" },
  { name: "Royal Jordanian", logo: "/assets/figma/c58fb4d9-8253-4dac-90e9-573f35f5202b.png" },
  { name: "Turkish Airlines", logo: "/assets/figma/7655f8dd-c71a-402d-84e5-20f995d7a25a.png" },
  { name: "Biman Bangladesh Airlines", logo: "/assets/figma/69bb6114-1334-4c61-b11a-4dfabb3918de.png" },
  { name: "PIA", logo: "/assets/figma/eee626b8-2ffa-4184-949a-e7b7e5c5e1d2.png" },
  { name: "Air India", logo: "/assets/figma/3907b9ff-0e05-4bd7-b68b-6cab8631cc7b.png" },
  { name: "SriLankan Airlines", logo: "/assets/figma/823b7535-ec01-4149-85fc-47ab4d5df625.png" },
];

export const AIRLINES_ROW_2 = [
  { name: "Air France", logo: "/assets/figma/a53b0ed5-3b61-4f05-bde3-054874f80531.png" },
  { name: "Royal Air Maroc", logo: "/assets/figma/6c6face4-c987-4ef6-9746-e2242927513c.png" },
  { name: "Air Algérie", logo: "/assets/figma/034235e3-cf45-427e-ad82-65ba9b688d6d.png" },
  { name: "Tunisair", logo: "/assets/figma/efa7c8ab-1fd5-4067-a71f-b5ee94af03a5.png" },
  { name: "EgyptAir", logo: "/assets/figma/fab7010e-efe3-4100-9b48-b7bcfa9a696d.png" },
  { name: "Ethiopian Airlines", logo: "/assets/figma/14982d31-19de-4067-9f10-b716386e7324.png" },
  { name: "Air Côte d'Ivoire", logo: "/assets/figma/5d08059f-2cd4-4dc0-91f7-45a704009675.png" },
  { name: "Air Sénégal", logo: "/assets/figma/86cb5989-e814-47e4-9cb4-5b8e89e4a035.png" },
  { name: "Lufthansa", logo: "/assets/figma/c5e5597b-ebb6-4721-8a69-648dc423e3dc.png" },
  { name: "Brussels Airlines", logo: "/assets/figma/7decbe12-f63b-46cd-8853-013e6b4e394d.png" },
  { name: "RwandAir", logo: "/assets/figma/73c513f3-67c4-4ded-a1d3-fb43ea9cbc45.png" },
  { name: "Kenya Airways", logo: "/assets/figma/b0fe41fb-2f7f-4bf3-b23b-9913414b4ff3.png" },
];

export const PACKAGES = [
  {
    id: "air-ticketing",
    badge: "Air ticketing",
    title: "Flights from all of France",
    description:
      "Departures from Paris, Marseille, Toulouse, or Nice and many other cities. Choose the most flexible and affordable option, on the airline of your choice.",
    cta: "See departures",
    href: "#contact",
    image: "/assets/figma/74fc70e0-8f52-4aa8-98f8-7b1307a92122.png",
    featured: false,
  },
  {
    id: "rediscover",
    badge: "Rediscover",
    title: "Your roots, at your pace",
    description:
      "Set off to meet your origins. Share a moment of life with the people who live there.",
    cta: "Explore",
    href: "#destinations",
    image: "/assets/figma/709f2390-6e78-4cb4-8e66-2638dba2e8f6.png",
    featured: true,
  },
  {
    id: "ethnic-travel",
    badge: "Ethnic travel",
    title: "Authenticity, our signature",
    description:
      "Our unique expertise since 2012: ethnic travel to South Asia and Sub-Saharan Africa, tailor-made by our specialist advisors.",
    cta: "Discover",
    href: "#guides",
    image: "/assets/figma/48f419fd-8e9a-41df-add3-45f4aabed954.png",
    featured: false,
  },
];

export const FORMALITY_STEPS = [
  {
    step: 1 as const,
    tabLabel: "Passport",
    title: "Passport",
    tag: "6M+ Validity",
    description:
      "Check your passport validity: at least 6 months after the return date for most destinations.",
    icon: "/assets/generated/step-passport-hd.jpg",
  },
  {
    step: 2 as const,
    tabLabel: "Visa",
    title: "Visa",
    tag: "e-Visa & ETA",
    description:
      "India (e-Visa or OCI), Sri Lanka (ETA), Bangladesh on-arrival / embassy visa or African visas: we check eligibility and prepare your file.",
    icon: "/assets/generated/step-visa-hd.jpg",
  },
  {
    step: 3 as const,
    tabLabel: "Embassy documents",
    title: "Embassy documents",
    tag: "Paris Guidance",
    description:
      "For foreign nationals resident in France, verify your residence card, return visa or circular travel document with your prefecture and consulate before booking.",
    icon: "/assets/generated/agency-aubervilliers.jpg",
  },
];

export const STATS_ITEMS = [
  {
    value: 12,
    suffix: "+",
    label: "Years of expertise",
    icon: "/assets/figma/fc19168d-4852-48f7-86b4-9e772ce70650.svg",
  },
  {
    value: 12,
    suffix: "",
    label: "Advisors at your service",
    icon: "/assets/figma/8a12e043-b686-404c-b53b-219caf9a7805.svg",
  },
  {
    value: 6,
    suffix: "",
    label: "Languages spoken in our agencies",
    icon: "/assets/figma/f39ba89a-a8eb-4ccf-ab7f-62daaaa7a7e1.svg",
  },
  {
    value: 25,
    suffix: "",
    label: "Partner airlines",
    icon: "/assets/figma/1293b6ce-c60b-4d74-b8fe-f6df43be0e53.svg",
  },
  {
    value: 19,
    suffix: "",
    label: "Countries to discover",
    icon: "/assets/figma/f6690002-0cb7-4810-88ee-4a46cfdbe9ba.svg",
  },
  {
    value: 5,
    suffix: "",
    label: "Website languages",
    icon: "/assets/figma/b00448ef-7849-4e7e-8755-e37c476469c4.svg",
  },
];

export const ACCREDITATIONS = [
  { name: "Atout France", logo: "/assets/figma/c7086b87-6986-470e-928d-485798ca8fdf.png" },
  { name: "IATA", logo: "/assets/figma/5a259e37-85e6-43c4-8d64-ac169a5f3c13.png" },
  { name: "APST", logo: "/assets/figma/4110c028-12b1-45dc-9e6b-0252e383ff45.png" },
  {
    name: "Les Entreprises du Voyage",
    logo: "/assets/figma/97e82a18-ee29-45a4-a707-387e1afa804d.png",
  },
];

export const LEGAL_DOCUMENTS: Record<
  LegalDocKey,
  { title: string; subtitle: string; paragraphs: string[] }
> = {
  "terms-of-sale": {
    title: "General Terms & Conditions of Sale",
    subtitle: "Euro Bangla Travels · Since 2012",
    paragraphs: [
      "All air tickets issued by Euro Bangla Travels are subject to the fare conditions, baggage rules, change/cancellation fees and validity periods specified by the operating carrier at the time of reservation.",
      "Payment in 2, 3 or 4 instalments is available without additional agency fees subject to eligible cards and departure dates.",
      "Payments are handled in person at our Paris agency, 65 Rue Louis Blanc, 75010 Paris.",
    ],
  },
  "legal-notice": {
    title: "Legal Notice",
    subtitle: "Euro Bangla Travels · Paris",
    paragraphs: [
      "Publisher: Euro Bangla Travels — 65 Rue Louis Blanc, 75010 Paris, France. Phone: +33 9 60 41 94 87. Email: eurobanglatravel@yahoo.com.",
      "Licensed travel agency registered with Atout France, IATA accredited, financially guaranteed by APST and member of Les Entreprises du Voyage.",
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "Personal data protection (GDPR)",
    paragraphs: [
      "Information submitted via our quote assistant and contact request form is used solely by Euro Bangla Travels advisors to prepare your flight quotation, check visa requirements and contact you regarding your trip.",
      "Data is never sold to third parties. Embedded Google Maps views load only after explicit user confirmation.",
      "You may request access, correction or deletion of your data at any time by writing to eurobanglatravel@yahoo.com.",
    ],
  },
  "terms-of-use": {
    title: "Website Terms of Use",
    subtitle: "Use of eurobanglatravels.com guides & tools",
    paragraphs: [
      "Destination guides, travel advice and agency footfall estimates are indicative and provided to help families plan their trips to South Asia and Sub-Saharan Africa.",
      "Entry rules and visa validity remain subject to official consular decisions in your country of destination and country of residence.",
    ],
  },
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "booking-quote",
    question: "How do negotiated flight quotes work for Bangladesh, India & Africa?",
    answer:
      "Send us your route and travel dates via our quote form, WhatsApp (+33 7 58 80 35 16), or phone (+33 9 60 41 94 87). Our Paris ticketing specialists compare IATA partner fares and send you transparent options with baggage and rule details.",
  },
  {
    id: "baggage-allowance",
    question: "Do Euro Bangla tickets include checked baggage allowance?",
    answer:
      "Yes. Thanks to our high route volumes to South Asia (Dhaka, Sylhet, Delhi, Mumbai, Colombo) and Sub-Saharan Africa, our partner fares prioritize generous 2-piece or extra-weight checked baggage allowances.",
  },
  {
    id: "instalments-cheques",
    question: "Can I pay in 2, 3, or 4 instalments or with Chèques Vacances?",
    answer:
      "Yes. Eligible air tickets can be paid in 2, 3, or 4 instalments with zero extra agency fees. We also accept French Chèques Vacances directly at our Paris agency, 65 Rue Louis Blanc.",
  },
  {
    id: "passport-visa",
    question: "Do you check passport validity and visa formalities before booking?",
    answer:
      "Always. Before issuing tickets, our team checks the 6-month minimum passport validity rule and guides you through India e-Visa / OCI, Sri Lanka ETA, Bangladesh visa requirements, or French prefecture return documents.",
  },
  {
    id: "flexi-cancellation",
    question: "Are changeable Flexi tickets and cancellation insurance available?",
    answer:
      "Yes. You can choose Flexi fare options that allow date modifications, or add cancellation insurance so you can cancel with peace of mind if your plans change unexpectedly.",
  },
  {
    id: "paris-hours",
    question: "When is your Paris agency open and do I need an appointment?",
    answer:
      "Walk-ins are welcome with no appointment needed. Visit us Monday to Saturday from 8:00 AM to 5:00 PM at 65 Rue Louis Blanc, 75010 Paris (Metro Louis Blanc, lines 7 & 7bis), or contact us on WhatsApp.",
  },
];
