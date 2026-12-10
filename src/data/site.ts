import type { SupportedLanguage } from "@/redux/slices/travelSlice";

export const ASSETS = {
  flagSprite: "/assets/figma/31fe448c-8e44-40e7-9a33-a9b31deb670b.png",
  logoHeader: "/assets/brand/euro-bangla-logo.png",
  logoFooter: "/assets/brand/euro-bangla-logo.png",
  heroBg: "/assets/figma/2ae7e3cf-3a45-4c81-bc30-884a001e25fb.jpg",
  heroCloud1: "/assets/figma/87806303-bcae-405b-b1b8-eda69ad00e34.svg",
  heroCloud2: "/assets/figma/b77a26b8-dbf2-4aba-b325-f1dbba42b0c3.svg",
  heroBarcode: "/assets/figma/ad674b6c-cc8d-41c3-b2cf-35b7a67b3e12.svg",
  heroTicketPlane: "/assets/figma/98212d61-5890-42e7-b63a-2c53050f4037.svg",
  waveStats: "/assets/figma/972b5218-f11e-4162-b74f-0c14d5a007ca.png",
  specialistPhoto: "/assets/brand/euro-bangla-team-table.jpg",
  formalitiesPhoto: "/assets/brand/euro-bangla-team-group.jpg",
  eiffelPhoto: "/assets/generated/paris-eiffel-hd.jpg",
  parisAgencyPhoto: "/assets/brand/euro-bangla-team-office.jpg",
  mapDotPlane: "/assets/figma/c57602da-a556-4126-9bf9-35c09a9423e3.svg",
};

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeName: string;
  flagIndex: number;
}

