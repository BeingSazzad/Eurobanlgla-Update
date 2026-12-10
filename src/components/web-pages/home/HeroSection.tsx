"use client";

import { useSyncExternalStore } from "react";
import { MAPS_URL, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_URL } from "@/config/contact";
import { OPEN_NOW, officeStatus } from "@/lib/openingHours";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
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

      <img
        src={ASSETS.heroCloud1}
        alt=""
        className="pointer-events-none absolute -left-24 top-16 hidden w-[360px] opacity-30 lg:block"
      />
      <img
        src={ASSETS.heroCloud2}
        alt=""
        className="pointer-events-none absolute right-[10%] top-20 hidden w-[300px] opacity-25 lg:block"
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
          Flights to Bangladesh, India, the Gulf, Europe, America and Australia,
          booked by advisors in Paris who speak your language. Fair fares, clear baggage rules and
          help with your papers.
        </p>

        {/* 3-Column Bento Grid */}
        <div
          className="mx-auto mt-10 grid max-w-[1240px] grid-cols-1 items-stretch gap-5 lg:grid-cols-2 xl:grid-cols-[276px_minmax(0,1fr)_326px]"
        >
          {/* Left Glass Card: South Asia and the Gulf */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-xl shadow-panel">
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

          {/* Right Glass Card: Europe, America and Australia */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-xl shadow-panel">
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

        {/* Contact row: three ways to reach us, no container; the hours show as a live status beside "Call us" */}
        <ul className="mx-auto mt-10 grid max-w-[300px] gap-1 sm:max-w-[880px] text-white sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/20">
          {CONTACT_LINKS.map(({ Icon, label, value, href, external, hours }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-h-14 items-center gap-3 px-4 sm:justify-center py-2 transition-colors duration-200 hover:text-accent"
              >
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent-strong" />
                <span className="text-left leading-tight">
                  <span className="flex items-center gap-2 text-[14px] text-on-dark-muted sm:text-[13px]">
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
