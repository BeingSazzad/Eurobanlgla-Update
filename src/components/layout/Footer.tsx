"use client";

import { EMAIL, EMAIL_HREF, MAPS_URL, PHONE, PHONE_HREF, SOCIAL, LANDLINE, LANDLINE_HREF, BOOKING_LINES } from "@/config/contact";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ASSETS } from "@/data/site";
import { LEGAL_PAGES } from "@/data/legal";
import OfficePhoneIcon from "@/components/ui/OfficePhoneIcon";

/** Two short columns of real pages: what we sell, then who we are. Legal links sit in the bottom bar. */
const LINK_COLUMNS = [
  {
    title: "Services",
    links: [
      ["/hajj-umrah#hajj", "Hajj packages"],
      ["/hajj-umrah#umrah", "Umrah packages"],
      ["/visa", "Visa assistance"],
      ["/contact", "Flight quote"],
    ],
  },
  {
    title: "Agency",
    links: [
      ["/about", "About us"],
      ["/gallery", "Gallery"],
      ["/faq", "FAQs"],
      ["/contact", "Contact"],
    ],
  },
] as const;

const HEADING = "type-label text-white";
const LINK = "inline-block py-2.5 text-white/70 transition-[color,transform] duration-200 hover:text-white motion-safe:hover:translate-x-0.5 lg:py-1.5";
const CONTACT_ROW = "group flex items-center gap-2.5 py-2.5 transition-colors duration-200 hover:text-white lg:py-1.5";
const CONTACT_ICON = "h-4 w-4 shrink-0 text-white/45 transition-colors duration-150 group-hover:text-white";

const SOCIAL_ICON_LINKS = [
  {
    label: "Follow Euro Bangla on Facebook",
    href: SOCIAL.facebook,
    type: "facebook" as const,
  },
  {
    label: "Follow Euro Bangla on Instagram",
    href: SOCIAL.instagram,
    type: "instagram" as const,
  },
  {
    label: "Follow Euro Bangla on X",
    href: SOCIAL.x,
    type: "x" as const,
  },
  {
    label: "Subscribe to Euro Bangla on YouTube",
    href: SOCIAL.youtube,
    type: "youtube" as const,
  },
];

const PAYMENT_CARDS = [
  { name: "Visa", src: "/assets/payments/visa.svg" },
  { name: "Mastercard", src: "/assets/payments/master.svg" },
  { name: "American Express", src: "/assets/payments/american_express.svg" },
];

const PLANE = "M0 -6 L2 -1 L9 1 L9 3 L2 2 L1 6 L3 8 L3 9 L0 8 L-3 9 L-3 8 L-1 6 L-2 2 L-9 3 L-9 1 L-2 -1 Z";
const FOOTER_ROUTE = "M0 80C260 54 520 38 760 38S1180 48 1440 80";