export const WEBSITE_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "EN", nativeName: "English", flagIndex: 1 },
  { code: "bn", label: "BN", nativeName: "বাংলা", flagIndex: 4 },
  { code: "fr", label: "FR", nativeName: "Français", flagIndex: 0 },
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
      "Bangladesh has the world's longest beach, the Sundarbans forest with tigers, large tea gardens and a rich Bengali culture.",
    image: "/assets/figma/f6c077fa-0020-473b-bb41-45693b32091f.png",
    airportCode: "DAC · Dhaka",
    capital: "Dhaka",
    flightDuration: "~11h – 13h (1 stop)",
    bestSeason: "November – March",
    highlights: [
      "Cox's Bazar, the world's longest natural sea beach",
      "Sundarbans forest, home of the Royal Bengal Tiger",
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
      "India has famous old buildings, holy places, tasty food and friendly people, from the Himalaya mountains to the beaches of Goa.",
    image: "/assets/figma/c37ded8b-da7f-4e57-a8f4-48c6f3f1071e.png",
    airportCode: "DEL · Delhi / BOM · Mumbai / CCU · Kolkata",
    capital: "New Delhi",
    flightDuration: "~8h30 direct from Paris CDG",
    bestSeason: "October – March",
    highlights: [
      "The Taj Mahal and old palaces",
      "Bengali culture and temples in Kolkata",
      "Rivers of Kerala, temples of Tamil Nadu and beaches of Goa",
      "We help you apply for India e-Visa and OCI",
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    region: "South Asia",
    flagIndex: 3,
    tagline: "The resplendent island",
    description:
      "A small island with beaches, tea mountains, wild animals and old cities, all a few hours apart.",
    image: "/assets/figma/b9e38ad2-b445-4da4-ad75-b75e279772f1.png",
    airportCode: "CMB · Colombo",
    capital: "Colombo",
    flightDuration: "~10h30 direct / 1 stop",
    bestSeason: "December – April",
    highlights: [
      "Sigiriya Lion Rock and the temple in Kandy",
      "Green tea gardens and beautiful train rides",
      "Tamil culture in Jaffna and beaches in the south",
      "See leopards and elephants in Yala National Park",
    ],
  },

  // Sub-Saharan Africa (16)
  {
    slug: "senegal",
    name: "Senegal",
    region: "Sub-Saharan Africa",
    flagIndex: 5,
    tagline: "A very welcoming country",
    description:
      "Senegal is in West Africa. It has the sea, open land, lively culture and very friendly people.",
    image: "/assets/figma/848091c3-b91f-4ea0-9211-feddecb85312.png",
    airportCode: "DSS · Dakar",
    capital: "Dakar",
    flightDuration: "~5h45 direct from Paris",
    bestSeason: "November – May",
    highlights: [
      "Gorée Island and the colourful markets of Dakar",
      "The Pink Lake and the old city of Saint-Louis",
      "Beaches and river forests",
    ],
  },
  {
    slug: "mali",
    name: "Mali",
    region: "Sub-Saharan Africa",
    flagIndex: 6,
    tagline: "Next to the Sahara desert",
    description:
      "Mali has old mud buildings, historic desert cities and a rich culture.",
    image: "/assets/figma/c4f9f6a0-d5b5-4290-8dc9-15f4c2463777.png",
    airportCode: "BKO · Bamako",
    capital: "Bamako",
    flightDuration: "~6h direct from Paris",
    bestSeason: "November – March",
    highlights: [
      "Craft markets in Bamako, by the Niger River",
      "The Great Mosque of Djenné, built from mud",
      "Traditional music and culture",
    ],
  },
  {
    slug: "ivory-coast",
    name: "Ivory Coast",
    region: "Sub-Saharan Africa",
    flagIndex: 7,
    tagline: "The pearl of West Africa",
    description:
      "Ivory Coast is lively and friendly, with modern cities, beaches, forests and old history.",
    image: "/assets/figma/f7026a46-b6ea-40ed-9446-b9be5a132eea.png",
    airportCode: "ABJ · Abidjan",
    capital: "Yamoussoukro / Abidjan",
    flightDuration: "~6h30 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "The city of Abidjan on the water",
      "Basilica of Our Lady of Peace in Yamoussoukro",
      "Beaches and the old town of Grand-Bassam",
    ],
  },
  {
    slug: "ghana",
    name: "Ghana",
    region: "Sub-Saharan Africa",
    flagIndex: 8,
    tagline: "The door to West Africa",
    description:
      "Ghana is safe and friendly, with beaches, forests, old kingdoms and historic sites.",
    image: "/assets/generated/guide-ghana.jpg",
    airportCode: "ACC · Accra",
    capital: "Accra",
    flightDuration: "~6h30 direct / 1 stop",
    bestSeason: "November – March",
    highlights: [
      "Old castles on the coast",
      "A walk high above the forest in Kakum Park",
      "Royal crafts in Kumasi and beach life in Accra",
    ],
  },
  {
    slug: "benin",
    name: "Benin",
    region: "Sub-Saharan Africa",
    flagIndex: 9,
    tagline: "The birthplace of voodoo",
    description:
      "A small country with a big history, with villages on lakes and nice beaches.",
    image: "/assets/figma/2a72799c-df6d-4c96-a8cf-cbabcfb5d1a1.png",
    airportCode: "COO · Cotonou",
    capital: "Porto-Novo / Cotonou",
    flightDuration: "~6h20 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Ganvié, a village built on a lake",
      "Abomey royal palaces (UNESCO World Heritage)",
      "Historic Ouidah and the sea coast",
    ],
  },
  {
    slug: "togo",
    name: "Togo",
    region: "Sub-Saharan Africa",
    flagIndex: 10,
    tagline: "All of West Africa in one small country",
    description:
      "Togo is small but has beaches, green mountains and traditional villages.",
    image: "/assets/figma/e47da8f9-feba-476e-9cae-45a7b7f1620b.png",
    airportCode: "LFW · Lomé",
    capital: "Lomé",
    flightDuration: "~6h20 direct from Paris",
    bestSeason: "November – March",
    highlights: [
      "Old mud houses of Koutammakou",
      "Hills and waterfalls in Kpalimé",
      "The seaside and craft markets of Lomé",
    ],
  },
  {
    slug: "guinea",
    name: "Guinea",
    region: "Sub-Saharan Africa",
    flagIndex: 11,
    tagline: "The water tower of West Africa",
    description:
      "Guinea has mountains, islands, waterfalls, beautiful nature and music.",
    image: "/assets/generated/guide-guinea.jpg",
    airportCode: "CKY · Conakry",
    capital: "Conakry",
    flightDuration: "~6h15 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Loos Islands beaches just off Conakry",
      "Mountains and waterfalls of Fouta-Djalon",
      "Mount Nimba nature park",
    ],
  },
  {
    slug: "cameroon",
    name: "Cameroon",
    region: "Sub-Saharan Africa",
    flagIndex: 12,
    tagline: "Africa in miniature",
    description:
      "Cameroon is called \"Africa in miniature\". It has beaches, a volcano, forests and elephants.",
    image: "/assets/figma/bb5fa2ee-af3d-49e2-9c47-68a750551977.png",
    airportCode: "DLA · Douala / NSI · Yaoundé",
    capital: "Yaoundé",
    flightDuration: "~6h40 direct from Paris",
    bestSeason: "November – April",
    highlights: [
      "Mount Cameroon & black-sand beaches of Limbe",
      "Blue beaches and waterfalls in Kribi",
      "Traditional villages and wildlife",
    ],
  },
  {
    slug: "gabon",
    name: "Gabon",
    region: "Sub-Saharan Africa",
    flagIndex: 13,
    tagline: "Africa's green Eden",
    description:
      "Gabon is mostly forest. You can see elephants on the beach, gorillas and whales.",
    image: "/assets/figma/c2f22864-3eae-43b3-9604-a03d55f83a90.png",
    airportCode: "LBV · Libreville",
    capital: "Libreville",
    flightDuration: "~7h00 direct from Paris",
    bestSeason: "May – September",
    highlights: [
      "Wild animals by the sea in Loango Park",
      "Pongara beaches & Lambaréné Ogooué river",
      "Rainforests full of plants and animals",
    ],
  },
  {
    slug: "congo",
    name: "Congo",
    region: "Sub-Saharan Africa",
    flagIndex: 14,
    tagline: "Forests, gorillas and a big river",
    description:
      "Congo (Brazzaville) has gorilla forests, a huge river and a sea coast.",
    image: "/assets/figma/f38b1aa4-f842-4e59-87a1-7960900ccba8.png",
    airportCode: "BZV · Brazzaville / PNR · Pointe-Noire",
    capital: "Brazzaville",
    flightDuration: "~7h40 direct from Paris",
    bestSeason: "June – September",
    highlights: [
      "Sainte-Anne Basilica and Congo River rapids",
      "Sea cliffs near Pointe-Noire",
      "Odzala-Kokoua rainforest & silverback gorillas",
    ],
  },
  {
    slug: "dr-congo",
    name: "DR Congo",
    region: "Sub-Saharan Africa",
    flagIndex: 15,
    tagline: "A very big, green country",
    description:
      "DR Congo is a very large country with a big river, forests, volcanoes and mountain gorillas.",
    image: "/assets/figma/d81a51dd-78f7-4eba-9b04-a33fbc48aa61.png",
    airportCode: "FIH · Kinshasa",
    capital: "Kinshasa",
    flightDuration: "~8h00 direct from Paris",
    bestSeason: "June – September",
    highlights: [
      "Music, art and food in Kinshasa",
      "Lola ya Bonobo sanctuary & Chutes de Zongo",
      "Mountains of Virunga National Park",
    ],
  },
  {
    slug: "nigeria",
    name: "Nigeria",
    region: "Sub-Saharan Africa",
    flagIndex: 16,
    tagline: "The energy of Africa",
    description:
      "Nigeria has the most people in Africa. It is known for the city of Lagos, music, beaches and history.",
    image: "/assets/figma/b706b005-2af9-4714-bef6-b767ffe68f1b.png",
    airportCode: "LOS · Lagos / ABV · Abuja",
    capital: "Abuja",
    flightDuration: "~6h25 direct from Paris",
    bestSeason: "November – March",
    highlights: [
      "The tall buildings of Lagos",
      "A walk high above the forest in Lekki",
      "Yankari wildlife park and Yoruba culture",
    ],
  },
  {
    slug: "angola",
    name: "Angola",
    region: "Sub-Saharan Africa",
    flagIndex: 17,
    tagline: "Sea and wide open land",
    description:
      "Angola is a large country by the sea, with beaches, big waterfalls and deserts.",
    image: "/assets/figma/7012aa23-4c77-40ad-85c5-74c076d73473.png",
    airportCode: "LAD · Luanda",
    capital: "Luanda",
    flightDuration: "~8h20 direct / 1 stop",
    bestSeason: "May – October",
    highlights: [
      "Kalandula Falls, one of the biggest in Africa",
      "The seaside road in Luanda",
      "Cliffs and sand dunes",
    ],
  },
  {
    slug: "cape-verde",
    name: "Cape Verde",
    region: "Sub-Saharan Africa",
    flagIndex: 18,
    tagline: "Islands of sea and music",
    description:
      "Cape Verde is 10 islands with beautiful beaches, volcanoes, walking trails and soft music.",
    image: "/assets/figma/a363c96b-68f8-4b6c-901c-e03612f45356.png",
    airportCode: "RAI · Praia / SID · Sal",
    capital: "Praia",
    flightDuration: "~6h15 direct / 1 stop",
    bestSeason: "November – June",
    highlights: [
      "The Fogo volcano",
      "Green walking paths and music",
      "Long beaches and blue sea",
    ],
  },
  {
    slug: "comoros",
    name: "Comoros",
    region: "Sub-Saharan Africa",
    flagIndex: 19,
    tagline: "The fragrant archipelago",
    description:
      "The Comoros are 4 islands with quiet beaches, a volcano and the smell of vanilla and flowers.",
    image: "/assets/figma/8a712183-ee51-4440-8501-7504089bfdcc.png",
    airportCode: "HAH · Moroni",
    capital: "Moroni",
    flightDuration: "~11h30 (1 stop)",
    bestSeason: "May – November",
    highlights: [
      "Karthala volcano",
      "Sea park and turtle beaches",
      "The old town of Moroni and spice farms",
    ],
  },
  {
    slug: "central-african-republic",
    name: "Central African Republic",
    region: "Sub-Saharan Africa",
    flagIndex: 20,
    tagline: "At the wild heart of Africa",
    description:
      "A country of forests and grassland, with elephants and gorillas.",
    image: "/assets/figma/3a8a1ebb-6236-4db9-bd17-d0441c53fef4.png",
    airportCode: "BGF · Bangui",
    capital: "Bangui",
    flightDuration: "~7h30 direct / 1 stop",
    bestSeason: "December – April",
    highlights: [
      "Elephants and gorillas in Dzanga-Sangha park",
      "Boali Waterfalls north-west of Bangui",
      "Green forests along the river",
    ],
  },
];

