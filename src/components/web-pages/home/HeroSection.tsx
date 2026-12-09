"use client";

import { useEffect, useRef, useState } from "react";
import { Select } from "antd";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  ChevronRight,
  Clock,
  MapPin,
  Minus,
  Phone,
  Plane,
  Plus,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  ASSETS,
  HERO_AFRICA_PREVIEW,
  SOUTH_ASIA_COUNTRIES,
} from "@/Mockdata";
import {
  AIRPORT_SELECT_OPTIONS,
  DESTINATION_SELECT_OPTIONS,
} from "@/components/shared/routeOptions";
import FlagSprite from "@/components/ui/FlagSprite";
import HeroPlaneLoop from "./HeroPlaneLoop";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  adjustQuotePassenger,
  setQuoteDates,
  setQuoteFrom,
  setQuoteStep,
  setQuoteTo,
  setQuoteTripType,
  swapQuoteRoute,
  passengerMax,
} from "@/redux/slices/travelSlice";

export default function HeroSection() {
  const dispatch = useAppDispatch();
  const quote = useAppSelector((s) => s.travel.quoteAssistant);
  const [swapRotated, setSwapRotated] = useState(false);
  // Earliest bookable date for the native pickers (step 2 only renders after a click, so no SSR mismatch).
  const [todayIso] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });

  // Quote steps differ in height: measure the active step and animate the
  // wrapper to it, so the card (and its grid row) grows or shrinks smoothly.
  const stepBodyRef = useRef<HTMLDivElement>(null);
  const [stepHeight, setStepHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    const el = stepBodyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStepHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleSwap = () => {
    setSwapRotated((prev) => !prev);
    dispatch(swapQuoteRoute());
  };

  const handleSelectQuickCountry = (countryName: string) => {
    dispatch(setQuoteTo(countryName));
    dispatch(setQuoteStep(2));
  };

  const handleNextStep = () => {
    if (quote.step === 1) {
      if (!quote.to) {
        dispatch(setQuoteTo("Bangladesh"));
      }
      dispatch(setQuoteStep(2));
    } else {
      dispatch(setQuoteStep(3));
    }
  };

  // The last step hands the trip to an advisor as a ready-written WhatsApp message.
  const tripSummary = [
    `${quote.from} to ${quote.to || "my destination"}`,
    quote.tripType === "return" ? "return trip" : "one way",
    quote.departureDate
      ? `dates: ${quote.departureDate}${quote.returnDate ? ` to ${quote.returnDate}` : ""}`
      : "flexible dates",
    `adults: ${quote.adults}, children: ${quote.children}, infants: ${quote.infants}`,
  ].join(", ");
  const whatsappHref = `https://wa.me/33758803516?text=${encodeURIComponent(`Hello, I would like a flight quote: ${tripSummary}.`)}`;
  const stepButton =
    "ml-auto inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#0f3f8a] via-[#1558b0] to-[#0066cc] px-6 py-2.5 text-[15px] font-bold text-white shadow-card transition-[filter] duration-200 hover:brightness-110";

  return (
    <section
      className="relative overflow-hidden bg-[#091c3a] pb-20 pt-10 text-white sm:pt-14 lg:min-h-[900px] lg:pb-28 lg:pt-[70px]"
      aria-label="Hero — Flights home from Paris"
    >
      {/* Background sky & wing photo */}
      <img
        src={ASSETS.heroBg}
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
        <div className="flex flex-wrap items-center justify-center gap-3 text-[14px] sm:text-[12px] font-bold uppercase tracking-[0.12em] text-[#e0f2fe]">
          <span>Since 2012 · Paris</span>
          <span aria-hidden="true" className="text-white/35">
            |
          </span>
          <span className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[14px] sm:text-[11px] font-bold tracking-[0.08em] text-white backdrop-blur-sm">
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
        <h1 className="type-h1 mt-4 text-center font-display font-extrabold">
          <span className="block text-white">Your way home,</span>
          <span className="text-hero-gradient block">made simple.</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mx-auto mt-5 max-w-[760px] text-center text-[15px] leading-[1.6] text-white/92 sm:text-[18px]">
          Flights to Bangladesh, India, Sri Lanka and Africa, booked by advisors
          in Paris who speak your language. Fair fares, clear baggage rules and
          help with your papers.
        </p>

        {/* 3-Column Bento Grid */}
        <div
          className="mx-auto mt-10 grid max-w-[1240px] grid-cols-1 items-stretch gap-5 lg:grid-cols-2 xl:grid-cols-[276px_minmax(0,1fr)_326px]"
        >
          {/* Left Glass Card: South Asia */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-xl shadow-panel">
            <div>
              <p className="text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                South Asia
              </p>
              <div className="mt-4 space-y-2.5">
                {SOUTH_ASIA_COUNTRIES.map((country) => (
                  <button
                    key={country.slug}
                    type="button"
                    onClick={() => handleSelectQuickCountry(country.name)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-[14px] font-medium transition ${
                      quote.to === country.name
                        ? "border-[#38bdf8] bg-white/20 text-white"
                        : "border-white/10 bg-white/5 text-white/95 hover:border-white/30 hover:bg-white/14"
                    }`}
                  >
                    <FlagSprite flagIndex={country.flagIndex} size="md" />
                    <span>{country.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#destinations"
              className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-white/15 pt-3.5 text-[14px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] text-white/95 transition hover:text-[#7dd3fc]"
            >
              <span>Discover</span>
              <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" />
            </a>
          </div>

          {/* Center Frosted White Quote Assistant Card */}
          <div className="lg:order-first lg:col-span-2 xl:order-none xl:col-span-1 relative flex flex-col justify-between rounded-3xl border border-white/75 bg-white/96 p-6 text-[#0a1a35] shadow-panel backdrop-blur-md sm:p-7">
            <div>
              {/* Card Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0066cc]">
                  <Plane className="h-3.5 w-3.5" />
                  <span>Quote assistant</span>
                </div>
                <span className="rounded-full bg-[#0066cc]/10 px-3 py-1 text-[14px] sm:text-[11px] font-extrabold text-[#0f3f8a]">
                  Step {quote.step} / 3
                </span>
              </div>

              {/* Progress: fill width animates 33% -> 66% -> 100% */}
              <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-[#d4e4f7]">
                <motion.div
                  animate={{ width: `${(quote.step / 3) * 100}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-[#0f3f8a] to-[#1e78e8]"
                />
                <div className="absolute inset-0 grid grid-cols-3">
                  {[1, 2, 3].map((stepIndex) => (
                    <button
                      key={stepIndex}
                      type="button"
                      aria-label={`Jump to step ${stepIndex}`}
                      onClick={() =>
                        dispatch(setQuoteStep(stepIndex as 1 | 2 | 3))
                      }
                      className="h-full"
                    />
                  ))}
                </div>
              </div>

              {/* Step body: height follows the active step; content swaps with a short slide-fade */}
              <motion.div
                initial={false}
                animate={{ height: stepHeight }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="-my-1 overflow-y-clip"
              >
                <div ref={stepBodyRef} className="py-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={quote.step}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <h2 className="mt-4 font-display text-[20px] font-bold text-[#091c3a]">
                        {quote.step === 1 && "Where would you like to travel?"}
                        {quote.step === 2 && "Dates & number of passengers"}
                        {quote.step === 3 && "Your flight request is ready"}
                      </h2>

                      {/* STEP 1 */}
                      {quote.step === 1 && (
                        <div className="mt-4 space-y-3">
                          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                            <div>
                              <label className="mb-1.5 block text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                                From
                              </label>
                              <Select
                                value={quote.from}
                                onChange={(val) => dispatch(setQuoteFrom(val))}
                                className="w-full"
                                size="large"
                                options={AIRPORT_SELECT_OPTIONS}
                              />
                            </div>

                            <div className="flex justify-center pb-0.5">
                              <button
                                type="button"
                                onClick={handleSwap}
                                aria-label="Swap departure and destination"
                                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#1558b0]/20 bg-[#f0f7ff] text-[#0f3f8a] transition hover:border-[#0066cc] hover:bg-[#e6f1ff]"
                              >
                                <ArrowUpDown
                                  className={`h-4 w-4 transition-transform duration-300 ${
                                    swapRotated ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            </div>

                            <div>
                              <label className="mb-1.5 block text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                                To
                              </label>
                              <Select
                                showSearch
                                placeholder="Choose your destination…"
                                value={quote.to || undefined}
                                onChange={(val) => dispatch(setQuoteTo(val))}
                                className="w-full"
                                size="large"
                                options={DESTINATION_SELECT_OPTIONS}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 2 */}
                      {quote.step === 2 && (
                        <div className="mt-4 space-y-3.5">
                          <div className="inline-flex rounded-full bg-[#eaf3ff] p-1">
                            {(["return", "oneway"] as const).map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => dispatch(setQuoteTripType(type))}
                                className={`rounded-full px-4 py-1.5 text-[14px] sm:text-xs font-bold transition ${
                                  quote.tripType === type
                                    ? "bg-[#0f3f8a] text-white shadow-sm"
                                    : "text-[#52647a] hover:text-[#091c3a]"
                                }`}
                              >
                                {type === "return" ? "Return trip" : "One way"}
                              </button>
                            ))}
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                                Departure
                              </label>
                              <input
                                type="date"
                                min={todayIso}
                                value={quote.departureDate ?? ""}
                                onChange={(e) =>
                                  dispatch(
                                    setQuoteDates({
                                      departureDate: e.target.value || null,
                                    })
                                  )
                                }
                                className="h-[44px] w-full rounded-xl border border-[#c5d9f0] bg-white px-3 text-[15px] text-[#091c3a] outline-none focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/15"
                              />
                            </div>
                            {quote.tripType === "return" && (
                              <div>
                                <label className="mb-1 block text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                                  Return
                                </label>
                                <input
                                  type="date"
                                  min={quote.departureDate ?? todayIso}
                                  value={quote.returnDate ?? ""}
                                  onChange={(e) =>
                                    dispatch(
                                      setQuoteDates({
                                        returnDate: e.target.value || null,
                                      })
                                    )
                                  }
                                  className="h-[44px] w-full rounded-xl border border-[#c5d9f0] bg-white px-3 text-[15px] text-[#091c3a] outline-none focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/15"
                                />
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { key: "adults" as const, label: "Adults", min: 1 },
                              { key: "children" as const, label: "Children", min: 0 },
                              { key: "infants" as const, label: "Infants", min: 0 },
                            ].map((pax) => (
                              <div
                                key={pax.key}
                                className="flex flex-col items-center rounded-xl border border-[#d4e4f7] bg-[#f0f7ff] p-2"
                              >
                                <span className="text-[14px] sm:text-[11px] font-bold text-[#52647a]">
                                  {pax.label}
                                </span>
                                <div className="mt-1 flex items-center gap-2">
                                  <button
                                    type="button"
                                    disabled={quote[pax.key] <= pax.min}
                                    aria-label={`Decrease ${pax.label}`}
                                    onClick={() =>
                                      dispatch(
                                        adjustQuotePassenger({ type: pax.key, delta: -1 })
                                      )
                                    }
                                    className="flex h-6 w-6 items-center justify-center rounded-full border border-[#1558b0]/20 bg-white text-[#0f3f8a] disabled:opacity-40"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="min-w-[16px] text-center text-sm font-extrabold text-[#091c3a]">
                                    {quote[pax.key]}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Increase ${pax.label}`}
                                    disabled={quote[pax.key] >= passengerMax(quote, pax.key)}
                                    onClick={() =>
                                      dispatch(
                                        adjustQuotePassenger({ type: pax.key, delta: 1 })
                                      )
                                    }
                                    className="flex h-6 w-6 items-center justify-center rounded-full border border-[#1558b0]/20 bg-white text-[#0f3f8a] disabled:opacity-40"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* STEP 3 */}
                      {quote.step === 3 && (
                        <div className="mt-4 rounded-2xl border border-[#1558b0]/15 bg-[#f0f7ff] p-4 text-sm">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-[#0f3f8a]">
                              {quote.from} → {quote.to || "Your destination"}
                            </span>
                            <span className="rounded-full bg-[#0066cc]/12 px-2.5 py-0.5 text-[14px] sm:text-xs font-bold text-[#0f3f8a]">
                              {quote.tripType === "return" ? "Return trip" : "One way"}
                            </span>
                          </div>
                          <p className="mt-2 text-[14px] sm:text-xs text-[#52647a]">
                            {quote.departureDate
                              ? `Dates: ${quote.departureDate}${
                                  quote.returnDate ? ` → ${quote.returnDate}` : ""
                                }`
                              : "Flexible dates"}
                            {" · "}
                            {quote.adults} adult{quote.adults > 1 ? "s" : ""}
                            {quote.children > 0 ? `, ${quote.children} child` : ""}
                            {quote.infants > 0 ? `, ${quote.infants} infant` : ""}
                          </p>
                          <p className="mt-2.5 text-[14px] sm:text-xs leading-relaxed text-[#334155]">
                            Send this trip to us on WhatsApp. An advisor
                            replies within 24 business hours.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Footer Controls */}
            <div className="mt-5 flex items-center justify-between gap-3">
              {quote.step > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    dispatch(setQuoteStep((quote.step - 1) as 1 | 2))
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#1558b0]/20 px-4 py-2 text-[14px] sm:text-xs font-bold text-[#0f3f8a] transition hover:bg-[#f0f7ff]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-[14px] sm:text-xs font-medium text-[#52647a]">
                  Best negotiated fares & baggage
                </span>
              )}

              {quote.step < 3 ? (
                <button type="button" onClick={handleNextStep} className={stepButton}>
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={stepButton}>
                  <span>Send on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Right Glass Card: Sub-Saharan Africa */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-xl shadow-panel">
            <div>
              <p className="text-[14px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                Sub-Saharan Africa
              </p>

              <div className="mt-3.5 grid grid-cols-2 gap-1.5">
                {HERO_AFRICA_PREVIEW.map((country) => (
                  <button
                    key={country.slug}
                    type="button"
                    onClick={() => handleSelectQuickCountry(country.name)}
                    className={`flex items-center gap-2 rounded-lg px-2 py-3 text-left lg:py-1.5 text-[14px] sm:text-[13px] font-medium transition ${
                      quote.to === country.name
                        ? "bg-white/22 text-white"
                        : "text-white/92 hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    <FlagSprite flagIndex={country.flagIndex} size="sm" />
                    <span className="truncate">{country.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px flex-1 bg-white/18" />
                <span className="text-[14px] sm:text-[10.8px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                  + 7 more countries
                </span>
                <span className="h-px flex-1 bg-white/18" />
              </div>

              <a
                href="#destinations"
                className="flex min-h-11 items-center justify-between text-[14px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] text-white/95 transition hover:text-[#7dd3fc]"
              >
                <span>Discover</span>
                <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" />
              </a>
            </div>
          </div>
        </div>

        {/* Boarding-Pass Open Hours Ticket */}
        <div className="mx-auto mt-8 max-w-[440px]">
          <a
            href="#contact"
            className="flex h-[126px] w-full items-stretch overflow-hidden rounded-2xl border border-white/22 shadow-panel"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(11,40,89,0.94) 0%, rgba(15,63,138,0.92) 60%, rgba(21,88,176,0.92) 100%)",
            }}
          >
            <div className="flex flex-1 flex-col items-center justify-center px-5 py-3 text-center">
              <span className="text-[14px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#e0f2fe]">
                Open
              </span>
              <p className="mt-1 text-[17px] leading-snug text-white">
                <strong className="font-bold text-[#38bdf8]">Monday</strong> to{" "}
                <strong className="font-bold text-[#38bdf8]">Saturday</strong>
              </p>
              <p className="text-[16px] leading-snug text-white/95">
                from <strong className="font-bold">8am</strong> to{" "}
                <strong className="font-bold">5pm</strong>{" "}
                <span className="text-[14px] sm:text-[12px] italic text-white/85">
                  Sunday closed
                </span>
              </p>
              <img
                src={ASSETS.heroBarcode}
                alt=""
                className="mt-2 h-[14px] w-[120px] opacity-80"
              />
            </div>

            <div className="flex w-[92px] flex-col items-center justify-center border-l border-dashed border-white/35 bg-[#091c3a]/90 px-2">
              <img
                src={ASSETS.heroTicketPlane}
                alt=""
                className="h-[22px] w-[22px]"
              />
              <span className="mt-1.5 text-[14px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white">
                Travel
              </span>
            </div>
          </a>
        </div>

        {/* Contact & Address Bar */}
        <div className="mx-auto mt-5 flex max-w-[760px] flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-white/18 bg-[#061329]/75 px-5 py-3 text-[14px] sm:text-[13px] text-white backdrop-blur-md sm:rounded-full">
          <a
            href="tel:+33960419487"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap lg:min-h-0 font-semibold text-white tabular-nums transition-colors duration-200 hover:text-[#7dd3fc]"
          >
            <Phone className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>+33 9 60 41 94 87</span>
          </a>
          <span className="hidden h-3.5 w-px bg-white/20 sm:inline-block" />
          <a
            href="https://www.google.com/maps/search/?api=1&query=65+Rue+Louis+Blanc+75010+Paris"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap lg:min-h-0 text-white/95 transition-colors duration-200 hover:text-[#7dd3fc]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>65 Rue Louis Blanc, 75010 Paris</span>
          </a>
          <span className="hidden h-3.5 w-px bg-white/20 sm:inline-block" />
          <a
            href="https://wa.me/33758803516"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap lg:min-h-0 text-white/95 tabular-nums transition-colors duration-200 hover:text-[#7dd3fc]"
          >
            <Phone className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>WhatsApp +33 7 58 80 35 16</span>
            <span className="ml-1 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white/15 px-2 py-0.5 text-[14px] sm:text-[11px] font-bold text-[#93c5fd]">
              <Clock className="h-2.5 w-2.5" />
              Mon–Sat
            </span>
          </a>
        </div>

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