export default function Footer() {
  // The "Talk to an advisor" band belongs to the home page only.
  const isHome = usePathname() === "/";

  return (
    // Off home the rounded top overlaps the page, so no white strip shows between them
    <footer className={`relative text-white ${isHome ? "bg-white" : "-mt-8"}`}>
      {/* Straight dark edge at the band's mid-height: the cards sit half on the page, half on the footer */}
      {isHome && (
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 top-1/2 rounded-t-[32px] bg-[#050c1a]"
          />
            <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[minmax(0,350px)_minmax(0,1fr)]">
                <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white/20 bg-navy shadow-[0_24px_50px_-14px_rgba(5,12,26,0.42)]">
                  <img
                    src={ASSETS.parisAgencyPhoto}
                    alt="The Euro Bangla Travel team at the Paris agency"
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_30%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, transparent 48%, rgba(9, 28, 58, 0.7) 75%, rgba(15, 63, 138, 0.96) 92%, #0066cc 100%)",
                    }}
                  />
                </div>

                <div
                  className="relative overflow-hidden rounded-2xl border border-white/20 p-7 shadow-[0_24px_50px_-14px_rgba(9,28,58,0.52),inset_0_1px_0_rgba(255,255,255,0.22)] sm:p-9 lg:p-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle 340px at 88% 20%, rgba(125, 211, 252, 0.28), transparent 72%), linear-gradient(128deg, #0b2d6b 0%, #0f469e 42%, #0066cc 78%, #1d7ae8 100%)",
                  }}
                >
                  {/* Wireframe globe: meridians and parallels, fading toward the text */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 200"
                    fill="none"
                    stroke="#fff"
                    strokeOpacity="0.28"
                    className="pointer-events-none absolute -right-16 top-1/2 hidden h-[340px] w-[340px] -translate-y-1/2 sm:block"
                    style={{
                      maskImage: "linear-gradient(90deg, transparent 0%, #000 75%)",
                      WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 75%)",
                    }}
                  >
                    <g transform="rotate(-18 100 100)">
                      <circle cx="100" cy="100" r="96" />
                      <ellipse cx="100" cy="100" rx="72" ry="96" />
                      <ellipse cx="100" cy="100" rx="40" ry="96" />
                      <path d="M100 4v192M4 100h192M17 52h166M17 148h166M52 17h96M52 183h96" />
                    </g>
                    {/* A plane flying along one of the globe's own meridians; hidden for reduced motion */}
                    <g transform="rotate(-18 100 100)">
                      <g fill="#fff" stroke="none" className="motion-reduce:hidden">
                        <path d={PLANE} transform="rotate(90)" />
                        <animateMotion
                          dur="12s"
                          rotate="auto"
                          repeatCount="indefinite"
                          path="M60 100a40 96 0 1 0 80 0a40 96 0 1 0 -80 0"
                        />
                      </g>
                    </g>
                  </svg>

                  <div className="relative z-10 max-w-[560px]">
                    <h2 className="type-h2 font-display font-bold text-white">
                      Talk to an advisor
                    </h2>
                    <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed text-on-dark">
                      Questions about a fare, a visa or your booking?
                      <span className="block">Call or WhatsApp us to book.</span>
                    </p>

                    {/* Direct channels: one tap to call or chat, nothing to type */}
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                      <a
                        href={PHONE_HREF}
                        className="btn btn-light"
                      >
                        <Phone className="h-4 w-4 text-brand" />
                        <span>Call</span>
                        <span className="tabular-nums">{PHONE}</span>
                      </a>
                      <a
                        href={BOOKING_LINES[1].whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                      >
                        <MessageCircle className="h-4 w-4 text-success" />
                        <span>WhatsApp</span>
                        <span className="tabular-nums">{BOOKING_LINES[1].number}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      )}

      <div
        className={`relative overflow-hidden bg-[#050c1a] pb-10 ${
          isHome
            ? "-mt-px pt-16 sm:pt-24"
            : "rounded-t-[32px] pt-20 sm:pt-28"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 45% at 18% 50%, rgba(21, 88, 176, 0.30) 0%, rgba(11, 40, 89, 0.14) 48%, transparent 74%)",
        }}
      >
        {/* Faint dotted world map, brightest in the middle and gone at every edge */}
        <img
          src="/assets/world-dotted-map.svg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.04] brightness-0 invert [mask-image:radial-gradient(ellipse_70%_52%_at_60%_32%,black_0%,transparent_78%)]"
        />
        <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-[1fr_1fr_1.6fr] md:gap-x-8 lg:grid-cols-3 lg:gap-10 xl:grid-cols-[1.3fr_0.7fr_0.7fr_1.25fr_0.6fr] xl:gap-8">
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <a href="#top" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-md ring-2 ring-white/20">
                  <img
                    src={ASSETS.logoFooter}
                    alt="Euro Bangla"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <span className="font-display text-[20px] font-bold tracking-tight text-white">
                  Euro <span className="text-accent">Bangla</span> Travel
                </span>
              </a>

              <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-white/70">
                Flights, Hajj &amp; Umrah, visas, tours, hotels and bus tickets. A Paris travel agency since 2019.
              </p>

              <div className="mt-5 flex items-center gap-2">
                {SOCIAL_ICON_LINKS.map((item) => (
                  <a
                    key={item.type}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-[color,background-color,border-color,transform] duration-200 motion-safe:hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    {item.type === "facebook" && (
                      <img
                        src="/assets/figma/0fb32a60-662b-46b7-910a-35edba56e70d.svg"
                        alt=""
                        className="h-3.5 w-3.5"
                      />
                    )}
                    {item.type === "instagram" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <rect width="18" height="18" x="3" y="3" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                    {item.type === "x" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    )}
                    {item.type === "youtube" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <rect width="20" height="14" x="2" y="5" rx="4" />
                        <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>

            {LINK_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className={HEADING}>{column.title}</h2>
                <ul className="mt-2 text-[14px] font-medium lg:mt-3 lg:space-y-1">
                  {column.links.map(([href, label]) => (
                    <li key={label}>
                      <Link href={href} className={LINK}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 md:col-span-1 md:block">
              <div className="min-w-0">
              <h2 className={HEADING}>Contact</h2>
              {/* Ways to reach us first, then the office; the hours sit under the address they belong to */}
              <ul className="mt-2 text-[14px] font-medium text-white/85 lg:mt-3 lg:space-y-1">
                <li>
                  <a href={PHONE_HREF} className={`${CONTACT_ROW} tabular-nums`}>
                    <Phone className={CONTACT_ICON} />
                    <span>{PHONE}</span>
                  </a>
                </li>
                <li>
                  <a href={BOOKING_LINES[1].whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${BOOKING_LINES[1].number}`} className={`${CONTACT_ROW} tabular-nums`}>
                    <span aria-hidden="true" className={`${CONTACT_ICON} bg-current [mask:url('/assets/whatsapp-mono.svg')_center/contain_no-repeat]`} />
                    <span>{BOOKING_LINES[1].number}</span>
                  </a>
                </li>
                <li>
                  <a href={LANDLINE_HREF} aria-label={`Landline ${LANDLINE}`} className={CONTACT_ROW}>
                    <OfficePhoneIcon className={CONTACT_ICON} />
                    <span>{LANDLINE}</span>
                  </a>
                </li>
                <li>
                  <a href={EMAIL_HREF} className={CONTACT_ROW}>
                    <Mail className={CONTACT_ICON} />
                    <span className="min-w-0 break-words">{EMAIL}</span>
                  </a>
                </li>
                <li className="lg:pt-2">
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${CONTACT_ROW} items-start`}>
                    <MapPin className={`${CONTACT_ICON} mt-0.5`} />
                    <span>
                      65 Rue Louis Blanc, 75010 Paris
                      <span className="mt-0.5 block text-[13px] font-normal text-white/50">Daily, 10 AM – 9 PM</span>
                    </span>
                  </a>
                </li>
              </ul>
              </div>
              <div className="text-left md:hidden">
                <h2 className={HEADING}>Authorized by</h2>
                <img src="/assets/brand/iata-white.png" alt="IATA" className="mt-3 h-12 w-auto object-contain" />
              </div>
            </div>

            <div className="col-span-2 hidden md:col-span-3 md:block lg:col-span-1">
              <h2 className={HEADING}>Authorized by</h2>
              <span className="mt-4 inline-flex items-center">
                <img
                  src="/assets/brand/iata-white.png"
                  alt="IATA"
                  className="h-16 w-auto object-contain"
                />
              </span>
            </div>
          </div>

          <div className="relative mt-10 sm:mt-14">
            {/* One flight arcing over the wordmark, edge to edge of the screen; the footer clips the overflow on phones */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 220"
              className="pointer-events-none absolute left-1/2 top-0 w-[max(100vw,760px)] -translate-x-1/2 -translate-y-[24%]"
            >
              <defs>
                <linearGradient id="footer-route" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
                  <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0" />
                  <stop offset="25%" stopColor="#7dd3fc" stopOpacity="0.35" />
                  <stop offset="75%" stopColor="#7dd3fc" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={FOOTER_ROUTE} fill="none" stroke="url(#footer-route)" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
              {/* A plane flies the route on a loop; hidden for reduced motion */}
              <g className="motion-reduce:hidden">
                <path d={PLANE} fill="#7dd3fc" transform="rotate(90) scale(1.4)" />
                <animateMotion dur="16s" rotate="auto" repeatCount="indefinite" path={FOOTER_ROUTE} />
              </g>
            </svg>

            {/* Wordmark drawn to the container's exact width, so both edges line up at every screen size */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1240 105"
              className="w-full select-none font-display"
            >
              <defs>
                <linearGradient id="footer-wordmark" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="105">
                  <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.7" />
                  <stop offset="45%" stopColor="#93c5fd" stopOpacity="0.4" />
                  <stop offset="75%" stopColor="#60a5fa" stopOpacity="0.14" />
                  <stop offset="97%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <text
                x="0"
                y="100"
                textLength="1240"
                lengthAdjust="spacing"
                fontSize="100"
                fontWeight="800"
                fill="url(#footer-wordmark)"
                fillOpacity="0.65"
              >
                EUROBANGLA TRAVELS
              </text>
            </svg>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[14px] sm:text-[13px] text-white/80 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href="#top" className="flex min-h-11 w-full items-center font-semibold text-sky-200 lg:hidden">Back to top ↑</a>
              <p>© 2026 Euro Bangla Travel</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {/* Photo credits stays reachable at /photo-credits for image attribution, but it is
                    not a policy link a visitor needs to see in the bottom bar */}
                {Object.entries(LEGAL_PAGES)
                  .filter(([slug]) => slug !== "photo-credits")
                  .map(([slug, page]) => (
                    <li key={slug}>
                      <Link href={`/${slug}`} className="inline-block py-2 text-white/70 transition-colors duration-150 hover:text-white">
                        {page.linkLabel}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="text-[14px] sm:text-[13px] font-semibold text-white">We accept</p>
              <ul className="flex flex-wrap items-center gap-2">
                {PAYMENT_CARDS.map((card) => (
                  <li key={card.name}>
                    <img src={card.src} alt={card.name} className="h-9 w-[57px] rounded-md ring-1 ring-white/20" />
                  </li>
                ))}
                <li className="flex h-9 w-[64px] items-center justify-center rounded-md bg-white">
                  <img src="/assets/payments/bkash.svg" alt="bKash" className="h-6 w-auto" />
                </li>
                <li className="flex h-9 items-center gap-1.5 rounded-md bg-white px-3 text-[14px] sm:text-[13px] font-semibold text-ink">
                  <Landmark aria-hidden="true" className="h-4 w-4 text-brand" />
                  Bank transfer
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
