"use client";

import React from "react";
import { ASSETS, COMMUNITY_PERKS } from "@/Mockdata";
import { Users } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CommunitySection() {
  return (
    <section
      id="community"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28 text-white"
      style={{
        backgroundImage:
          "linear-gradient(145deg, #0b2859 0%, #0f3f8a 45%, #1558b0 78%, #0066cc 100%)",
      }}
    >
      {/* Tiled wave pattern overlay */}
      <img
        src={ASSETS.waveCommunity}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-screen"
      />

      <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our community"
          icon={Users}
          title="Trusted by families in Paris since 2012"
          subtitle="Bengali, Indian, Sri Lankan and African families book their trips home with us."
          dark
        />

        {/* Perks as a plain list: icon, title, one line */}
        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
          {COMMUNITY_PERKS.map((perk) => (
            <li key={perk.title} className="group border-t border-white/20 pt-6 transition-colors duration-300 hover:border-[#7dd3fc]">
              <img src={perk.icon} alt="" className="h-6 w-6 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5" />
              <h3 className="mt-4 font-display text-[18px] font-bold leading-tight text-white">
                {perk.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                {perk.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