export interface FlightCountry {
  name: string;
  /** Shorter name for the small hero buttons, where the full one does not fit. */
  short?: string;
  /** SVG flag file, or a sprite index for the flags that have no SVG yet. */
  flag?: string;
  flagIndex?: number;
}

/** Where we fly from Paris: the same countries as the map on the home page, in the hero's two cards. */
export const FLIGHT_GROUPS: { title: string; countries: FlightCountry[] }[] = [
  {
    title: "South Asia & Gulf",
    countries: [
      { name: "Bangladesh", flagIndex: 4 },
      { name: "India", flagIndex: 2 },
      { name: "Qatar", flag: "/assets/flags/qa.svg" },
    ],
  },
  {
    title: "Europe, America, Australia",
    countries: [
      { name: "United Kingdom", short: "UK", flag: "/assets/flags/gb.svg" },
      { name: "Germany", flag: "/assets/flags/de.svg" },
      { name: "Switzerland", flag: "/assets/flags/ch.svg" },
      { name: "Canada", flag: "/assets/flags/ca.svg" },
      { name: "United States", flag: "/assets/flags/us.svg" },
      { name: "Australia", flag: "/assets/flags/au.svg" },
    ],
  },
];

/** The countries we send travellers to: flights, family visits and visa files. */
export interface Destination {
  slug: string;
  name: string;
  region: "Europe" | "North America" | "Middle East" | "Oceania";
  /** Flag SVG from flag-icons (MIT), in /assets/flags. */
  flag: string;
  tagline: string;
  description: string;
  image: string;
  airportCode: string;
  capital: string;
  highlights: string[];
}

