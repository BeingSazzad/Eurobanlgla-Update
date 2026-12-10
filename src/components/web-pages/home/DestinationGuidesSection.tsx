"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { useInView, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Stamp } from "lucide-react";
import { DESTINATIONS } from "@/data/site";
import { VISA_COUNTRIES } from "@/data/visa";
import CountryFlag from "@/components/ui/CountryFlag";
import SectionHeader from "@/components/ui/SectionHeader";

const PHOTO_POSITION: Record<string, string> = {
  germany: "object-[36%_50%]",
};

/** Countries with a bright portrait photo of their own; the others reuse the visa page banner. */
const CARD_PHOTOS = ["australia", "united-kingdom", "united-states"];

/** Only countries with a visa page. */
const COUNTRIES = VISA_COUNTRIES.flatMap((visa) => {
  const destination = DESTINATIONS.find((d) => d.slug === visa.slug);
  const folder = CARD_PHOTOS.includes(visa.slug) ? "visa/cards" : "visa";
  return destination ? [{ ...visa, flag: destination.flag, image: `/assets/photos/${folder}/${visa.slug}.jpg` }] : [];
});

const COUNT = COUNTRIES.length;
const wrap = (i: number) => (i + COUNT) % COUNT;

/** Signed distance from the centre card, going the shorter way round the loop. */
const offsetFrom = (index: number, active: number) => {
  const half = Math.floor(COUNT / 2);
  return wrap(index - active + half) - half;
};

/**
 * Size and distance from the centre, by how far out a card is. Each step is 12% smaller;
 * the distances (share of a card's width, plus pixels) keep the gaps an even 16px.
 */
const STEPS = [
  { scale: 1, shift: 0, gap: 0 },
  { scale: 0.88, shift: 94, gap: 16 },
  { scale: 0.76, shift: 176, gap: 32 },
  { scale: 0.64, shift: 246, gap: 48 },
];

/** Coverflow position: cards stay flat; the further out, the smaller. */
const placement = (offset: number) => {
  const far = Math.abs(offset);
  const { scale, shift, gap } = STEPS[Math.min(far, STEPS.length - 1)];
  const side = Math.sign(offset);
  return {
    // 270px lets all five visible cards fit inside the page width
    width: "min(66vw, 270px)",
    transform: `translateX(calc(${side * shift}% + ${side * gap}px)) scale(${scale})`,
    zIndex: 10 - far,
    opacity: far > 2 ? 0 : 1,
    pointerEvents: far > 2 ? ("none" as const) : undefined,
  };
};

/** Before the section is on screen: every card waits in the middle, a little low and hidden. */
const GATHERED = { transform: "translateY(40px) scale(0.86)", opacity: 0 };

const ARROW =
  "btn btn-icon btn-outline";

/**
 * Visa countries as a coverflow. A side card moves to the centre;
 * the centre card opens that country's document checklist.
 */
export default function DestinationGuidesSection() {
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const dragFrom = useRef<number | null>(null);
  const dragged = useRef(false);
  const lastWheel = useRef(0);
  const move = (step: number) => setActive((i) => wrap(i + step));

  // One entrance: when the cards come on screen, the centre card rises and the others fan out from behind it.
  // The server sends the cards fanned out; they are gathered only after the page runs and only if the
  // carousel starts below the fold, so they never vanish without scripts and never jump while in view.
  const stage = useRef<HTMLDivElement>(null);
  const shown = useInView(stage, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = stage.current;
    if (!el || reduceMotion) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduceMotion]);
  const gathered = armed && !shown;
  // The fan-out's staggered timing is dropped once it ends, so later moves stay quick.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!shown) return;
    const timer = window.setTimeout(() => setSettled(true), 700);
    return () => window.clearTimeout(timer);
  }, [shown]);
  const entering = armed && !settled;
  // Advances by itself once on screen; waits while someone is using it, and never with reduced motion.
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!shown || paused || reduceMotion) return;
    const timer = window.setTimeout(() => setActive((i) => wrap(i + 1)), 5000);
    return () => window.clearTimeout(timer);
  }, [active, paused, shown, reduceMotion]);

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
      className="section-y relative bg-surface"
    >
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
            ref={stage}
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
                  style={{
                    ...placement(offset),
                    ...(gathered ? GATHERED : null),
                    ...(entering
                      ? {
                          transitionDuration: "450ms",
                          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                          transitionDelay: `${Math.abs(offset) * 60}ms`,
                        }
                      : null),
                  }}
                  className={`group relative col-start-1 row-start-1 aspect-[2/3] overflow-hidden rounded-2xl bg-navy-deep text-left transition-[transform,opacity,box-shadow] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none ${
                    isActive
                      ? "ring-2 ring-accent-strong/45 shadow-[0_28px_56px_-20px_rgba(6,19,41,0.65)]"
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
                    className={`card-photo h-full w-full object-cover ${PHOTO_POSITION[country.slug] ?? "object-center"}`}
                  />
                  {/* Black fade at the bottom only, so the rest of the photo keeps its own colours */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0"
                    style={{
                      height: "55%",
                      backgroundImage:
                        "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.65) 42%, rgba(0,0,0,0) 100%)",
                    }}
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
                      className={`mt-3 flex items-center gap-1 text-[14px] font-semibold text-white underline underline-offset-4 ${
                        isActive ? "decoration-accent" : "decoration-white/40"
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
                        ? "h-2.5 w-2.5 bg-brand ring-2 ring-brand ring-offset-2 ring-offset-surface"
                        : "h-2 w-2 bg-[#b8d4f2] group-hover:bg-brand"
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
