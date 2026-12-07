"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ASSETS } from "@/Mockdata";
import { LEGAL_PAGES } from "@/legalPages";

const SOCIAL_ICON_LINKS = [
  {
    label: "Follow Euro Bangla on Facebook",
    href: "https://facebook.com/EuroBanglaTravels",
    type: "facebook" as const,
  },
  {
    label: "Follow Euro Bangla on Instagram",
    href: "https://instagram.com/eurobanglatravels",
    type: "instagram" as const,
  },
  {
    label: "Follow Euro Bangla on X",
    href: "https://x.com/eurobanglatravel",
    type: "x" as const,
  },
  {
    label: "Subscribe to Euro Bangla on YouTube",
    href: "https://youtube.com/@eurobanglatravels",
    type: "youtube" as const,
  },
];

const PAYMENT_CARDS = [
  { name: "Visa", src: "/assets/payments/visa.svg" },
  { name: "Mastercard", src: "/assets/payments/master.svg" },
  { name: "American Express", src: "/assets/payments/american_express.svg" },
];

export default function Footer() {
  // The "Talk to an advisor" band belongs to the home page only.
  const isHome = usePathname() === "/";

  return (
    <footer className="relative bg-white text-white">
      {/* Straight dark edge at the band's mid-height: the cards sit half on the page, half on the footer */}
      {isHome && (
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 top-1/2 rounded-t-[32px] bg-[#050c1a]"
          />
            <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[minmax(0,350px)_minmax(0,1fr)]">
                <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white/20 bg-[#0b2859] shadow-[0_24px_50px_-14px_rgba(5,12,26,0.42)]">
                  <img
                    src={ASSETS.parisAgencyPhoto}
                    alt="The Euro Bangla Travels team at the Paris agency"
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
                  </svg>

                  <div className="relative z-10 max-w-[560px]">
                    <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[32px]">
                      Talk to an advisor
                    </h2>
                    <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#dbeafe]">
                      Questions about a fare, a visa or your booking?
                      <span className="block">Call or WhatsApp our Paris team.</span>
                    </p>

                    {/* Direct channels: one tap to call or chat, nothing to type */}
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <a
                        href="tel:+33960419487"
                        className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white px-5 text-[15px] font-semibold text-[#091c3a] shadow-sm transition-[filter] duration-200 hover:brightness-95"
                      >
                        <Phone className="h-4 w-4 text-[#0066cc]" />
                        <span>Call</span>
                        <span className="tabular-nums">+33 9 60 41 94 87</span>
                      </a>
                      <a
                        href="https://wa.me/33758803516"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/35 bg-white/10 px-5 text-[15px] font-semibold text-white transition-[background-color,border-color] duration-200 hover:border-white/60 hover:bg-white/16"
                      >
                        <MessageCircle className="h-4 w-4 text-[#4ade80]" />
                        <span>WhatsApp</span>
                        <span className="tabular-nums">+33 7 58 80 35 16</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      )}

      <div
        className={`relative overflow-hidden bg-[#050c1a] pb-8 ${
          isHome ? "pt-14 sm:pt-16" : "rounded-t-[32px] pt-8 sm:pt-12"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 45% at 18% 50%, rgba(21, 88, 176, 0.30) 0%, rgba(11, 40, 89, 0.14) 48%, transparent 74%)",
        }}
      >
        {/* Subtle faded architectural contour lines across the dark footer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-[#7dd3fc] opacity-[0.09]"
          style={{
            maskImage:
              "radial-gradient(ellipse 82% 78% at 50% 42%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 52%, transparent 84%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 82% 78% at 50% 42%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 52%, transparent 84%)",
          }}
        >
          <path d="M-80 340 C260 220 520 390 880 260 C1140 165 1320 250 1520 150" stroke="currentColor" strokeWidth="1" />
          <path d="M-80 285 C280 165 540 335 900 205 C1160 110 1340 195 1520 95" stroke="currentColor" strokeWidth="0.9" />
          <path d="M-80 230 C300 110 560 280 920 150 C1180 55 1360 140 1520 40" stroke="currentColor" strokeWidth="0.85" strokeDasharray="5 7" />
          <path d="M-60 395 C240 280 500 440 860 315 C1120 225 1300 305 1520 210" stroke="currentColor" strokeWidth="0.85" />
          <ellipse cx="1160" cy="210" rx="280" ry="150" stroke="currentColor" strokeWidth="0.8" />
          <ellipse cx="1160" cy="210" rx="185" ry="98" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 6" />
        </svg>
        {/* Subtle faded architectural contour lines across the dark footer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-[#7dd3fc] opacity-[0.09]"
          style={{
            maskImage:
              "radial-gradient(ellipse 82% 78% at 50% 42%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 52%, transparent 84%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 82% 78% at 50% 42%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 52%, transparent 84%)",
          }}
        >
          <path d="M-80 340 C260 220 520 390 880 260 C1140 165 1320 250 1520 150" stroke="currentColor" strokeWidth="1" />
          <path d="M-80 285 C280 165 540 335 900 205 C1160 110 1340 195 1520 95" stroke="currentColor" strokeWidth="0.9" />
          <path d="M-80 230 C300 110 560 280 920 150 C1180 55 1360 140 1520 40" stroke="currentColor" strokeWidth="0.85" strokeDasharray="5 7" />
          <path d="M-60 395 C240 280 500 440 860 315 C1120 225 1300 305 1520 210" stroke="currentColor" strokeWidth="0.85" />
          <ellipse cx="1160" cy="210" rx="280" ry="150" stroke="currentColor" strokeWidth="0.8" />
          <ellipse cx="1160" cy="210" rx="185" ry="98" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 6" />
        </svg>
        <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_0.6fr_0.85fr_1.25fr_0.6fr] xl:gap-8">
            <div>
              <a href="#top" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-md ring-2 ring-white/20">
                  <img
                    src={ASSETS.logoFooter}
                    alt="Euro Bangla"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <span className="font-display text-[20px] font-bold tracking-tight text-white">
                  Euro <span className="text-[#7dd3fc]">Bangla</span>
                </span>
              </a>

              <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-white/65">
                Euro Bangla Travels helps you book flights, Hajj &amp; Umrah,
                tours, hotels, bus tickets and visa support with trusted service.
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors duration-200 hover:border-[#3b82f6] hover:bg-[#2563eb] hover:text-white"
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

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Explore
              </h3>
              <ul className="mt-3 space-y-1 text-[14px] font-medium text-white/75">
                <li>
                  <Link
                    href="/#destinations"
                    className="inline-block py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link href="/#specialist" className="inline-block py-1.5 transition-colors duration-200 hover:text-white">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="inline-block py-1.5 transition-colors duration-200 hover:text-white">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="inline-block py-1.5 transition-colors duration-200 hover:text-white">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Legal
              </h3>
              <ul className="mt-3 space-y-1 text-[14px] font-medium text-white/75">
                {Object.entries(LEGAL_PAGES).map(([slug, page]) => (
                  <li key={slug}>
                    <Link
                      href={`/${slug}`}
                      className="inline-block py-1.5 transition-colors duration-200 hover:text-white"
                    >
                      {page.linkLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Contact info
              </h3>
              <ul className="mt-3 space-y-1 text-[14px] font-medium text-white/80">
                <li>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=65+Rue+Louis+Blanc+75010+Paris"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-white/55 transition-colors duration-200 group-hover:text-white" />
                    <span className="min-w-0 break-words">65 Rue Louis Blanc, 75010 Paris</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+33960419487"
                    className="group flex items-center gap-2.5 py-1.5 transition-colors duration-200 hover:text-white tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-white/55 transition-colors duration-200 group-hover:text-white" />
                    <span className="min-w-0 break-words">+33 9 60 41 94 87</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/33758803516"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 py-1.5 transition-colors duration-200 hover:text-white tabular-nums"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-white/55 transition-colors duration-200 group-hover:text-white" />
                    <span className="min-w-0 break-words">+33 7 58 80 35 16 (WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:eurobanglatravel@yahoo.com"
                    className="group flex items-center gap-2.5 py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-white/55 transition-colors duration-200 group-hover:text-white" />
                    <span className="min-w-0 break-words">eurobanglatravel@yahoo.com</span>
                  </a>
                </li>
                <li className="flex items-center gap-2.5 py-1.5">
                  <Clock className="h-4 w-4 shrink-0 text-white/55" />
                  <span>Mon–Sat · 8:00 AM – 5:00 PM</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Authorized by
              </h3>
              <span className="mt-4 inline-flex h-24 items-center rounded-xl bg-white px-6">
                <img
                  src="/assets/figma/5a259e37-85e6-43c4-8d64-ac169a5f3c13.png"
                  alt="IATA"
                  className="h-14 w-auto object-contain"
                />
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-10 select-none overflow-hidden text-center sm:mt-14"
          >
            <span
              className="block font-display text-[clamp(48px,11.8vw,152px)] font-bold leading-[0.88] tracking-[-0.035em]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(168, 200, 245, 0.36) 0%, rgba(140, 178, 232, 0.14) 60%, rgba(5, 12, 26, 0) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              EuroBangla
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex flex-wrap gap-x-2 gap-y-1">
              <span>© 2026 Euro Bangla Travels. All rights reserved.</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="text-[13px] font-semibold text-white/60">We accept</p>
              <ul className="flex flex-wrap items-center gap-2">
                {PAYMENT_CARDS.map((card) => (
                  <li key={card.name}>
                    <img src={card.src} alt={card.name} className="h-9 w-[57px] rounded-md ring-1 ring-white/20" />
                  </li>
                ))}
                <li className="flex h-9 w-[64px] items-center justify-center rounded-md bg-white">
                  <img src="/assets/payments/bkash.svg" alt="bKash" className="h-6 w-auto" />
                </li>
                <li className="flex h-9 items-center gap-1.5 rounded-md bg-white px-3 text-[12px] font-semibold text-[#091c3a]">
                  <Landmark aria-hidden="true" className="h-4 w-4 text-[#0066cc]" />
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
