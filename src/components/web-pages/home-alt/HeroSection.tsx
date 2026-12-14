"use client";

import { useSyncExternalStore } from "react";
import { MAPS_URL, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_URL } from "@/config/contact";
import { OPEN_NOW, officeStatus } from "@/lib/openingHours";
import { ArrowUpRight, MapPin, MessageCircle, Phone, Plane, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { FLIGHT_GROUPS } from "@/data/site";
import CountryFlag from "@/components/ui/CountryFlag";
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
      className="relative overflow-hidden bg-gradient-to-b from-[#0447a6] via-[#063884] to-[#091c3a] pb-20 pt-8 text-white sm:pt-12 lg:min-h-[900px] lg:pb-28 lg:pt-[118px]"
      aria-label="Hero — Flights home from Paris"
    >
      {/* Mobile (< sm): 3:4 portrait twin of desktop hero — zero horizontal cropping, Eiffel & Liberty both framed */}
      <motion.img
        src="/assets/home-alt/hero-landmarks-mobile.jpg"
        fetchPriority="high"
        alt=""
        initial={{ scale: 1.01 }}
        animate={{ scale: [1.01, 1.03, 1.01] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 top-0 aspect-[3/4] w-full object-cover object-top sm:hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.65) 80%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.65) 80%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Tablet & Desktop (sm+): full-bleed sky & landmarks collage with ultra-smooth bottom fade */}
      <motion.img
        src="/assets/home-alt/hero-landmarks-sky.jpg"
        fetchPriority="high"
        alt=""
        initial={{ scale: 1.02 }}
        animate={{ scale: [1.02, 1.04, 1.02] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden sm:block sm:absolute sm:inset-x-0 sm:top-0 sm:h-[600px] sm:w-full sm:object-cover sm:object-center lg:h-[740px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 44%, rgba(0,0,0,0.62) 72%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 44%, rgba(0,0,0,0.62) 72%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Balanced sky scrim so centered desktop text & mobile header stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] sm:h-[600px] lg:h-[740px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,44,108,0.66) 0%, rgba(6,44,108,0.28) 52%, rgba(6,44,108,0) 100%)",
        }}
      />
      {/* Smooth vertical transition into deep midnight navy below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(4,71,166,0) 0%, rgba(4,71,166,0) 46%, rgba(6,48,116,0.58) 68%, rgba(9,28,58,0.96) 88%, rgba(9,28,58,1) 100%)",
        }}
      />

      {/* Subtle atmospheric glow orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-20 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,0.32) 0%, transparent 72%)",
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        {/* Crisp white trust pill — shown at top on mobile, moved below subtitle on desktop so the airplane stays clear */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex justify-center lg:hidden"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-bold text-[#0b2859] shadow-[0_6px_20px_rgba(4,24,64,0.22)] sm:gap-2.5 sm:px-4 sm:text-[12.5px]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>Since 2012 · Paris</span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <img
                src="/assets/figma/5a259e37-85e6-43c4-8d64-ac169a5f3c13.png"
                alt="IATA"
                className="h-3 w-auto object-contain sm:h-3.5"
              />
              <span>Accredited Travel Agent</span>
            </span>
          </div>
        </motion.div>

        {/* Hero Headline & Copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="mt-5 max-w-[330px] sm:mt-8 sm:max-w-[540px] lg:mx-auto lg:mt-0 lg:max-w-[760px] lg:text-center"
        >
          <h1 className="font-display text-[34px] font-extrabold leading-[1.06] tracking-[-0.02em] sm:text-[48px] lg:text-[56px]">
            <span className="block text-white drop-shadow-[0_2px_10px_rgba(0,30,80,0.28)]">
              Your Journey,
            </span>
            <span className="text-hero-gradient relative inline-block drop-shadow-[0_2px_10px_rgba(0,30,80,0.22)]">
              Our Priority.
              <svg
                aria-hidden="true"
                viewBox="0 0 260 14"
                fill="none"
                className="mt-0.5 h-2.5 w-full text-[#7dd3fc]/85"
              >
                <motion.path
                  d="M2 10 C 75 2, 185 2, 258 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
                />
              </svg>
            </span>
          </h1>

          <p className="mt-3 text-[13px] leading-[1.55] text-white/95 drop-shadow-[0_1px_6px_rgba(0,30,80,0.35)] sm:mt-4 sm:text-[17px] sm:leading-[1.6]">
            From flight bookings and air tickets to visa assistance, Hajj and Umrah services, we
            provide reliable travel solutions with competitive fares.
          </p>

          {/* Desktop trust pill sits cleanly below the subtitle so it never overlaps the plane */}
          <div className="hidden lg:mt-5 lg:flex lg:justify-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-1.5 text-[12.5px] font-bold text-[#0b2859] shadow-[0_6px_20px_rgba(4,24,64,0.22)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Since 2012 · Paris</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <span className="inline-flex items-center gap-1.5">
                <img
                  src="/assets/figma/5a259e37-85e6-43c4-8d64-ac169a5f3c13.png"
                  alt="IATA"
                  className="h-3.5 w-auto object-contain"
                />
                <span>Accredited Travel Agent</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* 3-Column Bento Grid — spaced below the mobile landmarks & airplane */}
        <div
          className="mx-auto mt-[190px] grid max-w-[1240px] grid-cols-1 items-stretch gap-5 sm:mt-6 lg:mt-10 lg:grid-cols-2 xl:grid-cols-[276px_minmax(0,1fr)_326px]"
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

        {/* Mobile & Small-Screen Compact Region Pills — placed below QuoteAssistant so landmarks stay 100% clear */}
        <div className="relative z-10 mx-auto mt-4 flex max-w-[520px] flex-col gap-2.5 lg:hidden">
          {[NEAR, FAR].map((group, idx) => {
            const visibleFlags = group.countries.slice(0, 4);
            const extraCount = group.countries.length - visibleFlags.length;
            const isNear = idx === 0;
            return (
              <a
                key={group.title}
                href="#destinations"
                className="group flex min-h-[48px] items-center justify-between gap-3 rounded-full border border-white/15 bg-white/[0.07] p-1.5 pl-2 text-white backdrop-blur-xl transition hover:border-white/30 hover:bg-white/[0.12]"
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
                  <span className="truncate text-[13.5px] font-semibold text-white sm:text-[14px]">
                    {group.title}
                  </span>
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition group-hover:scale-105 ${
                    isNear
                      ? "border-emerald-400/35 bg-emerald-500/20 text-emerald-300"
                      : "border-rose-400/35 bg-rose-500/20 text-rose-300"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>

        {/* Mobile Boarding-Pass Contact Ticket (< sm) — refined & clutter-free */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mx-auto mt-8 max-w-[440px] overflow-hidden rounded-2xl border border-white/15 bg-[#061329]/95 shadow-[0_24px_50px_-14px_rgba(2,10,28,0.65)] sm:hidden"
        >
          <div
            className="relative flex items-stretch overflow-hidden text-white"
            style={{
              backgroundImage:
                "radial-gradient(circle 220px at 85% 20%, rgba(125,211,252,0.24), transparent 72%), linear-gradient(130deg, #0b2d6b 0%, #0f469e 55%, #0066cc 100%)",
            }}
          >
            {/* Subtle periodic sheen across the ticket */}
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-120%", "220%"] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
            {/* Clean left-aligned ticket body */}
            <div className="flex flex-1 flex-col justify-center px-5 py-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#bae6fd]">
                {status && (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${status === OPEN_NOW ? "bg-success" : "bg-white/50"}`}
                  />
                )}
                {status ?? "Mon–Sat"}
              </span>
              <p className="mt-1 font-display text-[18px] font-bold leading-snug text-white">
                Monday – Saturday
              </p>
              <p className="text-[14px] font-medium text-white/85">
                8:00 AM – 5:00 PM · Paris time
              </p>
            </div>

            {/* Minimal right stub with floating plane */}
            <div className="relative flex w-[68px] shrink-0 flex-col items-center justify-center gap-2 border-l border-dashed border-white/25 px-2 py-4">
              <span
                aria-hidden="true"
                className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-[#061329]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 h-4 w-4 rounded-full bg-[#061329]"
              />
              <motion.span
                animate={{ x: [-1.5, 2, -1.5], y: [1.5, -2, 1.5] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/12"
              >
                <Plane className="h-4 w-4 rotate-45 text-white" aria-hidden="true" />
              </motion.span>
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/85">
                PARIS
              </span>
            </div>
          </div>

          {/* Clutter-free bottom action strip */}
          <div className="border-t border-dashed border-white/20 p-3.5 text-white">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={PHONE_HREF}
                className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-white/[0.08] px-3 text-[13px] font-semibold tabular-nums transition hover:bg-white/15 active:scale-[0.985]"
              >
                <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
                <span className="truncate">{PHONE}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-white/[0.08] px-3 text-[13px] font-semibold tabular-nums transition hover:bg-white/15 active:scale-[0.985]"
              >
                <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#34d399]" />
                <span>WhatsApp</span>
              </a>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-white/75 transition hover:text-[#7dd3fc]"
            >
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
              <span>65 Rue Louis Blanc, 75010 Paris</span>
            </a>
          </div>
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

      {/* Layered Paris & global skyline silhouette + sweeping wave into the white section below */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 130"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-10 block h-[74px] w-full sm:h-[104px] lg:h-[124px]"
      >
        {/* Subtle distant skyline silhouette (Haussmann roofs, Eiffel spire, domes & towers) */}
        <path
          d="M0 130 V82 H42 V64 H68 V78 H98 V56 H134 V74 H168 V48 H174 V26 L178 10 L182 26 V48 H188 V76 H226 V58 H274 V72 H310 V52 H356 V76 H402 V60 H432 V44 C446 32 466 32 480 44 V64 H522 V78 H566 V54 H608 V74 H650 V48 H660 V28 L665 14 L670 28 V48 H680 V76 H726 V58 H774 V74 H820 V52 H868 V78 H914 V60 H952 V38 H974 V18 L982 12 L990 18 V38 H1008 V72 H1054 V54 H1104 V76 H1152 V46 C1168 34 1190 34 1206 46 V68 H1252 V50 H1282 V24 L1288 8 L1294 24 V52 H1326 V74 H1374 V58 H1412 V78 H1440 V130 Z"
          fill="rgba(186, 230, 253, 0.2)"
        />
        {/* Sweeping cobalt-blue mid wave */}
        <path
          d="M0 78 C 340 124, 720 42, 1120 96 C 1270 116, 1375 94, 1440 74 V130 H0 Z"
          fill="rgba(0, 102, 204, 0.45)"
        />
        {/* Crisp white foreground wave */}
        <path
          d="M0 94 C 380 132, 820 68, 1220 108 C 1330 119, 1395 106, 1440 92 V130 H0 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
