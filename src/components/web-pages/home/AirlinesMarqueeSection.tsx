"use client";

import React from "react";
import { Plane } from "lucide-react";
import { AIRLINES_ROW_1, AIRLINES_ROW_2 } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

type Airline = (typeof AIRLINES_ROW_1)[number];

/** One airline: white logo tile, name, IATA code. Hover lights the border only. */
function AirlineCard({ airline, hidden }: { airline: Airline; hidden: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="mr-4 flex h-[76px] w-[248px] shrink-0 items-center gap-4 rounded-xl border border-white/10 bg-white/[0.06] px-4 transition-colors duration-200 hover:border-[#7dd3fc]/50 hover:bg-white/[0.1]"
    >
      <span className="flex h-11 w-[72px] shrink-0 items-center justify-center rounded-lg bg-white px-2">
        <img
          src={airline.logo}
          alt={hidden ? "" : airline.name}
          loading="lazy"
          className="max-h-7 max-w-full object-contain"
        />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold text-white">
          {airline.name}
        </span>
        <span className="mt-0.5 block text-[13px] font-medium tracking-[0.08em] text-white/55">
          {airline.code}
        </span>
      </span>
    </div>
  );
}

/** A row holds its list twice so translateX(-50%) loops without a jump. */
function MarqueeRow({ list, reverse = false }: { list: Airline[]; reverse?: boolean }) {
  return (
    <div className={`marquee-track flex w-max ${reverse ? "marquee-track-reverse" : ""}`}>
      {[...list, ...list].map((airline, idx) => (
        <AirlineCard
          key={`${airline.code}-${idx}`}
          airline={airline}
          hidden={idx >= list.length}
        />
      ))}
    </div>
  );
}

export default function AirlinesMarqueeSection() {
  return (
    <section
      id="airlines"
      className="relative overflow-hidden py-20 text-white sm:py-24 lg:py-28"
      style={{
        backgroundImage:
          "radial-gradient(circle 420px at 85% 15%, rgba(56, 189, 248, 0.16), transparent 70%), linear-gradient(135deg, #0b2859 0%, #0f3f8a 65%, #1558b0 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse 70% 80% at 80% 40%, rgba(0,0,0,0.8) 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 80% at 80% 40%, rgba(0,0,0,0.8) 0%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Airlines"
          icon={Plane}
          title="Our airline partners"
          subtitle="We compare their fares on every quote we send."
          align="left"
          dark
        />
      </div>

      {/* Two rows in opposite directions; hovering either pauses both. Edges fade out. */}
      <div className="marquee relative mt-12 flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <MarqueeRow list={AIRLINES_ROW_1} />
        <MarqueeRow list={AIRLINES_ROW_2} reverse />
      </div>
    </section>
  );
}
