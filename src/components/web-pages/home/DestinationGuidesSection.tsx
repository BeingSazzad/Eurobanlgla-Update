"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Stamp } from "lucide-react";
import { DESTINATIONS } from "@/Mockdata";
import { VISA_COUNTRIES } from "@/visaData";
import CountryFlag from "@/components/ui/CountryFlag";
import SectionHeader from "@/components/ui/SectionHeader";
import FlightDividerSection from "./FlightDividerSection";

const PHOTO_POSITION: Record<string, string> = {
  australia: "object-[78%_50%]",
  "united-kingdom": "object-[75%_50%]",
  "united-states": "object-[66%_50%]",
  germany: "object-[36%_50%]",
};

/** Only countries with a visa page. Photos are portrait crops made for these cards. */
const COUNTRIES = VISA_COUNTRIES.flatMap((visa) => {
  const destination = DESTINATIONS.find((d) => d.slug === visa.slug);
  return destination ? [{ ...visa, flag: destination.flag, image: `/assets/photos/visa/${visa.slug}.jpg` }] : [];
});

const COUNT = COUNTRIES.length;
const wrap = (i: number) => (i + COUNT) % COUNT;

/** Signed distance from the centre card, going the shorter way round the loop. */
const offsetFrom = (index: number, active: number) => {
  const half = Math.floor(COUNT / 2);
  return wrap(index - active + half) - half;
};

/** Coverflow position: side cards turn inwards, the outermost pair also shrinks. */
const placement = (offset: number) => {
  const side = Math.sign(offset);
  const far = Math.abs(offset);
  const x = far < 2 ? `calc(${offset} * (100% + 18px))` : `calc(${offset} * (100% + 6px))`;
  return {
    transform: `translateX(${x}) perspective(900px) rotateY(${side * -18}deg) scale(${far < 2 ? 1 : 0.88})`,
    zIndex: 10 - far,
    opacity: far > 2 ? 0 : 1,
    pointerEvents: far > 2 ? ("none" as const) : undefined,
  };
};

const ARROW =
  "flex h-10 w-10 items-center justify-center rounded-full border border-[#c9dcf3] bg-white text-[#0066cc] transition-colors hover:border-[#0066cc] hover:bg-[#0066cc] hover:text-white";

/**
 * Visa countries as a coverflow. A side card moves to the centre;
 * the centre card opens that country's document checklist.
 */
