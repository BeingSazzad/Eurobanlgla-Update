"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import {
  CountryDestination,
  SOUTH_ASIA_COUNTRIES,
  SUB_SAHARAN_COUNTRIES,
} from "@/Mockdata";
import FlagSprite from "@/components/ui/FlagSprite";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAppDispatch } from "@/redux/hooks";
import { openDestinationModal } from "@/redux/slices/travelSlice";

function CountryGuideCard({
  country,
}: {
  country: CountryDestination;
}) {
  const dispatch = useAppDispatch();

  return (
    <div>
      <button
        type="button"
        onClick={() => dispatch(openDestinationModal(country.slug))}
        className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#1558b0]/14 bg-white text-left shadow-card transition-colors duration-200 hover:border-[#0066cc]/35"
      >
        {/* Country Photo */}
        <div className="relative h-[184px] w-full overflow-hidden">
          <img
            src={country.image}
            alt={country.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061329]/88 via-transparent to-black/15"
          />

          {/* Top-right diagonal arrow icon */}
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#0f3f8a] shadow-sm transition group-hover:bg-[#0f3f8a] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>

          {/* Flag + Name overlay */}
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-2.5">
            <FlagSprite flagIndex={country.flagIndex} size="md" />
            <span className="font-display text-[18px] font-bold leading-tight text-white">
              {country.name}
            </span>
          </div>
        </div>

        {/* Copy */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-[#0066cc]">
              {country.tagline}
            </p>
            <p className="mt-2 line-clamp-4 text-[14px] leading-[1.6] text-[#52647a]">
              {country.description}
            </p>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1558b0] transition group-hover:text-[#0066cc]">
            <span>See the guide in photos</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </div>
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
          eyebrow="Where to go?"
          title="Destination guides"
          subtitle="The must-sees of every country we serve. Click a country to open its guide in photos."
        />

        {/* Group 1: South Asia (3) */}
        <div id="guides-asia" className="mt-14 scroll-mt-24">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <Globe2 className="h-5 w-5 text-[#0066cc]" />
              <h3 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-[#091c3a] sm:text-[28px]">
                South Asia
              </h3>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-[#0066cc]/30 to-transparent" />
            <span className="rounded-full bg-[#0066cc]/12 px-3 py-1 text-xs font-extrabold text-[#0f3f8a]">
              3
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOUTH_ASIA_COUNTRIES.map((country) => (
              <CountryGuideCard
                key={country.slug}
                country={country}
              />
            ))}
          </div>
        </div>

        {/* Group 2: Sub-Saharan Africa (16) */}
        <div id="guides-africa" className="mt-16 scroll-mt-24">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <Globe2 className="h-5 w-5 text-[#0066cc]" />
              <h3 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-[#091c3a] sm:text-[28px]">
                Sub-Saharan Africa
              </h3>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-[#0066cc]/30 to-transparent" />
            <span className="rounded-full bg-[#0066cc]/12 px-3 py-1 text-xs font-extrabold text-[#0f3f8a]">
              16
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
