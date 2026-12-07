/**
 * Visa pages content, for applicants applying from Dhaka.
 * Government fees, times and rules checked in December 2026; re-check them regularly.
 */
export interface DocumentGroup {
  id: string;
  label: string;
  items: string[];
}

export interface VisaCountry {
  slug: string;
  name: string;
  code: string;
  intro: string;
  visaTypes: string;
  processingTime: string;
  governmentFee: string;
  stay: string;
  /** Where and how the application is lodged. */
  apply: string;
  /** A restriction applicants must know before paying anything. */
  notice?: string;
  /** Items this country asks for on top of the applicant checklist. */
  extras: string[];
}

export const DOCUMENT_GROUPS: DocumentGroup[] = [
  {
    id: "job",
    label: "Job holder",
    items: [
      "Passport with at least 6 months’ validity and two blank pages",
      "Recent photos to the embassy or VFS specification",
      "Bank statements for the last 6 months",
      "Job letter or NOC on company letterhead",
      "Recent payslips or salary proof",
      "Visiting card, if you have one",
    ],
  },
  {
    id: "business",
    label: "Business owner",
    items: [
      "Passport with at least 6 months’ validity and two blank pages",
      "Recent photos to the embassy or VFS specification",
      "Bank statements for the last 6 months",
      "Valid trade licence",
      "Company letterhead, TIN or memorandum, as the mission asks",
      "Cover letter stating the purpose of travel",
    ],
  },
  {
    id: "student",
    label: "Student",
    items: [
      "Passport with at least 6 months’ validity and two blank pages",
      "Recent photos to the embassy or VFS specification",
      "Student ID and current enrolment letter",
      "Birth certificate",
      "Parents’ bank statements or consent letter, if they sponsor you",
    ],
  },
  {
    id: "family",
    label: "Family visit",
    items: [
      "Passport with at least 6 months’ validity and two blank pages",
      "Recent photos to the embassy or VFS specification",
      "Relationship proof, such as a marriage or birth certificate",
      "Sponsor or host documents, if you are visiting family",
      "Shared financial proof, if someone else funds the trip",
    ],
  },
];

