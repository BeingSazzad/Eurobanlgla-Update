"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Select, type SelectProps } from "antd";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  BedDouble,
  Bus,
  ChevronRight,
  MapPin,
  Minus,
  MoonStar,
  Plane,
  PlaneTakeoff,
  Plus,
  X,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { WHATSAPP_URL } from "@/config/contact";
import { PILGRIMAGE_PLANS } from "@/data/hajj";
import {
  AIRPORT_SELECT_OPTIONS,
  FLIGHT_SELECT_OPTIONS,
  PLACE_SELECT_OPTIONS,
} from "@/components/shared/routeOptions";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  MAX_FLIGHTS,
  MAX_ROOMS,
  addQuoteLeg,
  adjustQuotePassenger,
  adjustQuoteRooms,
  passengerMax,
  removeQuoteLeg,
  setQuoteDates,
  setQuoteFrom,
  setQuoteService,
  setQuoteStep,
  setQuoteText,
  setQuoteTo,
  setQuoteTripType,
  swapQuoteRoute,
  updateQuoteLeg,
  type QuoteAssistantState,
  type QuoteService,
  type TripType,
} from "@/redux/slices/travelSlice";

/** The same four request types as the search box on eurobanglatravels.com, with the site's menu icons. */
const SERVICES: { id: QuoteService; label: string; icon: LucideIcon }[] = [
  { id: "flight", label: "Flight", icon: Plane },
  { id: "hajj", label: "Hajj & Umrah", icon: MoonStar },
  { id: "hotel", label: "Hotel", icon: BedDouble },
  { id: "bus", label: "Bus", icon: Bus },
];

const HEADINGS: Record<QuoteService, [string, string, string]> = {
  flight: ["Where would you like to fly?", "Dates & number of passengers", "Your flight request is ready"],
  hajj: ["Which package interests you?", "When, and how many pilgrims?", "Your Hajj & Umrah request is ready"],
  hotel: ["Where do you need a hotel?", "Dates, rooms and guests", "Your hotel request is ready"],
  bus: ["Where are you going?", "Date & number of passengers", "Your bus request is ready"],
};

const TRIP_TYPES: { id: TripType; label: string }[] = [
  { id: "return", label: "Return" },
  { id: "oneway", label: "One way" },
  { id: "multi", label: "Multi-city" },
];

const PLAN_OPTIONS = (["Umrah", "Hajj"] as const).map((type) => ({
  label: type,
  options: PILGRIMAGE_PLANS.filter((plan) => plan.type === type).map((plan) => ({
    value: plan.slug,
    label: (
      <span className="flex items-center justify-between gap-3">
        <span>{plan.name}</span>
        <span className="text-muted">{plan.duration}</span>
      </span>
    ),
  })),
}));

const LABEL = "mb-1.5 block type-label text-body";

const PASSENGERS: { key: "adults" | "children" | "infants"; label: string; min: number }[] = [
  { key: "adults", label: "Adults", min: 1 },
  { key: "children", label: "Children", min: 0 },
  { key: "infants", label: "Infants", min: 0 },
];

