"use client";

import React from "react";
import { ChevronRight, Compass, Plane } from "lucide-react";
import { DESTINATIONS, type Destination } from "@/Mockdata";
import CountryFlag from "@/components/ui/CountryFlag";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAppDispatch } from "@/redux/hooks";
import { openDestinationModal } from "@/redux/slices/travelSlice";

/**
 * Compact, scannable guide card: photo, country, one line, where you land.
 * The long description lives in the guide modal (progressive disclosure),
 * and the whole card is the single click target.
 */
function CountryGuideCard({ country }: { country: Destination }) {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(openDestinationModal(country.slug))}
      aria-label={`Open the ${country.name} guide`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#1558b0]/14 bg-white text-left shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-[#0066cc]/45 hover:shadow-panel motion-safe:hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={country.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061329]/85 via-[#061329]/10 to-transparent"
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
          <CountryFlag flag={country.flag} size="md" />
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
              {country.airportCode}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-[#0066cc] transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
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
          subtitle="Flights, family visits and visa files for the countries we serve. Open one to see what we arrange."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {DESTINATIONS.map((country) => (
            <CountryGuideCard key={country.slug} country={country} />
          ))}
        </div>
      </div>
    </section>
  );
}