const DESTINATION_SERVICES = [
  "Return flights with checked baggage",
  "Family visit planning",
  "Visitor visa file preparation"
];

export const DESTINATIONS: Destination[] = [
  {
    slug: "australia",
    name: "Australia",
    region: "Oceania",
    flag: "/assets/flags/au.svg",
    tagline: "Sydney, Melbourne and beyond",
    description:
      "Flights to Australia, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/australia.jpg",
    airportCode: "SYD · Sydney",
    capital: "Canberra",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "canada",
    name: "Canada",
    region: "North America",
    flag: "/assets/flags/ca.svg",
    tagline: "Toronto, Montreal and Vancouver",
    description:
      "Flights to Canada, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/canada.jpg",
    airportCode: "YYZ · Toronto",
    capital: "Ottawa",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    region: "Europe",
    flag: "/assets/flags/gb.svg",
    tagline: "London and across Britain",
    description:
      "Flights to the UK, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/united-kingdom.jpg",
    airportCode: "LHR · London",
    capital: "London",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "united-states",
    name: "United States",
    region: "North America",
    flag: "/assets/flags/us.svg",
    tagline: "New York and across America",
    description:
      "Flights to the US, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/united-states.jpg",
    airportCode: "JFK · New York",
    capital: "Washington, D.C.",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "france",
    name: "France",
    region: "Europe",
    flag: "/assets/flags/fr.svg",
    tagline: "Paris and the regions",
    description:
      "Flights to France, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/generated/paris-eiffel-hd.jpg",
    airportCode: "CDG · Paris",
    capital: "Paris",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "germany",
    name: "Germany",
    region: "Europe",
    flag: "/assets/flags/de.svg",
    tagline: "Berlin, Frankfurt and Munich",
    description:
      "Flights to Germany, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/germany.jpg",
    airportCode: "FRA · Frankfurt",
    capital: "Berlin",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "qatar",
    name: "Qatar",
    region: "Middle East",
    flag: "/assets/flags/qa.svg",
    tagline: "Doha and the Gulf",
    description:
      "Flights to Qatar, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/qatar.jpg",
    airportCode: "DOH · Doha",
    capital: "Doha",
    highlights: DESTINATION_SERVICES,
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    region: "Europe",
    flag: "/assets/flags/ch.svg",
    tagline: "Zurich, Geneva and the Alps",
    description:
      "Flights to Switzerland, family visits and visitor visa files, arranged by one advisor.",
    image: "/assets/photos/countries/switzerland.jpg",
    airportCode: "ZRH · Zurich",
    capital: "Bern",
    highlights: DESTINATION_SERVICES,
  },
];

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