const formatDate = (iso: string | null) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : null;
const formatMonth = (yearMonth: string) =>
  new Date(`${yearMonth}-01T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function people(q: QuoteAssistantState, withInfants: boolean) {
  return [
    count(q.adults, "adult"),
    q.children > 0 && count(q.children, "child", "children"),
    withInfants && q.infants > 0 && count(q.infants, "infant"),
  ]
    .filter(Boolean)
    .join(", ");
}

/** What step 3 shows, and the same request written out for WhatsApp or the contact form. */
function describe(q: QuoteAssistantState) {
  const to = q.to || "Bangladesh";
  switch (q.service) {
    case "flight": {
      if (q.tripType === "multi") {
        const legs = [{ from: q.from, to, date: q.departureDate }, ...q.extraLegs];
        const lines = legs.map(
          (leg, i) => `${i + 1}. ${leg.from || "?"} → ${leg.to || "?"}, ${formatDate(leg.date) ?? "flexible date"}`
        );
        return {
          title: `${legs.length} flights`,
          chip: "Multi-city",
          lines: [...lines, people(q, true)],
          message: `Hello, I would like a multi-city flight quote: ${legs
            .map((leg, i) => `${i + 1}) ${leg.from} to ${leg.to} on ${formatDate(leg.date) ?? "a flexible date"}`)
            .join("; ")}. Travellers: ${people(q, true)}.`,
        };
      }
      const dates = q.departureDate
        ? `${formatDate(q.departureDate)}${q.returnDate ? ` to ${formatDate(q.returnDate)}` : ""}`
        : "Flexible dates";
      const kind = q.tripType === "return" ? "Return trip" : "One way";
      return {
        title: `${q.from} → ${to}`,
        chip: kind,
        lines: [dates, people(q, true)],
        message: `Hello, I would like a flight quote: ${q.from} to ${to}, ${kind.toLowerCase()}, ${dates.toLowerCase()}, ${people(q, true)}.`,
      };
    }
    case "hajj": {
      const plan = PILGRIMAGE_PLANS.find((p) => p.slug === q.hajjPlan);
      const when = q.travelMonth ? `Travelling in ${formatMonth(q.travelMonth)}` : "Flexible dates";
      return {
        title: plan ? plan.name : "Hajj or Umrah package",
        chip: plan ? plan.duration : "Help me choose",
        lines: [when, people(q, false)],
        message: `Hello, I would like a quote for ${
          plan ? `the ${plan.name} package (${plan.duration})` : "a Hajj or Umrah package, please help me choose"
        }. ${when}, ${people(q, false)}.`,
      };
    }
    case "hotel": {
      const dates = q.departureDate
        ? `${formatDate(q.departureDate)}${q.returnDate ? ` to ${formatDate(q.returnDate)}` : ""}`
        : "Flexible dates";
      return {
        title: `Hotel in ${q.hotelCity}`,
        chip: count(q.rooms, "room"),
        lines: [dates, people(q, false)],
        message: `Hello, I would like a hotel quote in ${q.hotelCity}: ${dates.toLowerCase()}, ${count(q.rooms, "room")}, ${people(q, false)}.`,
      };
    }
    case "bus": {
      const date = formatDate(q.departureDate) ?? "Flexible date";
      return {
        title: `${q.busFrom} → ${q.busTo}`,
        chip: "Bus",
        lines: [date, people(q, false)],
        message: `Hello, I would like a bus ticket quote: ${q.busFrom} to ${q.busTo}, ${date.toLowerCase()}, ${people(q, false)}.`,
      };
    }
  }
}

/** One counter in the travellers row: label, then minus, number, plus. */
function Counter({
  label,
  value,
  canLess,
  canMore,
  onChange,
}: {
  label: string;
  value: number;
  canLess: boolean;
  canMore: boolean;
  onChange: (delta: number) => void;
}) {
  const BUTTON =
    "flex size-11 lg:size-8 items-center justify-center rounded-full border border-line-strong bg-white text-navy-mid disabled:opacity-40";
  return (
    <div className="flex items-center justify-between rounded-xl border border-line-strong bg-tint py-1 pl-3 pr-1 sm:flex-col sm:p-2">
      <span className="text-[14px] font-bold text-muted sm:text-[13px]">{label}</span>
      <div className="flex items-center gap-2 sm:mt-1">
        <button type="button" disabled={!canLess} aria-label={`Fewer ${label.toLowerCase()}`} onClick={() => onChange(-1)} className={BUTTON}>
          <Minus className="h-3 w-3" />
        </button>
        <span className="min-w-[16px] text-center text-sm font-extrabold text-ink" aria-live="polite">
          {value}
        </span>
        <button type="button" disabled={!canMore} aria-label={`More ${label.toLowerCase()}`} onClick={() => onChange(1)} className={BUTTON}>
          <Plus className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

/** Swap button between two route fields (flight and bus). */
function SwapButton({ onSwap }: { onSwap: () => void }) {
  const [turned, setTurned] = useState(false);
  return (
    <div className="relative z-10 -my-3.5 flex justify-center sm:static sm:my-0">
      <button
        type="button"
        onClick={() => {
          setTurned((t) => !t);
          onSwap();
        }}
        aria-label="Swap departure and destination"
        className="flex size-11 items-center justify-center rounded-full border border-[#dce4ef] bg-white text-slate-500 shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition hover:border-brand/40 hover:text-brand active:scale-95 lg:h-10 lg:w-10"
      >
        <span className="inline-flex sm:rotate-90">
          <ArrowUpDown className={`h-4 w-4 transition-transform duration-300 ${turned ? "rotate-180" : ""}`} />
        </span>
      </button>
    </div>
  );
}

/** Compact inset-label wrapper so From/To labels sit inside the border box and save vertical space. */
function InsetRouteField({
  htmlFor,
  label,
  icon: Icon,
  children,
}: {
  htmlFor: string;
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="group flex items-center gap-2.5 rounded-2xl border border-[#dce4ef] bg-white px-3.5 py-2 transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15">
      <Icon
        className="h-[18px] w-[18px] shrink-0 text-slate-400 transition-colors group-focus-within:text-brand"
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <label
          htmlFor={htmlFor}
          className="block text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500"
        >
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

/**
 * Hero quote card: pick a request type (flight, Hajj & Umrah, hotel, bus), fill in two short steps,
 * then send the request to an advisor as a ready-written WhatsApp message, or through the contact form.
 */
export default function QuoteAssistant({ className = "" }: { className?: string }) {
  const dispatch = useAppDispatch();
  const quote = useAppSelector((s) => s.travel.quoteAssistant);
  const { service, step } = quote;

  // Earliest bookable date and the next 18 months (steps 2 and 3 only render after a click, so no SSR mismatch)
  const [todayIso] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  const [months] = useState(() => {
    const d = new Date();
    return Array.from({ length: 18 }, (_, i) => {
      const m = new Date(d.getFullYear(), d.getMonth() + i, 1);
      const value = `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`;
      return { value, label: formatMonth(value) };
    });
  });

  const formRef = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    const form = formRef.current;
    if (!form || !window.matchMedia("(max-width: 1023px)").matches) return;
    form.focus({ preventScroll: true });
    form.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [step]);

  // Steps differ in height: measure the active one and animate the wrapper to it
  const stepBodyRef = useRef<HTMLDivElement>(null);
  const [stepHeight, setStepHeight] = useState<number | "auto">("auto");
  useEffect(() => {
    const el = stepBodyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStepHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Step 1 must name the place before the request makes sense; flights fall back to Bangladesh
  const routeReady =
    service === "hotel"
      ? quote.hotelCity.trim() !== ""
      : service === "bus"
        ? quote.busFrom.trim() !== "" && quote.busTo.trim() !== ""
        : service === "flight" && quote.tripType === "multi"
          ? quote.extraLegs.every((leg) => leg.from && leg.to)
          : true;

  const goNext = () => {
    if (step === 1 && service === "flight" && !quote.to) dispatch(setQuoteTo("Bangladesh"));
    dispatch(setQuoteStep(step === 1 ? 2 : 3));
  };

  const summary = describe(quote);
  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(summary.message)}`;
  const contactHref = `/contact?trip=${encodeURIComponent(summary.message)}#contact`;

  const travellers = (withInfants: boolean) => (
    <div className={`grid gap-2 ${withInfants ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {(withInfants ? PASSENGERS : PASSENGERS.slice(0, 2)).map((pax) => (
        <Counter
          key={pax.key}
          label={pax.label}
          value={quote[pax.key]}
          canLess={quote[pax.key] > pax.min}
          canMore={quote[pax.key] < passengerMax(quote, pax.key)}
          onChange={(delta) => dispatch(adjustQuotePassenger({ type: pax.key, delta }))}
        />
      ))}
    </div>
  );

  const dateField = (id: string, label: string, value: string | null, min: string, onChange: (v: string | null) => void) => (
    <div key={id}>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <input id={id} type="date" min={min} value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className="field" />
    </div>
  );

  return (
    <div
      ref={formRef}
      tabIndex={-1}
      aria-label={HEADINGS[service][step - 1]}
      role="group"
      className={`relative scroll-mt-20 flex min-w-0 flex-col justify-between rounded-2xl sm:rounded-3xl border border-white/75 bg-white/96 p-4 text-ink shadow-panel backdrop-blur-md sm:p-7 ${className}`}
    >
      <div>
        {/* Request type: bright pill tabs with proportional width so "Hajj & Umrah" keeps comfortable padding */}
        <div className="flex items-stretch gap-1 rounded-2xl bg-slate-100/90 p-1" aria-label="Request type">
          {SERVICES.map(({ id, label, icon: Icon }) => {
            const active = service === id;
            const isWide = id === "hajj";
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => dispatch(setQuoteService(id))}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition sm:flex-1 sm:flex-row sm:gap-2 sm:px-3 sm:py-2.5 sm:text-[13.5px] ${
                  isWide ? "flex-[1.35] px-1" : "flex-1 px-1"
                } ${
                  active
                    ? "bg-brand text-white shadow-[0_6px_14px_rgba(0,102,204,0.28)]"
                    : "text-muted hover:bg-white/70 hover:text-ink"
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Progress: fill width animates 33% -> 66% -> 100%; each third jumps to its step */}
        <div className="mt-4 flex items-center gap-3">
          <div className="relative flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-line-strong">
              <motion.div
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="h-full rounded-full bg-brand"
              />
            </div>
            <div className="absolute -inset-y-5 inset-x-0 grid grid-cols-3">
              {([1, 2, 3] as const).map((target) => (
                <button
                  key={target}
                  type="button"
                  aria-label={`Go to step ${target}`}
                  disabled={target > 1 && !routeReady}
                  onClick={() => dispatch(setQuoteStep(target))}
                  className="h-full disabled:cursor-not-allowed"
                />
              ))}
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-brand/10 px-3 py-1 text-[14px] font-extrabold text-navy-mid sm:text-[13px]">
            Step {step} / 3
          </span>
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
                key={`${service}-${step}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <h2 className="type-h4 font-display text-ink">{HEADINGS[service][step - 1]}</h2>
                  {service === "flight" && step === 1 && (
                    <fieldset className="flex flex-wrap items-center justify-start gap-x-4 gap-y-2">
                      <legend className="sr-only">Trip type</legend>
                      {TRIP_TYPES.map((type) => (
                        <label key={type.id} className="flex min-h-9 cursor-pointer items-center gap-2 text-[13px] font-semibold text-muted has-checked:text-brand sm:text-[14px]">
                          <input
                            type="radio"
                            name="trip-type"
                            value={type.id}
                            checked={quote.tripType === type.id}
                            onChange={() => dispatch(setQuoteTripType(type.id))}
                            className="size-4 cursor-pointer accent-brand"
                          />
                          {type.label}
                        </label>
                      ))}
                    </fieldset>
                  )}
                </div>

                {/* ---------- FLIGHT ---------- */}
                {service === "flight" && step === 1 && (
                  <div className="mt-4 space-y-4">

                    {quote.tripType !== "multi" ? (
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
                        <InsetRouteField htmlFor="quote-from" label="From" icon={PlaneTakeoff}>
                          <Select
                            id="quote-from"
                            variant="borderless"
                            value={quote.from}
                            onChange={(val) => dispatch(setQuoteFrom(val))}
                            className="w-full border-l-0! pl-0! outline-none! shadow-none!"
                            options={AIRPORT_SELECT_OPTIONS}
                          />
                        </InsetRouteField>
                        <SwapButton onSwap={() => dispatch(swapQuoteRoute())} />
                        <InsetRouteField htmlFor="quote-to" label="To" icon={MapPin}>
                          <Select
                            id="quote-to"
                            variant="borderless"
                            showSearch
                            placeholder="Select destination"
                            value={quote.to || undefined}
                            onChange={(val) => dispatch(setQuoteTo(val))}
                            className="w-full border-l-0! pl-0! outline-none! shadow-none!"
                            options={FLIGHT_SELECT_OPTIONS}
                          />
                        </InsetRouteField>
                      </div>
                    ) : (
                      // Multi-city: one row per flight, up to three; the next flight starts where the last one lands
                      <ol className="space-y-3">
                        {[{ from: quote.from, to: quote.to }, ...quote.extraLegs].map((leg, i) => (
                          <li key={i} className="rounded-2xl border border-line bg-surface p-3">
                            <div className="flex items-center justify-between">
                              <span className="type-label text-brand">Flight {i + 1}</span>
                              {i > 0 && (
                                <button
                                  type="button"
                                  onClick={() => dispatch(removeQuoteLeg(i - 1))}
                                  aria-label={`Remove flight ${i + 1}`}
                                  className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-white hover:text-ink"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              <Select
                                aria-label={`Flight ${i + 1} from`}
                                showSearch
                                placeholder="From"
                                value={leg.from || undefined}
                                onChange={(val) =>
                                  i === 0 ? dispatch(setQuoteFrom(val)) : dispatch(updateQuoteLeg({ index: i - 1, from: val }))
                                }
                                className="w-full"
                                size="large"
                                options={(i === 0 ? AIRPORT_SELECT_OPTIONS : PLACE_SELECT_OPTIONS) as SelectProps["options"]}
                              />
                              <Select
                                aria-label={`Flight ${i + 1} to`}
                                showSearch
                                placeholder="To"
                                value={leg.to || undefined}
                                onChange={(val) =>
                                  i === 0 ? dispatch(setQuoteTo(val)) : dispatch(updateQuoteLeg({ index: i - 1, to: val }))
                                }
                                className="w-full"
                                size="large"
                                options={(i === 0 ? FLIGHT_SELECT_OPTIONS : PLACE_SELECT_OPTIONS) as SelectProps["options"]}
                              />
                            </div>
                          </li>
                        ))}
                        {quote.extraLegs.length < MAX_FLIGHTS - 1 && (
                          <li>
                            <button
                              type="button"
                              onClick={() => dispatch(addQuoteLeg())}
                              className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand hover:underline"
                            >
                              <Plus aria-hidden="true" className="h-4 w-4" />
                              Add a flight
                            </button>
                          </li>
                        )}
                      </ol>
                    )}
                  </div>
                )}

                {service === "flight" && step === 2 && (
                  <div className="mt-4 space-y-3.5">
                    {quote.tripType === "multi" ? (
                      <div className={`grid grid-cols-1 gap-3 ${quote.extraLegs.length > 1 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                        {dateField("quote-leg-0", "Flight 1", quote.departureDate, todayIso, (v) =>
                          dispatch(setQuoteDates({ departureDate: v }))
                        )}
                        {quote.extraLegs.map((leg, i) =>
                          dateField(
                            `quote-leg-${i + 1}`,
                            `Flight ${i + 2}`,
                            leg.date,
                            (i === 0 ? quote.departureDate : quote.extraLegs[i - 1].date) ?? todayIso,
                            (v) => dispatch(updateQuoteLeg({ index: i, date: v }))
                          )
                        )}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {dateField("quote-depart", "Departure", quote.departureDate, todayIso, (v) =>
                          dispatch(setQuoteDates({ departureDate: v }))
                        )}
                        {quote.tripType === "return" &&
                          dateField("quote-return", "Return", quote.returnDate, quote.departureDate ?? todayIso, (v) =>
                            dispatch(setQuoteDates({ returnDate: v }))
                          )}
                      </div>
                    )}
                    {travellers(true)}
                  </div>
                )}

                {/* ---------- HAJJ & UMRAH ---------- */}
                {service === "hajj" && step === 1 && (
                  <div className="mt-4">
                    <label htmlFor="quote-plan" className={LABEL}>
                      Package
                    </label>
                    <Select
                      id="quote-plan"
                      allowClear
                      placeholder="Not sure yet, help me choose"
                      value={quote.hajjPlan || undefined}
                      onChange={(val) => dispatch(setQuoteText({ field: "hajjPlan", value: val ?? "" }))}
                      className="w-full"
                      size="large"
                      options={PLAN_OPTIONS}
                    />
                    <Link
                      href="/hajj-umrah"
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline"
                    >
                      Compare all packages
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                )}

                {service === "hajj" && step === 2 && (
                  <div className="mt-4 space-y-3.5">
                    <div>
                      <label htmlFor="quote-month" className={LABEL}>
                        Month of travel
                      </label>
                      <Select
                        id="quote-month"
                        allowClear
                        placeholder="Flexible"
                        value={quote.travelMonth || undefined}
                        onChange={(val) => dispatch(setQuoteText({ field: "travelMonth", value: val ?? "" }))}
                        className="w-full"
                        size="large"
                        options={months}
                      />
                    </div>
                    {travellers(false)}
                  </div>
                )}

                {/* ---------- HOTEL ---------- */}
                {service === "hotel" && step === 1 && (
                  <div className="mt-4">
                    <label htmlFor="quote-city" className={LABEL}>
                      City
                    </label>
                    <input
                      id="quote-city"
                      type="text"
                      autoComplete="off"
                      placeholder="e.g. Makkah, Madinah, Dhaka, Dubai"
                      value={quote.hotelCity}
                      onChange={(e) => dispatch(setQuoteText({ field: "hotelCity", value: e.target.value }))}
                      className="field"
                    />
                  </div>
                )}

                {service === "hotel" && step === 2 && (
                  <div className="mt-4 space-y-3.5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {dateField("quote-checkin", "Check-in", quote.departureDate, todayIso, (v) =>
                        dispatch(setQuoteDates({ departureDate: v }))
                      )}
                      {dateField("quote-checkout", "Check-out", quote.returnDate, quote.departureDate ?? todayIso, (v) =>
                        dispatch(setQuoteDates({ returnDate: v }))
                      )}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <Counter
                        label="Rooms"
                        value={quote.rooms}
                        canLess={quote.rooms > 1}
                        canMore={quote.rooms < MAX_ROOMS}
                        onChange={(delta) => dispatch(adjustQuoteRooms(delta))}
                      />
                      {(["adults", "children"] as const).map((key) => (
                        <Counter
                          key={key}
                          label={key === "adults" ? "Adults" : "Children"}
                          value={quote[key]}
                          canLess={quote[key] > (key === "adults" ? 1 : 0)}
                          canMore={quote[key] < passengerMax(quote, key)}
                          onChange={(delta) => dispatch(adjustQuotePassenger({ type: key, delta }))}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------- BUS ---------- */}
                {service === "bus" && step === 1 && (
                  <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
                    <InsetRouteField htmlFor="quote-bus-from" label="From" icon={Bus}>
                      <input
                        id="quote-bus-from"
                        type="text"
                        placeholder="City"
                        value={quote.busFrom}
                        onChange={(e) => dispatch(setQuoteText({ field: "busFrom", value: e.target.value }))}
                        className="h-6 w-full border-0 bg-transparent p-0 text-[14px] font-semibold text-ink placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
                      />
                    </InsetRouteField>
                    <SwapButton
                      onSwap={() => {
                        dispatch(setQuoteText({ field: "busFrom", value: quote.busTo }));
                        dispatch(setQuoteText({ field: "busTo", value: quote.busFrom }));
                      }}
                    />
                    <InsetRouteField htmlFor="quote-bus-to" label="To" icon={MapPin}>
                      <input
                        id="quote-bus-to"
                        type="text"
                        placeholder="City"
                        value={quote.busTo}
                        onChange={(e) => dispatch(setQuoteText({ field: "busTo", value: e.target.value }))}
                        className="h-6 w-full border-0 bg-transparent p-0 text-[14px] font-semibold text-ink placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
                      />
                    </InsetRouteField>
                  </div>
                )}

                {service === "bus" && step === 2 && (
                  <div className="mt-4 space-y-3.5">
                    {dateField("quote-bus-date", "Date", quote.departureDate, todayIso, (v) =>
                      dispatch(setQuoteDates({ departureDate: v }))
                    )}
                    {travellers(false)}
                  </div>
                )}

                {/* ---------- STEP 3: the same summary for every request type ---------- */}
                {step === 3 && (
                  <div className="mt-4 rounded-2xl border border-line-strong bg-tint p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-navy-mid">{summary.title}</span>
                      <span className="rounded-full bg-brand/12 px-2.5 py-0.5 text-[14px] font-bold text-navy-mid sm:text-xs">
                        {summary.chip}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-0.5 text-[14px] text-muted sm:text-xs">
                      {summary.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-body sm:text-xs">
                      Send it on WhatsApp and an advisor replies within 24 business hours. Prefer email?{" "}
                      <Link href={contactHref} className="font-semibold text-brand underline underline-offset-2 hover:text-navy-mid">
                        Use the contact form
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Footer controls */}
      <div className={`mt-5 flex items-center justify-between gap-3 ${step === 3 ? "max-[400px]:flex-col-reverse max-[400px]:[&>*]:w-full" : ""}`}>
        {step > 1 ? (
          <button type="button" onClick={() => dispatch(setQuoteStep((step - 1) as 1 | 2))} className="btn btn-outline">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
        ) : (
          <span className="hidden text-[14px] font-medium text-muted sm:inline sm:text-xs">
            {service === "flight" ? "Best negotiated fares & baggage" : "Reply within 24 business hours"}
          </span>
        )}

        {step < 3 ? (
          <button type="button" onClick={goNext} disabled={step === 1 && !routeReady} className={`btn btn-primary ml-auto ${step === 1 ? "w-full sm:w-auto" : ""}`}>
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary ml-auto">
            <span>Send on WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}
