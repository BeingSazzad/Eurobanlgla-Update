"use client";

import { Plane } from "lucide-react";
import { AIRLINES_ROW_1, AIRLINES_ROW_2 } from "@/data/site";
import SectionHeader from "@/components/ui/SectionHeader";
import RoutePattern from "@/components/ui/RoutePattern";

type Airline = (typeof AIRLINES_ROW_1)[number];

/** One airline: white logo tile, name, IATA code. Not a link, so it does not react to hover. */
function AirlineCard({ airline, hidden }: { airline: Airline; hidden: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="group mr-3 flex h-[64px] w-auto shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3 transition-colors duration-200 hover:border-accent/50 hover:bg-white/[0.1] sm:mr-4 sm:h-[76px] sm:w-[248px] sm:gap-4 sm:px-4"
    >
      <span className="flex h-10 w-[58px] shrink-0 items-center justify-center rounded-lg bg-white px-1.5 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 sm:h-11 sm:w-[72px] sm:px-2">
        <img
          src={airline.logo}
          alt={hidden ? "" : airline.name}
          loading="lazy"
          className="max-h-6 max-w-full object-contain sm:max-h-7"
        />
      </span>
      <span className="min-w-0 pr-1 sm:pr-0">
        <span className="block whitespace-nowrap text-[14px] font-semibold text-white sm:truncate sm:text-[15px]">
          {airline.name}
        </span>
        <span className="mt-0.5 block text-[12px] font-medium tracking-[0.08em] text-white/80 sm:text-[13px]">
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
      className="relative overflow-hidden section-y-sm text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle 420px at 85% 15%, rgba(56, 189, 248, 0.16), transparent 70%), linear-gradient(135deg, #0b2859 0%, #0f3f8a 65%, #1558b0 100%)",
      }}
    >
      <RoutePattern />

      <div className="relative mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Airlines"
          icon={Plane}
          title="Our airline partners"
          subtitle="We compare their fares on every quote we send."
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
