"use client";

import React from "react";
import {
  ChevronRight,
  Compass,
  Globe2,
  Plane,
} from "lucide-react";
import {
  CountryDestination,
  SOUTH_ASIA_COUNTRIES,
  SUB_SAHARAN_COUNTRIES,
} from "@/Mockdata";
import FlagSprite from "@/components/ui/FlagSprite";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAppDispatch } from "@/redux/hooks";
import { openDestinationModal } from "@/redux/slices/travelSlice";

/** Main arrival airport, e.g. "DSS · Dakar" from "DSS · Dakar / ..." */
function mainAirport(code: string) {
  return code.split(" / ")[0];
}

/**
 * Compact, scannable guide card: photo, country, one line, where you land.
 * The long description lives in the guide modal (progressive disclosure),
 * and the whole card is the single click target.
 */
function CountryGuideCard({
  country,
  wide = false,
}: {
  country: CountryDestination;
  /** Three-up rows get a shorter photo so the cards do not tower over the four-up grid. */
  wide?: boolean;
}) {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(openDestinationModal(country.slug))}
      aria-label={`Open the ${country.name} guide`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#1558b0]/14 bg-white text-left shadow-card transition-colors duration-200 hover:border-[#0066cc]/45"
    >
      <div
        data-photo
        className={`relative w-full overflow-hidden ${
          wide ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={country.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061329]/85 via-[#061329]/10 to-transparent"
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
          <FlagSprite flagIndex={country.flagIndex} size="md" />
          <span className="font-display text-[18px] font-bold leading-tight text-white">
            {country.name}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-[14px] font-semibold leading-snug text-[#091c3a]">
          {country.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#e3edf8] pt-3 text-[13px] text-[#52647a]">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 shrink-0 text-[#0066cc]" />
            <span className="truncate tabular-nums">
              {mainAirport(country.airportCode)}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-[#0066cc]" />
        </div>
      </div>
    </button>
  );
}

export default function DestinationGuidesSection() {
  return (
    <section
      id="guides"
      className="relative bg-[#f4f8fc] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Country guides"
          icon={Compass}
          title="Find your destination"
          subtitle="Open a country for photos and travel tips, then ask us for a fare."
        />

        {/* Group 1: South Asia (3) */}
        <div id="guides-asia" className="mt-14 scroll-mt-24">
          <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-4">
            <div className="flex items-center gap-2.5">
              <Globe2 className="h-5 w-5 text-[#0066cc]" />
              <h3 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#091c3a] sm:text-[28px] leading-tight">
                South Asia
              </h3>
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-[#0066cc]/30 to-transparent sm:block" />
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#0066cc]/12 px-3 py-1 text-xs font-bold text-[#0f3f8a]">
              {SOUTH_ASIA_COUNTRIES.length} countries
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 [&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1 [&>*:last-child:nth-child(odd)_[data-photo]]:aspect-[16/9] lg:[&>*:last-child:nth-child(odd)_[data-photo]]:aspect-[16/10]">
            {SOUTH_ASIA_COUNTRIES.map((country) => (
              <CountryGuideCard
                key={country.slug}
                country={country}
                wide
              />
            ))}
          </div>
        </div>

        {/* Group 2: Sub-Saharan Africa (16) */}
        <div id="guides-africa" className="mt-16 scroll-mt-24">
          <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-4">
            <div className="flex items-center gap-2.5">
              <Globe2 className="h-5 w-5 text-[#0066cc]" />
              <h3 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#091c3a] sm:text-[28px] leading-tight">
                Sub-Saharan Africa
              </h3>
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-[#0066cc]/30 to-transparent sm:block" />
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#0066cc]/12 px-3 py-1 text-xs font-bold text-[#0f3f8a]">
              {SUB_SAHARAN_COUNTRIES.length} countries
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {SUB_SAHARAN_COUNTRIES.map((country) => (
              <CountryGuideCard
                key={country.slug}
                country={country}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
