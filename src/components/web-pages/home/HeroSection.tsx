"use client";

import { useSyncExternalStore } from "react";
import { MAPS_URL, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_URL } from "@/config/contact";
import { OPEN_NOW, officeStatus } from "@/lib/openingHours";
import { ArrowUpRight, MapPin, MessageCircle, Phone, Plane } from "lucide-react";
import { motion } from "motion/react";
import { ASSETS, FLIGHT_GROUPS } from "@/data/site";
import CountryFlag from "@/components/ui/CountryFlag";
import HeroPlaneLoop from "./HeroPlaneLoop";
import QuoteAssistant from "./QuoteAssistant";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setQuoteService, setQuoteStep, setQuoteTo } from "@/redux/slices/travelSlice";

const [NEAR, FAR] = FLIGHT_GROUPS;

const CONTACT_LINKS = [
  { Icon: Phone, label: "Call us", value: PHONE, href: PHONE_HREF, external: false, hours: true },
  {
    Icon: MapPin,
    label: "Visit us",
    value: "65 Rue Louis Blanc, Paris",
    href: MAPS_URL,
    external: true,
  },
  { Icon: MessageCircle, label: "WhatsApp", value: WHATSAPP, href: WHATSAPP_URL, external: true },
];

// Checked again every minute, so the status changes at 8 AM and 5 PM without a reload
const everyMinute = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