export const EXCLUSIVES = [
  {
    number: "01",
    title: "Advisors who know your route",
    description: "We book Bangladesh, India, Sri Lanka and Africa every day, and know each airline’s rules.",
  },
  {
    number: "02",
    title: "Fares compared for you",
    description: "We check fares from 25 airlines and tell you the baggage that comes with each one.",
  },
  {
    number: "03",
    title: "Pay in instalments",
    description: "Pay in 2, 3 or 4 instalments with no extra fees.",
  },
  {
    number: "04",
    title: "Tickets you can change",
    description: "Choose a Flexi fare to move your dates. Refunds follow the airline’s fare rules.",
  },
  {
    number: "05",
    title: "Cancellation insurance",
    description: "Add it when you book, then cancel for any reason within the policy terms.",
  },
  {
    number: "06",
    title: "Holiday vouchers accepted",
    description: "Pay for your tickets at our agency with Chèques Vacances from your employer.",
  },
];

export const AIRLINES_ROW_1 = [
  { name: "Saudia", code: "SV", logo: "/assets/figma/8d996675-35ff-41fd-81a5-f10daea79e33.png" },
  { name: "Kuwait Airways", code: "KU", logo: "/assets/figma/0176392b-bc90-4bff-b911-8bdef844d519.png" },
  { name: "Emirates", code: "EK", logo: "/assets/figma/2f43ba13-8e66-4b7f-a2ac-11a8c66b9bae.png" },
  { name: "Etihad Airways", code: "EY", logo: "/assets/figma/81557349-29f9-4b71-908e-a0bb63c5aade.png" },
  { name: "Qatar Airways", code: "QR", logo: "/assets/figma/33059dcb-6424-4d9f-b989-690c67978684.png" },
  { name: "Gulf Air", code: "GF", logo: "/assets/figma/dfb3cb4d-0df7-4a14-aa52-85dff1b862e1.png" },
  { name: "Oman Air", code: "WY", logo: "/assets/figma/839f6383-54ff-49ec-a082-c87e671c8f44.png" },
  { name: "Royal Jordanian", code: "RJ", logo: "/assets/figma/c58fb4d9-8253-4dac-90e9-573f35f5202b.png" },
  { name: "Turkish Airlines", code: "TK", logo: "/assets/figma/7655f8dd-c71a-402d-84e5-20f995d7a25a.png" },
  { name: "Biman Bangladesh Airlines", code: "BG", logo: "/assets/figma/69bb6114-1334-4c61-b11a-4dfabb3918de.png" },
  { name: "PIA", code: "PK", logo: "/assets/figma/eee626b8-2ffa-4184-949a-e7b7e5c5e1d2.png" },
  { name: "Air India", code: "AI", logo: "/assets/figma/3907b9ff-0e05-4bd7-b68b-6cab8631cc7b.png" },
  { name: "SriLankan Airlines", code: "UL", logo: "/assets/figma/823b7535-ec01-4149-85fc-47ab4d5df625.png" },
];