export const VISA_COUNTRIES: VisaCountry[] = [
  {
    slug: "australia",
    name: "Australia",
    code: "au",
    intro: "Visitor, family and student files for Australia from Dhaka. We prepare the ImmiAccount checklist and review your scans before you lodge. Home Affairs decides.",
    visaTypes: "Visitor (600), family, student (500)",
    processingTime: "15 – 30 working days",
    governmentFee: "Visitor from AUD 250, student from AUD 2,500",
    stay: "Visitor: 3, 6 or 12 months",
    apply: "Apply online in ImmiAccount. Give biometrics at the Australian Visa Application Centre (VFS Global) when Home Affairs asks.",
    notice: "A sponsored family visa may require a security bond, generally AUD 5,000 to 15,000 per person.",
    extras: [
      "National ID, and proof of any name change",
      "A separate application for each family member",
      "ImmiAccount details, if you already started an application",
      "Sponsored family: sponsorship form 1149",
      "Student: Confirmation of Enrolment, health cover (OSHC) and your Genuine Student answers",
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    code: "ca",
    intro: "Visitor, super visa and study permit files for Canada from Dhaka. We check your documents before you apply online. Immigration, Refugees and Citizenship Canada decides.",
    visaTypes: "Visitor, super visa, study permit",
    processingTime: "Visitor about 27 days, study about 4 weeks",
    governmentFee: "CAD 100 visitor or CAD 150 study, plus CAD 85 biometrics",
    stay: "Usually 6 months per visit",
    apply: "Apply online in the IRCC portal. After the instruction letter, give biometrics at the VFS Global centre in Gulshan 2.",
    extras: [
      "Forms listed by the portal, including family information",
      "Travel history and itinerary",
      "Invitation letter, if you are visiting someone",
      "Super visa: one year of private medical insurance, medical exam and host income proof",
      "Study permit: letter of acceptance, provincial attestation letter and living funds of CAD 23,448 a year",
    ],
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "gb",
    intro: "Standard visitor, family and student files for the UK from Dhaka. We check your documents before you apply online. UK Visas and Immigration decides.",
    visaTypes: "Standard visitor, family, student",
    processingTime: "Visitor and student 3 weeks, family 12 weeks",
    governmentFee: "GBP 135 (6-month visitor), GBP 558 student",
    stay: "Up to 6 months per visit",
    apply: "Apply online on GOV.UK, then give fingerprints and a photo at the VFS Global centre (Dhaka, Chittagong or Sylhet).",
    extras: [
      "Travel dates, accommodation and expected trip cost",
      "Family visit: your host’s funds, status and relationship proof",
      "Certified English translation of any document in another language",
      "Student: CAS number, health surcharge and living funds held for 28 days",
      "Stays of 6 months or more: tuberculosis test from an approved clinic",
    ],
  },
  {
    slug: "united-states",
    name: "United States",
    code: "us",
    intro: "Visitor and student files for the United States from Dhaka. We help you prepare the DS-160 and your interview documents. The consular officer decides.",
    visaTypes: "B1/B2 visitor, F-1 student",
    processingTime: "Next visitor interview in about 1 month",
    governmentFee: "USD 185, plus USD 350 SEVIS for students",
    stay: "Set by the border officer on arrival",
    apply: "Complete the DS-160 online, pay the fee, book an appointment and attend the interview at the US Embassy in Dhaka.",
    notice: "Bangladeshi B1/B2 applicants may be asked to post a visa bond of USD 10,000 to 20,000. Pay only if the consular officer instructs you to.",
    extras: [
      "DS-160 confirmation page, submitted more than 7 days before the interview",
      "Fee receipt and appointment letter",
      "Square 2 × 2 inch photo taken in the last 6 months",
      "Student: Form I-20, SEVIS receipt and public social media profiles",
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    code: "de",
    intro: "Schengen short-stay and student files for Germany from Dhaka. We check your documents before your appointment. The German Embassy decides.",
    visaTypes: "Schengen short stay, student",
    processingTime: "15 working days after your appointment",
    governmentFee: "EUR 90 short stay, EUR 75 student",
    stay: "Short stay: up to 90 days",
    apply: "Short stay: fill in the VIDEX form and submit at VFS Global. Students register first on the German consular services portal.",
    notice: "Appointment slots are limited and usually open once a month. Plan early; you can apply up to 6 months before travel.",
    extras: [
      "Travel medical insurance of at least EUR 30,000 for the whole Schengen area",
      "Flight reservation, hotel booking, travel plan and cover letter",
      "Personal tax return",
      "Family visit: invitation letter and host’s passport and residence permit",
      "Student: admission, blocked account of EUR 11,904 or other funding, and language proof",
    ],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    code: "ch",
    intro: "Schengen short-stay and student files for Switzerland from Dhaka. We check your documents before your appointment. The Swiss authorities decide.",
    visaTypes: "Schengen short stay, student",
    processingTime: "Up to 15 days; student about 3 months",
    governmentFee: "EUR 90 short stay, student visa free",
    stay: "Short stay: up to 90 days",
    apply: "Book online, then submit in person at the Embassy of Switzerland in Gulshan 2.",
    notice: "In high season the wait for an appointment can reach 2 months.",
    extras: [
      "Travel medical insurance of at least EUR 30,000 for the whole Schengen area",
      "TIN and tax return receipts for the last 3 years",
      "Flight reservation and proof of accommodation",
      "Family visit: signed invitation letter and host’s ID or residence permit",
      "Student: apostilled certificates, admission with tuition paid and police clearance",
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    code: "qa",
    intro: "Tourist and family visit files for Qatar from Dhaka. We check your documents before the application is sent. The Qatari authorities decide.",
    visaTypes: "Hayya tourist, family visit",
    processingTime: "No fixed processing time",
    governmentFee: "QAR 100 tourist, plus health insurance",
    stay: "Tourist 30 days, family visit 1 month",
    apply: "Tourist visa: apply online on Hayya. Family visit: your sponsor in Qatar applies through the Metrash app.",
    extras: [
      "Return flight ticket",
      "Hotel booking, or your host’s details",
      "Health insurance from an approved Qatari insurer",
      "Family visit: sponsor’s Qatar ID, salary proof and relationship proof",
    ],
  },
];