export default function HeroSection() {
  // Read in the browser only (null on the server), so the server and the visitor's clock never disagree
  const status = useSyncExternalStore(everyMinute, () => officeStatus(), () => null);
  const dispatch = useAppDispatch();
  const quote = useAppSelector((s) => s.travel.quoteAssistant);
  // A country card starts a flight request to that country, at the dates step
  const handleSelectQuickCountry = (countryName: string) => {
    dispatch(setQuoteService("flight"));
    dispatch(setQuoteTo(countryName));
    dispatch(setQuoteStep(2));
  };

  return (
    <section
      className="relative overflow-hidden bg-ink pb-20 pt-10 text-white sm:pt-14 lg:min-h-[900px] lg:pb-28 lg:pt-[70px]"
      aria-label="Hero — Flights home from Paris"
    >
      {/* Background sky & wing photo */}
      <img
        src={ASSETS.heroBg}
        fetchPriority="high"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 60% at 50% 24%, rgba(0,102,204,0.42) 0%, rgba(9,28,58,0.72) 55%, rgba(6,19,41,0.92) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(125,211,252,0.46) 0%, rgba(56,189,248,0.16) 50%, transparent 75%)",
        }}
      />

      <motion.img
        src={ASSETS.heroCloud1}
        alt=""
        animate={{ x: [0, 12, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-12 top-24 w-[190px] opacity-45 drop-shadow-[0_14px_28px_rgba(5,12,26,0.35)] sm:w-[260px] lg:-left-20 lg:top-16 lg:w-[360px] lg:opacity-55"
      />
      <motion.img
        src={ASSETS.heroCloud2}
        alt=""
        animate={{ x: [0, -12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-6 top-6 w-[200px] opacity-55 drop-shadow-[0_14px_28px_rgba(5,12,26,0.35)] sm:w-[270px] lg:right-[8%] lg:top-14 lg:w-[320px] lg:opacity-65"
      />

      {/* The one hero animation: small plane + contrail crossing the sky on a loop */}
      <HeroPlaneLoop />

      {/* Main Content Container — text, pills and Quote Assistant render instantly */}
      <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3 type-label text-on-dark">
          <span>Since 2012 · Paris</span>
          <span aria-hidden="true" className="text-white/80">
            |
          </span>
          <span className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[14px] sm:text-[13px] font-bold tracking-[0.08em] text-white backdrop-blur-sm">
            <span className="flex h-5 items-center rounded bg-white px-1.5">
              <img
                src="/assets/figma/5a259e37-85e6-43c4-8d64-ac169a5f3c13.png"
                alt="IATA"
                className="h-3.5 w-auto object-contain"
              />
            </span>
            <span>IATA Accredited Travel Agent</span>
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="type-h1 mt-4 text-center font-display font-bold">
          <span className="block text-white">Your way home,</span>
          <span className="text-hero-gradient block">made simple.</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mx-auto mt-5 max-w-[760px] text-center text-[15px] leading-[1.6] text-white/92 sm:text-[18px]">
          From flight bookings and air tickets to travel visas, Hajj and Umrah services, we
          provide reliable travel solutions with competitive fares and personalized support.
        </p>

        {/* Mobile & Small-Screen Compact Region Pills (matches compact pill layout) */}
        <div className="mx-auto mt-6 flex max-w-[520px] flex-col gap-2.5 lg:hidden">
          {[NEAR, FAR].map((group) => {
            const visibleFlags = group.countries.slice(0, 4);
            const extraCount = group.countries.length - visibleFlags.length;
            return (
              <a
                key={group.title}
                href="#destinations"
                className="group flex min-h-[50px] items-center justify-between gap-3 rounded-full border border-white/20 bg-white/10 p-1.5 pl-2 text-white backdrop-blur-xl transition hover:border-white/35 hover:bg-white/15"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex shrink-0 items-center -space-x-2">
                    {visibleFlags.map((c) => (
                      <span
                        key={c.name}
                        className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-[#0b2859] bg-[#0b2859] shadow-sm"
                      >
                        <CountryFlag flag={c.flag} flagIndex={c.flagIndex} size="lg" />
                      </span>
                    ))}
                    {extraCount > 0 && (
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0b2859] bg-[#0f3f8a] text-[11px] font-bold text-white shadow-sm">
                        +{extraCount}
                      </span>
                    )}
                  </span>
                  <span className="truncate text-[14px] font-semibold text-white">
                    {group.title}
                  </span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0066cc] text-white shadow-sm transition group-hover:bg-[#38bdf8] group-hover:text-[#050c1a]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>

        {/* 3-Column Bento Grid */}
        <div
          className="mx-auto mt-4 grid max-w-[1240px] grid-cols-1 items-stretch gap-5 lg:mt-10 lg:grid-cols-2 xl:grid-cols-[276px_minmax(0,1fr)_326px]"
        >
          {/* Left Glass Card: South Asia and the Gulf (desktop) */}
          <div className="hidden flex-col justify-between rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-xl shadow-panel lg:flex">
            <div>
              <p className="type-label text-on-dark-muted">
                {NEAR.title}
              </p>
              <div className="mt-4 space-y-2.5">
                {NEAR.countries.map((country) => (
                  <button
                    key={country.name}
                    type="button"
                    onClick={() => handleSelectQuickCountry(country.name)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-[14px] font-medium transition ${
                      quote.to === country.name
                        ? "border-accent-strong bg-white/20 text-white"
                        : "border-white/10 bg-white/5 text-white/95 hover:border-white/30 hover:bg-white/14"
                    }`}
                  >
                    <CountryFlag flag={country.flag} flagIndex={country.flagIndex} size="md" />
                    <span>{country.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#destinations"
              className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-white/15 pt-3.5 type-label text-white/95 transition hover:text-accent"
            >
              <span>Discover</span>
              <ArrowUpRight className="h-4 w-4 text-accent-strong" />
            </a>
          </div>

          {/* Centre: the quote card (flight, Hajj & Umrah, hotel, bus) */}
          <QuoteAssistant className="lg:order-first lg:col-span-2 xl:order-none xl:col-span-1" />

          {/* Right Glass Card: Europe, America and Australia (desktop) */}
          <div className="hidden flex-col justify-between rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-xl shadow-panel lg:flex">
            <div>
              <p className="type-label text-on-dark-muted">
                {FAR.title}
              </p>

              {/* Same buttons as the left card, two to a row, so both cards end at the same height */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {FAR.countries.map((country) => (
                  <button
                    key={country.name}
                    type="button"
                    onClick={() => handleSelectQuickCountry(country.name)}
                    className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-2.5 text-left text-[14px] sm:text-[13px] font-medium transition ${
                      quote.to === country.name
                        ? "border-accent-strong bg-white/20 text-white"
                        : "border-white/10 bg-white/5 text-white/95 hover:border-white/30 hover:bg-white/14"
                    }`}
                  >
                    <CountryFlag flag={country.flag} flagIndex={country.flagIndex} size="sm" />
                    <span className="truncate" title={country.name}>{country.short ?? country.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <a
                href="#destinations"
                className="flex min-h-11 items-center justify-between border-t border-white/15 pt-3.5 type-label text-white/95 transition hover:text-accent"
              >
                <span>Discover</span>
                <ArrowUpRight className="h-4 w-4 text-accent-strong" />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Boarding-Pass Contact Ticket (< sm) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mx-auto mt-8 max-w-[440px] overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_50px_-14px_rgba(2,10,28,0.65)] sm:hidden"
        >
          <div
            className="relative flex items-stretch overflow-hidden text-white"
            style={{
              backgroundImage:
                "radial-gradient(circle 220px at 85% 20%, rgba(125,211,252,0.28), transparent 70%), linear-gradient(125deg, #0b2d6b 0%, #0f469e 48%, #0066cc 100%)",
            }}
          >
            {/* Subtle periodic sheen across the ticket stub */}
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-120%", "220%"] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
            {/* Main ticket body */}
            <div className="flex flex-1 flex-col items-center justify-center px-5 py-5 text-center">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#bae6fd]">
                {status && (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${status === OPEN_NOW ? "bg-success" : "bg-white/50"}`}
                  />
                )}
                {status ?? "Open"}
              </span>
              <p className="mt-1.5 font-display text-[19px] font-bold leading-snug text-white">
                Monday to Saturday
                <span className="block text-[17px] font-semibold text-white/95">
                  8:00 AM – 5:00 PM
                </span>
              </p>
              <p className="mt-1 text-[12px] italic text-[#bae6fd]/90">
                Paris agency · non-stop
              </p>
              {/* Crisp CSS boarding-pass barcode */}
              <div aria-hidden="true" className="mt-3.5 flex h-5 items-center justify-center gap-[3px] opacity-75">
                {[2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2].map((w, idx) => (
                  <span
                    key={idx}
                    style={{ width: `${w}px` }}
                    className="h-full rounded-[0.5px] bg-white/85"
                  />
                ))}
              </div>
            </div>

            {/* Perforated right stub with top/bottom circular notches & floating plane */}
            <div className="relative flex w-[76px] shrink-0 flex-col items-center justify-center gap-3 border-l border-dashed border-white/30 px-2 py-4">
              <span
                aria-hidden="true"
                className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-[#061329]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-[#061329]"
              />
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/12">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full bg-[#7dd3fc]/25"
                  style={{ animationDuration: "3s" }}
                />
                <motion.span
                  animate={{ x: [-1.5, 2, -1.5], y: [1.5, -2, 1.5] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex items-center justify-center"
                >
                  <Plane className="h-5 w-5 rotate-45 text-white" aria-hidden="true" />
                </motion.span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/90 [writing-mode:vertical-rl] rotate-180">
                TRAVEL
              </span>
            </div>
          </div>

          {/* Tear-off bottom contact details */}
          <ul className="divide-y divide-white/10 border-t border-dashed border-white/25 bg-[#061329]/95 px-4 py-1 text-white">
            {CONTACT_LINKS.map(({ Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={`${label}: ${value}`}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex min-h-[46px] items-center gap-3 py-2 text-[14px] transition-all duration-150 hover:text-[#7dd3fc] active:scale-[0.985]"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <span className="truncate font-semibold tabular-nums">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Desktop Contact row (sm+): three ways to reach us */}
        <ul className="mx-auto mt-10 hidden max-w-[880px] divide-x divide-white/20 text-white sm:grid sm:grid-cols-3">
          {CONTACT_LINKS.map(({ Icon, label, value, href, external, hours }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-h-14 items-center justify-center gap-3 px-4 py-2 transition-colors duration-200 hover:text-accent"
              >
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent-strong" />
                <span className="text-left leading-tight">
                  <span className="flex items-center gap-2 text-[13px] text-on-dark-muted">
                    {label}
                    {hours && status && (
                      <span className={`inline-flex items-center gap-1.5 ${status === OPEN_NOW ? "text-success" : ""}`}>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${status === OPEN_NOW ? "bg-success" : "bg-white/40"}`}
                        />
                        {status}
                      </span>
                    )}
                  </span>
                  <span className="block text-[15px] font-semibold tabular-nums">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

      </div>

      {/* One soft curve into the white section below */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-10 block h-10 w-full fill-white lg:h-20"
      >
        <path d="M0 0C420 72 1020 72 1440 0V80H0Z" />
      </svg>
    </section>
  );
}
