"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeader";
import Reveal from "@/components/web-pages/hajj/Reveal";
import { ASSETS } from "@/data/site";

const TEAM_SLIDES = [
  {
    src: ASSETS.specialistPhoto,
    alt: "Euro Bangla Travel advisors around the consultation desk in Paris",
    caption: "Paris Consultation Desk · 65 Rue Louis Blanc",
    position: "object-[center_55%]",
  },
  {
    src: ASSETS.parisAgencyPhoto,
    alt: "The Euro Bangla Travel team in blue uniforms inside the Paris agency",
    caption: "Dedicated Multilingual Advisors · 6 Days a Week",
    position: "object-[center_35%]",
  },
  {
    src: ASSETS.formalitiesPhoto,
    alt: "The Euro Bangla Travel team together in Bangladesh jerseys",
    caption: "Trusted by Families Since 2012",
    position: "object-[center_30%]",
  },
];

/** Home "About us": words on top, multi-photo team slider full width under them. */
export default function SpecialistSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = TEAM_SLIDES.length;
  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % total), 6000);
    return () => window.clearTimeout(timer);
  }, [active, paused, total]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  return (
    <section
      id="specialist"
      className="relative overflow-hidden section-y text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle 560px at 88% 0%, rgba(56, 189, 248, 0.2), transparent 70%), linear-gradient(160deg, #071a3d 0%, #0b2859 55%, #0f3f8a 100%)",
      }}
    >
      {/* Faded dotted world map behind the heading, gone before it reaches the photograph. */}
      <img
        src="/assets/world-dotted-map.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] w-full object-cover opacity-[0.06] brightness-0 invert [mask-image:linear-gradient(to_bottom,black_10%,transparent_80%)]"
      />
      <div className="relative mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow label="About us" icon={CalendarCheck} dark />
            <h2 className="type-h2 mt-5 max-w-[16ch] text-balance font-display font-bold">
              The people behind your journey
            </h2>
          </div>

          <div>
            <p className="max-w-[56ch] text-[17px] leading-relaxed text-on-dark">
              Flights, Hajj and Umrah, visas, tours, hotels and bus tickets, arranged by one team. You get a clear quote,
              honest advice on your papers and someone to call until you travel.
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="btn btn-lg btn-light"
              >
                Read more about us
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <Reveal>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Euro Bangla Travel team photos"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
            }}
            className="group relative mt-12 overflow-hidden rounded-3xl border border-white/15 skeleton-dark shadow-[0_24px_56px_-18px_rgba(2,10,28,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:mt-16"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[2/1]">
              {TEAM_SLIDES.map((s, i) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  aria-hidden={i !== active}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${s.position} ${
                    i === active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous team photo"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 btn btn-icon btn-ghost bg-navy-deep/70 backdrop-blur-md sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next team photo"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 btn btn-icon btn-ghost bg-navy-deep/70 backdrop-blur-md sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-navy-deep/55 px-3 py-1 backdrop-blur-sm sm:bottom-5">
              {TEAM_SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show team photo ${i + 1}`}
                  aria-current={i === active}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      i === active
                        ? "h-2 w-5 bg-white"
                        : "h-2 w-2 bg-white/55 hover:bg-white/90"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