export const AIRLINES_ROW_2 = [
  { name: "Air France", code: "AF", logo: "/assets/figma/a53b0ed5-3b61-4f05-bde3-054874f80531.png" },
  { name: "Royal Air Maroc", code: "AT", logo: "/assets/figma/6c6face4-c987-4ef6-9746-e2242927513c.png" },
  { name: "Air Algérie", code: "AH", logo: "/assets/figma/034235e3-cf45-427e-ad82-65ba9b688d6d.png" },
  { name: "Tunisair", code: "TU", logo: "/assets/figma/efa7c8ab-1fd5-4067-a71f-b5ee94af03a5.png" },
  { name: "EgyptAir", code: "MS", logo: "/assets/figma/fab7010e-efe3-4100-9b48-b7bcfa9a696d.png" },
  { name: "Ethiopian Airlines", code: "ET", logo: "/assets/figma/14982d31-19de-4067-9f10-b716386e7324.png" },
  { name: "Air Côte d'Ivoire", code: "HF", logo: "/assets/figma/5d08059f-2cd4-4dc0-91f7-45a704009675.png" },
  { name: "Air Sénégal", code: "HC", logo: "/assets/figma/86cb5989-e814-47e4-9cb4-5b8e89e4a035.png" },
  { name: "Lufthansa", code: "LH", logo: "/assets/figma/c5e5597b-ebb6-4721-8a69-648dc423e3dc.png" },
  { name: "Brussels Airlines", code: "SN", logo: "/assets/figma/7decbe12-f63b-46cd-8853-013e6b4e394d.png" },
  { name: "RwandAir", code: "WB", logo: "/assets/figma/73c513f3-67c4-4ded-a1d3-fb43ea9cbc45.png" },
  { name: "Kenya Airways", code: "KQ", logo: "/assets/figma/b0fe41fb-2f7f-4bf3-b23b-9913414b4ff3.png" },
];

export const PACKAGES = [
  {
    id: "flights",
    title: "Flight tickets",
    description:
      "Domestic and international flights, one way, return or multi-city, on the airline that suits you.",
    cta: "Get a flight quote",
    href: "/#contact",
    image: "/assets/photos/services/flights-hd.jpg",
  },
  {
    id: "hajj-umrah",
    title: "Hajj & Umrah",
    description:
      "Packages with group flights, visa, hotels near the Haram and a Bangla-speaking guide.",
    cta: "See packages",
    href: "/hajj-umrah",
    image: "/assets/photos/hajj/kaaba-hero.jpg",
  },
  {
    id: "visa",
    title: "Visa support",
    description:
      "Document checklists by country, and a review of your file before you apply.",
    cta: "Check your documents",
    href: "/visa",
    image: "/assets/photos/services/visa-desk.jpg",
  },
  {
    id: "tours",
    title: "Holiday tours",
    description:
      "Holiday packages with a day-by-day plan, such as Turkey, Dubai and Saudi Arabia.",
    cta: "See destinations",
    href: "/#destinations",
    image: "/assets/photos/services/tours.jpg",
  },
  {
    id: "hotels",
    title: "Hotel booking",
    description:
      "Rooms matched to your flight times, location and budget.",
    cta: "Ask for a hotel",
    href: "/#contact",
    image: "/assets/photos/services/hotels.jpg",
  },
  {
    id: "bus",
    title: "Bus tickets",
    description:
      "Coach tickets for the road part of your journey, from the same advisor.",
    cta: "Ask about bus tickets",
    href: "/#contact",
    image: "/assets/photos/services/bus.jpg",
  },
];

export const FORMALITY_STEPS = [
  {
    step: 1 as const,
    tabLabel: "Passport",
    title: "Passport",
    tag: "6 months+",
    description:
      "We verify that your passport is valid for at least 6 months beyond your return date and has blank pages for entry stamps before issuing your ticket.",
    icon: "/assets/generated/step-passport-hd.jpg",
  },
  {
    step: 2 as const,
    tabLabel: "Visa",
    title: "Visa",
    tag: "e-Visa & ETA",
    description:
      "From India e-Visa and OCI to Sri Lanka ETA, Bangladesh, and African destination visas — we check every entry and transit rule and help prepare your file.",
    icon: "/assets/photos/services/visa.jpg",
  },
  {
    step: 3 as const,
    tabLabel: "Embassy",
    title: "Embassy documents",
    tag: "Residents",
    description:
      "Travelling from France with a titre de séjour, récépissé, or travel document? We guide you on prefecture return checks and embassy requirements before you book.",
    icon: "/assets/generated/step-embassy-docs.svg",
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
    value: 25,
    suffix: "",
    label: "Partner airlines",
    icon: "/assets/figma/1293b6ce-c60b-4d74-b8fe-f6df43be0e53.svg",
  },
  {
    value: 19,
    suffix: "",
    label: "Countries served",
    icon: "/assets/figma/f6690002-0cb7-4810-88ee-4a46cfdbe9ba.svg",
  },
];


export const FAQ_TOPICS = [
  { id: "flights", label: "Flights and booking" },
  { id: "payment", label: "Payment" },
  { id: "changes", label: "Changes and refunds" },
  { id: "visa", label: "Visas" },
  { id: "hajj", label: "Hajj and Umrah" },
  { id: "agency", label: "The agency" },
] as const;

