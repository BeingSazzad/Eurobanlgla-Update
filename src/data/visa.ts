/**
 * Visa pages content, for applicants applying from Dhaka.
 * Government fees, times and rules checked in December 2026; re-check them regularly.
 */
/** The visa a trip purpose leads to. */
export type RouteKey = "visit" | "business" | "student" | "family";

export interface ApplicantChoice {
  id: string;
  label: string;
  items: string[];
}

/** Everything that differs between a visit, a business, a study and a family application. */
export interface VisaRoute {
  visa: string;
  governmentFee: string;
  stay: string;
  /** Where and how the application is lodged. */
  apply: string;
  /** A restriction applicants must know before paying anything. */
  notice?: string;
  /** Items this country asks for on top of the applicant checklist. */
  extras: string[];
}

export interface VisaCountry {
  slug: string;
  name: string;
  code: string;
  intro: string;
  visaTypes: string;
  /**
   * True only where a family visit is its own visa. Elsewhere it is the same visitor
   * visa as tourism, so it is not offered as a separate choice.
   */
  separateFamilyVisa?: boolean;
  /** A country without a student route has no study option. */
  routes: { visit: VisaRoute; business: VisaRoute; student?: VisaRoute; family: VisaRoute };
}

/** Every applicant needs these. */
export const BASE_DOCUMENTS = [
  "Passport with at least 6 months’ validity and two blank pages",
  "Recent photos to the embassy or VFS specification",
];

/** Why you are going: decides the visa, and adds the documents for that kind of trip. */
export const PURPOSES: (ApplicantChoice & { route: RouteKey })[] = [
  { id: "tourist", label: "Tourist", route: "visit", items: [] },
  {
    id: "family",
    label: "Family visit",
    route: "family",
    items: [
      "Relationship proof, such as a marriage or birth certificate",
      "Sponsor or host documents",
      "Shared financial proof, if someone else funds the trip",
    ],
  },
  {
    id: "business",
    label: "Business",
    route: "business",
    items: [
      "Invitation letter from the company you are visiting",
      "Letter from your own company explaining the trip",
      "Trade licence, or job letter or NOC",
    ],
  },
  {
    id: "study",
    label: "Study",
    route: "student",
    items: [
      "Academic certificates and transcripts",
      "Birth certificate",
      "Parents’ bank statements or consent letter, if they sponsor you",
    ],
  },
];

/** The proof of income and ties asked from a tourist or family visitor, by what they do. */
export const OCCUPATIONS = [
  { id: "job", label: "Job holder", proof: "Job letter or NOC, payslips, 6 months of bank statements" },
  { id: "business", label: "Business owner", proof: "Trade licence, TIN or memorandum, 6 months of bank statements" },
  { id: "student", label: "Student", proof: "Student ID, enrolment letter, sponsor’s bank statements" },
];

const SCHENGEN_INSURANCE = "Travel medical insurance of at least EUR 30,000 for the whole Schengen area";

const AU_APPLY =
  "Apply online in ImmiAccount. Give biometrics at the Australian Visa Application Centre (VFS Global) when Home Affairs asks.";
const AU_EXTRAS = [
  "National ID, and proof of any name change",
  "A separate application for each family member",
  "ImmiAccount details, if you already started an application",
];

const CA_APPLY =
  "Apply online in the IRCC portal. After the instruction letter, give biometrics at the VFS Global centre in Gulshan 2.";
const CA_EXTRAS = ["Forms listed by the portal, including family information", "Travel history and itinerary"];

const GB_APPLY =
  "Apply online on GOV.UK, then give fingerprints and a photo at the VFS Global centre (Dhaka, Chittagong or Sylhet).";
const GB_TRANSLATION = "Certified English translation of any document in another language";
const GB_VISIT = {
  visa: "Standard visitor visa",
  governmentFee: "GBP 135 for 6 months",
  stay: "Up to 6 months per visit",
  apply: GB_APPLY,
};

const US_APPLY =
  "Complete the DS-160 online, pay the fee, book an appointment and attend the interview at the US Embassy in Dhaka.";
const US_EXTRAS = [
  "DS-160 confirmation page, submitted more than 7 days before the interview",
  "Fee receipt and appointment letter",
  "Square 2 × 2 inch photo taken in the last 6 months",
];
const US_VISIT = {
  visa: "B1/B2 visitor visa",
  governmentFee: "USD 185, plus USD 250 visa integrity fee where charged",
  stay: "Set by the border officer on arrival",
  apply: US_APPLY,
  notice:
    "Bangladeshi B1/B2 applicants may be asked to post a visa bond of USD 10,000 to 20,000. Pay only if the consular officer instructs you to.",
};