export default function DestinationGuidesSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const dragFrom = useRef<number | null>(null);
  const dragged = useRef(false);
  const lastWheel = useRef(0);
  const move = (step: number) => setActive((i) => wrap(i + step));

  // Advances by itself; waits while someone is using it, and never with reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((i) => wrap(i + 1)), 5000);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = wrap(active + step);
    setActive(next);
    if (cards.current.includes(e.target as HTMLAnchorElement)) {
      cards.current[next]?.focus({ preventScroll: true });
    }
  };

  return (
    <section
      id="guides"
      className="relative bg-[#f4f8fc] pb-20 pt-6 sm:pb-24 lg:pb-28"
    >
      <FlightDividerSection className="mb-10" />
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visa support"
          icon={Stamp}
          title="Countries we help you apply for"
          subtitle="Document checklists and appointment guidance for the files clients ask about most."
        />

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Visa countries"
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
        >
          {/* Drag with mouse or finger, or scroll sideways. The first card moves early, the next ones need a long pull. */}
          <div
            className="mt-10 grid cursor-grab touch-pan-y select-none justify-items-center overflow-clip overscroll-x-contain pb-16 pt-4 active:cursor-grabbing"
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              dragFrom.current = e.clientX;
              dragged.current = false;
            }}
            onPointerMove={(e) => {
              if (dragFrom.current === null) return;
              const moved = e.clientX - dragFrom.current;
              if (Math.abs(moved) < (dragged.current ? 260 : 60)) return;
              // Capture only once it is a drag, so an ordinary click still reaches the card.
              e.currentTarget.setPointerCapture(e.pointerId);
              dragged.current = true;
              dragFrom.current = e.clientX;
              move(moved < 0 ? 1 : -1);
            }}
            onPointerUp={() => {
              dragFrom.current = null;
            }}
            onPointerCancel={() => {
              dragFrom.current = null;
            }}
            onPointerLeave={() => {
              dragFrom.current = null;
            }}
            onClickCapture={(e) => {
              if (!dragged.current) return;
              dragged.current = false;
              e.preventDefault();
              e.stopPropagation();
            }}
            onWheel={(e) => {
              if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return;
              if (e.timeStamp - lastWheel.current < 700) return;
              lastWheel.current = e.timeStamp;
              move(e.deltaX > 0 ? 1 : -1);
            }}
          >
            {COUNTRIES.map((country, i) => {
              const offset = offsetFrom(i, active);
              const isActive = offset === 0;
              return (
                <Link
                  key={country.slug}
                  href={`/visa/${country.slug}`}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  tabIndex={isActive ? 0 : -1}
                  draggable={false}
                  aria-hidden={Math.abs(offset) > 2}
                  aria-label={isActive ? `Open the ${country.name} visa checklist` : `Show ${country.name}`}
                  onClick={(e) => {
                    if (isActive) return;
                    e.preventDefault();
                    setActive(i);
                  }}
                  style={placement(offset)}
                  className={`group relative col-start-1 row-start-1 aspect-[2/3] w-[min(66vw,290px)] overflow-hidden rounded-2xl bg-[#061329] text-left transition-[transform,opacity,box-shadow] duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc] motion-reduce:transition-none ${
                    isActive
                      ? "ring-2 ring-[#38bdf8]/45 shadow-[0_28px_56px_-20px_rgba(6,19,41,0.65)]"
                      : Math.abs(offset) === 1
                        ? "ring-1 ring-white/15 shadow-[0_18px_36px_-18px_rgba(6,19,41,0.45)]"
                        // The outer cards are cut by the frame, so a shadow would end in a hard edge
                        : "ring-1 ring-white/15"
                  }`}
                >
                  <img
                    src={country.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${PHOTO_POSITION[country.slug] ?? "object-center"}`}
                  />
                  {/* Bluish-dark bottom gradient only, keeping the upper photo crisp and vibrant */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#061530] via-[#091c3a]/80 via-45% to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 bg-[#061329] transition-opacity duration-500 ${
                      isActive ? "opacity-0" : "opacity-15 group-hover:opacity-5"
                    }`}
                  />
                  <span className="absolute inset-x-5 bottom-5 block text-white">
                    <span className="flex items-center gap-2">
                      <CountryFlag flag={country.flag} size="md" />
                      <span className="font-display text-[20px] font-bold leading-tight">
                        {country.name}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-[14px] text-white/85">{country.visaTypes}</span>
                    <span
                      className={`mt-3 flex items-center gap-1 text-[14px] font-semibold text-[#9fd0ff] transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      View checklist
                      <ChevronRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <button type="button" className={ARROW} aria-label="Previous country" onClick={() => setActive(wrap(active - 1))}>
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <div className="flex items-center">
              {COUNTRIES.map((country, i) => (
                <button
                  key={country.slug}
                  type="button"
                  aria-label={`Show ${country.name}`}
                  aria-current={i === active}
                  onClick={() => setActive(i)}
                  className="group flex h-11 w-6 items-center justify-center lg:h-6"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      i === active
                        ? "h-2.5 w-2.5 bg-[#0066cc] ring-2 ring-[#0066cc] ring-offset-2 ring-offset-[#f4f8fc]"
                        : "h-2 w-2 bg-[#b8d4f2] group-hover:bg-[#0066cc]"
                    }`}
                  />
                </button>
              ))}
            </div>
            <button type="button" className={ARROW} aria-label="Next country" onClick={() => setActive(wrap(active + 1))}>
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
