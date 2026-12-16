/** One source for the legal pages: the routes, the footer links and the text. */
export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPage {
  /** Search snippet, when the intro is too long or too short to serve as one. */
  metaDescription?: string;
  title: string;
  linkLabel: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = "December 2026";

const CONTACT: LegalSection = {
  heading: "Contact us",
  paragraphs: [
    "Euro Bangla Travel, 65 Rue Louis Blanc, 75010 Paris, France.",
    "Bookings by phone or WhatsApp at +33 7 58 80 35 16 or +33 7 53 90 18 13, landline +33 9 60 41 94 87, email eurobanglatravel@yahoo.com.",
    "Open daily from 10 AM to 9 PM (Paris time).",
  ],
};

export const LEGAL_PAGES: Record<string, LegalPage> = {
  "privacy-policy": {
    title: "Privacy Policy",
    metaDescription: "How Euro Bangla Travel collects and uses your personal data, and your rights under the GDPR and French data protection law.",
    linkLabel: "Privacy policy",
    intro:
      "What personal data Euro Bangla Travel collects, why we use it, and your rights under the GDPR and French data protection law.",
    sections: [
      {
        heading: "Who is responsible for your data",
        paragraphs: [
          "Euro Bangla Travel, 65 Rue Louis Blanc, 75010 Paris, is the controller of the personal data described here.",
        ],
      },
      {
        heading: "What we collect",
        bullets: [
          "Contact details: name, phone number, email address.",
          "Trip details: destination, travel dates, number of travellers and your message.",
          "Booking details, when you book: passenger names as on the passport, date of birth, nationality, passport and visa information.",
          "Payment records needed for invoicing and accounting.",
        ],
      },
      {
        heading: "Why we use it",
        bullets: [
          "To answer your enquiry and prepare a quotation (steps taken at your request before a contract).",
          "To book, issue and manage your tickets and travel services (performance of the contract).",
          "To meet accounting, tax, security and border-control obligations (legal obligation).",
          "To protect our business against fraud and disputes (legitimate interest).",
        ],
      },
      {
        heading: "Who receives it",
        paragraphs: [
          "We share only what is needed with airlines, hotels, transport operators, insurers, booking systems, consulates or visa services and payment providers, and with authorities where the law requires it.",
          "Some of them are located outside the European Union, in particular in your destination country. Transfers take place because they are necessary to perform your booking, or with other safeguards provided by the GDPR.",
          "We never sell your personal data.",
        ],
      },
      {
        heading: "How long we keep it",
        bullets: [
          "Enquiries that do not lead to a booking: up to 3 years after our last contact.",
          "Booking files: for the length of the legal limitation periods.",
          "Accounting records: 10 years.",
        ],
      },
      {
        heading: "Cookies and local storage",
        paragraphs: [
          "This website stores your cookie banner choice in your browser so that we do not ask again. It does not use advertising or analytics cookies.",
          "The map on the contact page comes from Google Maps, which sets its own cookies. The map loads only if you accept cookies or click Show map.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask to access, correct or delete your data, to restrict or object to its use, to receive a portable copy, and to give instructions about your data after death. Write to eurobanglatravel@yahoo.com. We reply within one month.",
          "You can also lodge a complaint with the French data protection authority, the CNIL (www.cnil.fr).",
        ],
      },
      CONTACT,
    ],
  },
  "terms-and-conditions": {
    title: "Terms and Conditions",
    linkLabel: "Terms and conditions",
    intro:
      "These terms apply to air tickets and travel services sold by Euro Bangla Travel, and to the use of this website.",
    sections: [
      {
        heading: "Quotations and bookings",
        paragraphs: [
          "Prices and availability in a quotation can change until the booking is confirmed and paid. A quote request sent through this website is not a booking.",
          "Check every passenger name, date and route before the ticket is issued. Names must match the passport exactly.",
        ],
      },
      {
        heading: "Prices and payment",
        paragraphs: [
          "We tell you the total price, including taxes and any service fee, before you confirm.",
          "You can pay in 2, 3 or 4 instalments with no agency fees.",
        ],
      },
      {
        heading: "Carrier and supplier conditions",
        paragraphs: [
          "Each ticket is subject to the conditions of the operating carrier, including fare rules, baggage allowance, check-in deadlines, changes, cancellation fees and validity. Hotels, transport and other services follow their own suppliers' conditions.",
        ],
      },
      {
        heading: "Passports, visas and health",
        paragraphs: [
          "You are responsible for holding a valid passport, visas, transit authorisations and any required health documents. Our advice is given in good faith, but entry decisions belong to the authorities of each country.",
        ],
      },
      {
        heading: "Delays, cancellations and baggage",
        paragraphs: [
          "Your rights in case of denied boarding, cancellation or long delay are set by Regulation (EC) 261/2004. Liability for passengers and baggage on international flights is governed by the Montreal Convention.",
        ],
      },
      {
        heading: "Right of withdrawal",
        paragraphs: [
          "Under French consumer law, passenger transport tickets and travel services booked for a specific date do not carry a 14-day right of withdrawal. Changes and refunds follow our Refund Policy.",
        ],
      },
      {
        heading: "Use of this website",
        paragraphs: [
          "Destination guides and travel advice on this site are indicative. Entry rules change, so confirm them before you travel. Text, logos and our own photos may not be reused without permission.",
        ],
      },
      {
        heading: "Complaints and governing law",
        paragraphs: [
          "Send complaints to us first, in writing, with your booking reference. These terms are governed by French law, without removing any protection the law gives you as a consumer.",
        ],
      },
      CONTACT,
    ],
  },
  "refund-policy": {
    title: "Refund and Cancellation Policy",
    linkLabel: "Refund policy",
    intro:
      "What you get back depends on the fare conditions of your ticket and the conditions of each supplier. We explain them before you confirm.",
    sections: [
      {
        heading: "Air tickets",
        bullets: [
          "Flexible fares can usually be changed or refunded, with any fee or fare difference set by the airline.",
          "Promotional and non-refundable fares are generally not refunded.",
          "Missing a flight (no-show) can cancel the rest of the itinerary.",
        ],
      },
      {
        heading: "Taxes on unused tickets",
        paragraphs: [
          "If you do not fly, the airport taxes and charges that depend on your boarding are refundable, even on a non-refundable fare.",
        ],
      },
      {
        heading: "Cancellation by the airline",
        paragraphs: [
          "If the airline cancels your flight, you can choose a refund or re-routing as provided by Regulation (EC) 261/2004. We help you make the request.",
        ],
      },
      {
        heading: "Hajj, Umrah and package travel",
        paragraphs: [
          "Cancellation fees for a package are stated in your booking contract. If the organiser cancels the package, you are refunded under the rules of the French Tourism Code.",
        ],
      },
      {
        heading: "Visa and service fees",
        paragraphs: [
          "Consular fees and fees for work already carried out are generally not refundable, including when a visa is refused.",
        ],
      },
      {
        heading: "Cancellation insurance",
        paragraphs: [
          "If you add cancellation insurance at booking, you can cancel according to the terms of that policy.",
        ],
      },
      {
        heading: "How to request a refund",
        paragraphs: [
          "Contact us with your booking reference and passenger names. We forward the request to the airline or supplier. The time to receive the money depends on them, and refunds go back to the original payment method where possible.",
        ],
      },
      CONTACT,
    ],
  },
  // The CC BY and CC BY-SA licences require these credits; list only photos the site still uses
  "photo-credits": {
    title: "Photo Credits",
    linkLabel: "Photo credits",
    intro:
      "Who took the photos on this site that are not our own, and the licence each one is used under. They come from Wikimedia Commons, resized and cropped to fit the site.",
    sections: [
      {
        heading: "Visa country photos",
        bullets: [
          "Palace of Westminster by Grizzlyil (CC BY 4.0)",
          "Elizabeth Tower by Dietmar Rabich (CC BY-SA 4.0)",
          "Brooklyn Bridge and Lower Manhattan by John Cunniff (CC BY 2.0)",
          "Statue of Liberty by Dietmar Rabich (CC BY-SA 4.0)",
          "Sydney Opera House by Dietmar Rabich (CC BY-SA 4.0)",
          "Sydney Opera House with Tall Ship by BenAveling (CC BY-SA 3.0)",
          "Schloss Neuschwanstein by Thomas Wolf, www.foto-tw.de (CC BY-SA 3.0 DE)",
          "Matterhorn and Riffelhorn by Ximonic, Simo Räsänen (CC BY-SA 4.0)",
          "Moraine Lake by Ezra Jeffrey-Comeau (CC0)",
          "Doha skyline by Zairon (CC BY 4.0)",
        ],
      },
      {
        heading: "Hajj and Umrah photos",
        bullets: [
          "Kaaba by Adli Wahid (CC BY-SA 4.0)",
          "Green Dome by TheHadiRahim (CC0)",
          "Madinah umbrellas by King Eliot (CC BY-SA 4.0)",
          "Masjid al-Haram in Ramadan by Indonesiagood (CC BY 4.0)",
          "Mina tents by Arisdp (CC BY-SA 3.0)",
          "Tawaf by Basheer Olakara (CC BY 2.0)",
        ],
      },
      {
        heading: "Bus photo and flags",
        bullets: [
          "Mercedes-Benz coach by Matti Blume (CC BY-SA 4.0)",
          "Country flags from the flag-icons project by Panayiotis Lipiridis (MIT licence)",
        ],
      },
    ],
  },
};

export const getLegalPage = (slug: string) => LEGAL_PAGES[slug];