const DE_VISIT = {
  visa: "Schengen short-stay visa",
  governmentFee: "EUR 90",
  stay: "Up to 90 days",
  apply: "Fill in the VIDEX form and submit your file at VFS Global.",
  notice: "Appointment slots are limited and usually open once a month. Plan early; you can apply up to 6 months before travel.",
};
const DE_EXTRAS = [SCHENGEN_INSURANCE, "Flight reservation, hotel booking, travel plan and cover letter", "Personal tax return"];

const CH_APPLY = "Book online, then submit in person at the Embassy of Switzerland in Gulshan 2.";
const CH_NOTICE = "In high season the wait for an appointment can reach 2 months.";
const CH_VISIT = {
  visa: "Schengen short-stay visa",
  governmentFee: "EUR 90",
  stay: "Up to 90 days",
  apply: CH_APPLY,
  notice: CH_NOTICE,
};
const CH_EXTRAS = [SCHENGEN_INSURANCE, "TIN and tax return receipts for the last 3 years", "Flight reservation and proof of accommodation"];

export const VISA_COUNTRIES: VisaCountry[] = [
  {
    slug: "australia",
    name: "Australia",
    code: "au",
    intro: "Visitor, family and student files for Australia from Dhaka. We prepare the ImmiAccount checklist and review your scans before you lodge. Home Affairs decides.",
    visaTypes: "Visitor (600), business, family, student (500)",
    routes: {
      visit: {
        visa: "Visitor visa (subclass 600)",
        governmentFee: "From AUD 250",
        stay: "3, 6 or 12 months",
        apply: AU_APPLY,
        extras: AU_EXTRAS,
      },
      student: {
        visa: "Student visa (subclass 500)",
        governmentFee: "From AUD 2,500",
        stay: "For your course",
        apply: AU_APPLY,
        extras: ["Confirmation of Enrolment, health cover (OSHC) and your Genuine Student answers", ...AU_EXTRAS],
      },
      business: { visa: "Visitor visa (subclass 600), business stream", governmentFee: "From AUD 250", stay: "Usually up to 3 months", apply: AU_APPLY, extras: AU_EXTRAS },
      family: {
        visa: "Visitor visa (subclass 600)",
        governmentFee: "From AUD 250",
        stay: "3, 6 or 12 months",
        apply: AU_APPLY,
        notice: "The sponsored family stream may require a security bond, generally AUD 5,000 to 15,000 per person.",
        extras: ["Sponsorship form 1149, if your family sponsors you", ...AU_EXTRAS],
      },
    },
  },
  {
    slug: "canada",
    name: "Canada",
    code: "ca",
    intro: "Visitor, super visa and study permit files for Canada from Dhaka. We check your documents before you apply online. Immigration, Refugees and Citizenship Canada decides.",
    visaTypes: "Visitor, business, super visa, study permit",
    routes: {
      visit: {
        visa: "Visitor visa",
        governmentFee: "CAD 100, plus CAD 85 biometrics",
        stay: "Usually 6 months per visit",
        apply: CA_APPLY,
        extras: CA_EXTRAS,
      },
      student: {
        visa: "Study permit",
        governmentFee: "CAD 150, plus CAD 85 biometrics",
        stay: "For your study programme",
        apply: CA_APPLY,
        extras: ["Letter of acceptance, provincial attestation letter and living funds of CAD 23,448 a year", ...CA_EXTRAS],
      },
      business: { visa: "Visitor visa (business visitor)", governmentFee: "CAD 100, plus CAD 85 biometrics", stay: "Usually 6 months per visit", apply: CA_APPLY, extras: CA_EXTRAS },
      family: {
        visa: "Visitor visa or super visa",
        governmentFee: "CAD 100, plus CAD 85 biometrics",
        stay: "Usually 6 months; longer on a super visa",
        apply: CA_APPLY,
        extras: [
          "Invitation letter from the person you are visiting",
          "Super visa: one year of private medical insurance, medical exam and host income proof",
          ...CA_EXTRAS,
        ],
      },
    },
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "gb",
    intro: "Standard visitor, family and student files for the UK from Dhaka. We check your documents before you apply online. UK Visas and Immigration decides.",
    visaTypes: "Standard visitor, business, family, student",
    routes: {
      visit: { ...GB_VISIT, extras: ["Travel dates, accommodation and expected trip cost", GB_TRANSLATION] },
      student: {
        visa: "Student visa",
        governmentFee: "GBP 558, plus health surcharge",
        stay: "For your course",
        apply: GB_APPLY,
        extras: [
          "CAS number and living funds held for 28 days",
          "Tuberculosis test from an approved clinic, for courses of 6 months or more",
          GB_TRANSLATION,
        ],
      },
      business: { ...GB_VISIT, extras: ["Travel dates, accommodation and expected trip cost", GB_TRANSLATION] },
      family: {
        ...GB_VISIT,
        extras: [
          "Your host’s funds and immigration status",
          "Travel dates, accommodation and expected trip cost",
          GB_TRANSLATION,
          "To join family long term you need a family visa instead",
        ],
      },
    },
  },
  {
    slug: "united-states",
    name: "United States",
    code: "us",
    intro: "Visitor and student files for the United States from Dhaka. We help you prepare the DS-160 and your interview documents. The consular officer decides.",
    visaTypes: "B1/B2 visitor and business, F-1 student",
    routes: {
      visit: { ...US_VISIT, extras: US_EXTRAS },
      student: {
        visa: "F-1 student visa",
        governmentFee: "USD 185, plus USD 350 SEVIS and USD 250 visa integrity fee where charged",
        stay: "Set by the border officer on arrival",
        apply: US_APPLY,
        extras: ["Form I-20, SEVIS receipt and public social media profiles", ...US_EXTRAS],
      },
      business: { ...US_VISIT, extras: US_EXTRAS },
      family: { ...US_VISIT, extras: US_EXTRAS },
    },
  },
  {
    slug: "germany",
    name: "Germany",
    code: "de",
    intro: "Schengen short-stay and student files for Germany from Dhaka. We check your documents before your appointment. The German Embassy decides.",
    visaTypes: "Schengen short stay and business, student",
    routes: {
      visit: { ...DE_VISIT, extras: DE_EXTRAS },
      student: {
        visa: "Student visa",
        governmentFee: "EUR 75",
        stay: "For your studies",
        apply: "Register first on the German consular services portal.",
        extras: ["Admission, blocked account of EUR 11,904 or other funding, and language proof"],
      },
      business: { ...DE_VISIT, extras: DE_EXTRAS },
      family: { ...DE_VISIT, extras: ["Invitation letter and host’s passport and residence permit", ...DE_EXTRAS] },
    },
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    code: "ch",
    intro: "Schengen short-stay and student files for Switzerland from Dhaka. We check your documents before your appointment. The Swiss authorities decide.",
    visaTypes: "Schengen short stay and business, student",
    routes: {
      visit: { ...CH_VISIT, extras: CH_EXTRAS },
      student: {
        visa: "Student visa",
        governmentFee: "Free",
        stay: "For your studies",
        apply: CH_APPLY,
        notice: CH_NOTICE,
        extras: ["Apostilled certificates, admission with tuition paid and police clearance"],
      },
      business: { ...CH_VISIT, extras: CH_EXTRAS },
      family: { ...CH_VISIT, extras: ["Signed invitation letter and host’s ID or residence permit", ...CH_EXTRAS] },
    },
  },
  {
    slug: "qatar",
    name: "Qatar",
    code: "qa",
    intro: "Tourist and family visit files for Qatar from Dhaka. We check your documents before the application is sent. The Qatari authorities decide.",
    visaTypes: "Hayya tourist, business, family visit",
    separateFamilyVisa: true,
    routes: {
      visit: {
        visa: "Hayya tourist visa",
        governmentFee: "QAR 100, plus health insurance",
        stay: "30 days",
        apply: "Apply online on Hayya.",
        extras: ["Return flight ticket", "Hotel booking, or your host’s details", "Health insurance from an approved Qatari insurer"],
      },
      business: {
        visa: "Business visit visa",
        governmentFee: "Confirmed before you apply",
        stay: "Confirmed before you apply",
        apply: "The company hosting you in Qatar applies for you.",
        extras: ["Return flight ticket", "Health insurance from an approved Qatari insurer"],
      },
      family: {
        visa: "Family visit visa",
        governmentFee: "Confirmed before you apply",
        stay: "1 month",
        apply: "Your sponsor in Qatar applies through the Metrash app.",
        extras: [
          "Sponsor’s Qatar ID and salary proof",
          "Return flight ticket",
          "Health insurance from an approved Qatari insurer",
        ],
      },
    },
  },
];

export const getVisaCountry = (slug: string) => VISA_COUNTRIES.find((c) => c.slug === slug);
