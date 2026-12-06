"use client";

import React from "react";
import { AIRLINES_ROW_1, AIRLINES_ROW_2 } from "@/Mockdata";

// Hover changes only the border colour (0.2s). No lift, no scale, no shadow growth.
const LOGO_PILL =
  "mr-4 flex h-[74px] min-w-[154px] shrink-0 items-center justify-center rounded-2xl border border-[#1558b0]/10 bg-white px-5 shadow-card transition-[border-color] duration-200 ease-out hover:border-brand-rose";

export default function AirlinesMarqueeSection() {
  const row1Loop = [...AIRLINES_ROW_1, ...AIRLINES_ROW_1];
  const row2Loop = [...AIRLINES_ROW_2, ...AIRLINES_ROW_2];

  return (
    <section
      id="airlines"
      aria-label="Our major partner airlines"
      className="relative overflow-hidden bg-[#f4f8fc]"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left Fixed Brand Panel */}
        <div
          className="relative z-10 flex shrink-0 flex-col justify-center px-7 py-12 text-white lg:w-[340px] lg:px-10 lg:py-16"
          style={{
            backgroundImage:
              "linear-gradient(155deg, #091c3a 0%, #0f3f8a 68%, #1558b0 100%)",
          }}
        >
          <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
            <img
              src="/assets/figma/d1a20442-797f-48a7-8cf0-a1094fc5330a.svg"
              alt=""
              className="h-4 w-4"
            />
            <span>Airlines</span>
          </div>
          <h2 className="mt-3 font-display text-[32px] font-extrabold leading-tight">
            Our airline partners
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/80">
            Negotiated fares and better baggage allowances with each of them.
          </p>
        </div>

        {/* Right Dual-Row Infinite Marquee: hovering anywhere here pauses both rows */}
        <div className="marquee relative flex-1 overflow-hidden py-8 lg:py-10">
          {/* Edge fade gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f4f8fc] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f4f8fc] to-transparent"
          />

          {/* Row 1 -> Scrolls Left. mr-4 (not gap) keeps both halves equal, so -50% loops without a jump. */}
          <div className="marquee-track flex w-max">
            {row1Loop.map((airline, idx) => (
              <div
                key={`r1-${airline.name}-${idx}`}
                aria-hidden={idx >= AIRLINES_ROW_1.length || undefined}
                className={LOGO_PILL}
                title={airline.name}
              >
                <img
                  src={airline.logo}
                  alt={airline.name}
                  loading="lazy"
                  className="max-h-[42px] w-auto object-contain"
                />
              </div>
            ))}
          </div>

          {/* Row 2 -> Also scrolls Left */}
          <div className="marquee-track mt-4 flex w-max">
            {row2Loop.map((airline, idx) => (
              <div
                key={`r2-${airline.name}-${idx}`}
                aria-hidden={idx >= AIRLINES_ROW_2.length || undefined}
                className={LOGO_PILL}
                title={airline.name}
              >
                <img
                  src={airline.logo}
                  alt={airline.name}
                  loading="lazy"
                  className="max-h-[42px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
