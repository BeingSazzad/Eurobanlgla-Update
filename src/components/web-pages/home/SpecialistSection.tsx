"use client";

import React from "react";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { ASSETS } from "@/Mockdata";

export default function SpecialistSection() {
  return (
    <section
      id="specialist"
      className="relative overflow-hidden text-white"
      style={{
        backgroundImage:
          "linear-gradient(115deg, #0b2859 0%, #0f3f8a 45%, #1558b0 100%)",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative flex flex-col justify-center overflow-hidden px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <img
            src={ASSETS.waveSpecialist}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(186, 230, 253, 0.32) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
              maskImage:
                "radial-gradient(ellipse 75% 85% at 85% 20%, rgba(0,0,0,0.65) 0%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 85% at 85% 20%, rgba(0,0,0,0.65) 0%, transparent 78%)",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[560px]">
            <Eyebrow label="Since 2012" icon={CalendarCheck} dark />

            <h2 className="mt-4 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
              Your air-ticketing specialist
            </h2>

            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-white/90">
              We get you home to your family in South Asia and Sub-Saharan
              Africa, at a fair price and with the right papers.
            </p>

            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-white/85">
              One advisor plans your trip with you, for one traveller or a
              whole group, for family or business.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-white px-6 text-[15px] font-semibold text-[#0f3f8a] transition-[filter] duration-200 hover:brightness-95"
              >
                <span>Get a flight quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: one photograph of home, nothing laid over it */}
        <div className="relative min-h-[420px] overflow-hidden lg:min-h-[640px]">
          <img
            src={ASSETS.specialistPhoto}
            alt="Euro Bangla Travels team of advisors inside the Paris agency"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