export interface FaqItem {
  id: string;
  topic: (typeof FAQ_TOPICS)[number]["id"];
  question: string;
  answer: string;
  /** Shown in the short list on the home page. */
  home?: true;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "booking-quote",
    topic: "flights",
    home: true,
    question: "How do I get a flight quote?",
    answer:
      "Send your route and dates through the quote form, on WhatsApp (+33 7 58 80 35 16) or by phone (+33 9 60 41 94 87). We compare our partner airlines and send you the options, with baggage and change rules for each.",
  },
  {
    id: "baggage-allowance",
    topic: "flights",
    home: true,
    question: "Is checked baggage included?",
    answer:
      "Yes, on the fares we offer. The allowance depends on the airline and route, and every quote states it.",
  },
  {
    id: "destinations",
    topic: "flights",
    question: "Where do you fly to?",
    answer:
      "Mostly Bangladesh, India, Sri Lanka, the Gulf and Africa, and also Europe, North America and Australia. Ask us for any other route.",
  },
  {
    id: "quote-not-booking",
    topic: "flights",
    question: "Is my seat booked when I get a quote?",
    answer:
      "No. Prices and seats can change until the booking is confirmed and paid. A request sent through this website is not a booking.",
  },
  {
    id: "passport-names",
    topic: "flights",
    question: "Do the names on the ticket need to match my passport?",
    answer:
      "Yes, exactly. Check every name, date and route before we issue the ticket. Changing a name afterwards can cost a fee or a new ticket.",
  },
  {
    id: "instalments-cheques",
    topic: "payment",
    home: true,
    question: "Can I pay in instalments or with Chèques Vacances?",
    answer:
      "Yes. You can pay in 2, 3 or 4 instalments with no agency fees. We accept Chèques Vacances at the agency.",
  },
  {
    id: "payment-methods",
    topic: "payment",
    question: "How can I pay?",
    answer: "By Visa, Mastercard or American Express card, bKash, bank transfer, or Chèques Vacances at the agency.",
  },
  {
    id: "total-price",
    topic: "payment",
    question: "Are there hidden fees?",
    answer: "No. We tell you the total price, including taxes and any service fee, before you confirm.",
  },
  {
    id: "flexi-cancellation",
    topic: "changes",
    home: true,
    question: "Can I change or cancel my ticket?",
    answer:
      "Choose a Flexi fare to change your dates, or add cancellation insurance to cancel for any reason.",
  },
  {
    id: "refund",
    topic: "changes",
    question: "Can I get my money back if I do not travel?",
    answer:
      "It depends on the fare. Flexible fares can usually be refunded, with any fee set by the airline. Promotional fares are generally not refunded, but the airport taxes on an unused ticket are.",
  },
  {
    id: "airline-cancels",
    topic: "changes",
    question: "What if the airline cancels or delays my flight?",
    answer:
      "Your rights are set by EU Regulation 261/2004. Contact us with your booking reference and we take it up with the airline.",
  },
  {
    id: "passport-visa",
    topic: "visa",
    home: true,
    question: "Do you check my passport and visa?",
    answer:
      "Yes, before we issue the ticket. We check the 6-month passport rule and help with India e-Visa or OCI, Sri Lanka ETA, Bangladesh visas and French return documents.",
  },
  {
    id: "visa-countries",
    topic: "visa",
    question: "Which visas do you help with?",
    answer:
      "Tourist, family, business and student visas for Australia, Canada, the United Kingdom, the United States, Germany, Switzerland and Qatar. Each country page lists the documents you need.",
  },
  {
    id: "visa-documents",
    topic: "visa",
    question: "How do I send my documents?",
    answer: "Send clear scans on WhatsApp or bring them to our office. We tell you what is missing before you apply.",
  },
  {
    id: "visa-guarantee",
    topic: "visa",
    question: "Can you guarantee my visa?",
    answer: "No. The embassy decides. We check your file so nothing is missing when you apply.",
  },
  {
    id: "hajj-departure",
    topic: "hajj",
    question: "Where do Hajj and Umrah groups leave from?",
    answer: "From Dhaka, on group flights, with a Bangla-speaking guide who stays with the group.",
  },
  {
    id: "hajj-included",
    topic: "hajj",
    question: "What is included in a package?",
    answer:
      "Flights, visa, hotels, meals, transfers, ziyarah tours and a guide. Each package page lists exactly what is included and what is not.",
  },
  {
    id: "hajj-documents",
    topic: "hajj",
    question: "Which documents do I need?",
    answer:
      "A passport valid for at least 6 months with blank pages, your national ID card, recent photos on a white background and a meningitis (ACWY) vaccine certificate.",
  },
  {
    id: "hajj-2027",
    topic: "hajj",
    question: "When is Hajj 2027?",
    answer: "Around 15 May 2027, depending on the moon. Ask us if there are still seats, or register early for 2028.",
  },
  {
    id: "hajj-deposit",
    topic: "hajj",
    question: "Can I get my deposit back?",
    answer: "Once we start your visa, the deposit cannot be refunded. Before that, ask us.",
  },
  {
    id: "paris-hours",
    topic: "agency",
    home: true,
    question: "When is the agency open?",
    answer:
      "Monday to Saturday, 8am to 5pm, at 65 Rue Louis Blanc, 75010 Paris (Metro Louis Blanc, lines 7 and 7bis). No appointment needed.",
  },
  {
    id: "licence",
    topic: "agency",
    question: "Is Euro Bangla Travel a licensed agency?",
    answer:
      "Yes. We are registered with Atout France, IATA accredited, financially guaranteed by APST and a member of Les Entreprises du Voyage.",
  },
];

export const GALLERY_CATEGORIES = ["Our team", "Team outings"] as const;

export interface GalleryPhoto {
  category: (typeof GALLERY_CATEGORIES)[number];
  id: string;
  src: string;
  alt: string;
  /** Real pixel size of the file. */
  width: number;
  height: number;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: "gallery-12", category: "Our team", src: "/assets/photos/gallery/gallery-12.webp", alt: "The team at the Paris agency, in front of the world maps", width: 1169, height: 881 },
  { id: "gallery-10", category: "Team outings", src: "/assets/photos/gallery/gallery-10.webp", alt: "The team and their families in front of the coach before the picnic", width: 1600, height: 1200 },
  { id: "gallery-7", category: "Team outings", src: "/assets/photos/gallery/gallery-7.webp", alt: "Team members on the beach at Deauville, with a football", width: 1600, height: 1200 },
  { id: "gallery-17", category: "Our team", src: "/assets/photos/gallery/gallery-17.webp", alt: "The team in blue shirts sharing pizza at the agency", width: 1170, height: 878 },
  { id: "gallery-15", category: "Team outings", src: "/assets/photos/gallery/gallery-15.webp", alt: "Group photo with the Deauville picnic 2025 banner", width: 1600, height: 1200 },
  { id: "gallery-1", category: "Team outings", src: "/assets/photos/gallery/gallery-1.webp", alt: "Team members waving from the sea at Deauville", width: 1600, height: 1200 },
  { id: "gallery-4", category: "Our team", src: "/assets/photos/gallery/gallery-4.webp", alt: "Team members at their desks in Bangladesh jerseys", width: 1024, height: 769 },
  { id: "gallery-9", category: "Team outings", src: "/assets/photos/gallery/gallery-9.webp", alt: "Handing out gifts on the lawn during the picnic", width: 1024, height: 768 },
  { id: "gallery-3", category: "Team outings", src: "/assets/photos/gallery/gallery-3.webp", alt: "The team in orange shirts on the beach", width: 768, height: 1024 },
  { id: "gallery-13", category: "Team outings", src: "/assets/photos/gallery/gallery-13.webp", alt: "Group photo with the Deauville picnic 2024 banner", width: 1200, height: 1600 },
  { id: "gallery-11", category: "Team outings", src: "/assets/photos/gallery/gallery-11.webp", alt: "An evening meal in the garden after the outing", width: 1600, height: 1200 },
  { id: "gallery-5", category: "Team outings", src: "/assets/photos/gallery/gallery-5.webp", alt: "Group photo on the grass at the Deauville picnic", width: 1600, height: 1066 },
  { id: "gallery-2", category: "Team outings", src: "/assets/photos/gallery/gallery-2.webp", alt: "Team members and children at the picnic", width: 1600, height: 1066 },
  { id: "gallery-14", category: "Team outings", src: "/assets/photos/gallery/gallery-14.webp", alt: "The group beside the coach", width: 1200, height: 1600 },
  { id: "gallery-6", category: "Team outings", src: "/assets/photos/gallery/gallery-6.webp", alt: "Dinner together after dark", width: 768, height: 1024 },
  { id: "gallery-16", category: "Team outings", src: "/assets/photos/gallery/gallery-16.webp", alt: "Handing over a gift under the trees", width: 1600, height: 1066 },
  { id: "gallery-8", category: "Team outings", src: "/assets/photos/gallery/gallery-8.webp", alt: "The team in orange shirts by the sea", width: 768, height: 1024 },
];
