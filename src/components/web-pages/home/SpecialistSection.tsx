"use client";

import React from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { AGENCIES, ASSETS } from "@/Mockdata";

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
        {/* Left Purple Editorial Panel */}
        <div className="relative flex flex-col justify-center overflow-hidden px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <img
            src={ASSETS.waveSpecialist}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-screen"
          />

          <div className="relative z-10 mx-auto w-full max-w-[560px]">
            <div className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
              <span>Since 2012</span>
            </div>

            <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[48px]">
              Your air-ticketing specialist
            </h2>

            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-white/90">
              Welcome to Euro Bangla Travels. We help you reunite with your loved ones
              and return to your homeland in South Asia and Sub-Saharan Africa.
            </p>

            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-white/85">
              As air-ticketing specialists, we offer departures from Paris,
              Marseille, Toulouse, Nice and many other cities. Our advisors
              plan the trip with you, alone or in a group, for family or
              business.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-[#0f3f8a] transition-[filter] duration-200 hover:brightness-95"
              >
                <span>Get a flight quote</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Airliner Landing Photo + Glass Agency Card */}
        <div className="relative min-h-[460px] overflow-hidden lg:min-h-[640px]">
          <img
            src={ASSETS.specialistPhoto}
            alt="Airliner landing, gear down, above the runway"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(11,40,89,0.6) 0%, rgba(6,19,41,0.22) 45%, rgba(6,19,41,0.5) 100%)",
            }}
          />

          {/* Bottom-Left Frosted Glass Agency Overlay Card */}
          <div
            className="absolute bottom-6 left-6 right-6 max-w-[440px] rounded-3xl border border-white/25 bg-[#061329]/75 p-5 shadow-2xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:p-6"
          >
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
              <MapPin className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>Our agency</span>
            </div>

            <div className="mt-4 space-y-4">
              {AGENCIES.map((agency) => (
                <a
                  key={agency.id}
                  href="#agencies"
                  className="block rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25 hover:bg-white/10"
                >
                  <p className="font-display text-[16px] font-extrabold text-white">
                    {agency.cityTitle}
                  </p>
                  <p className="text-[12px] text-white/80">
                    {agency.street} · {agency.postalCity}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {agency.metroBadges.map((m) => (
                      <span
                        key={m.code}
                        style={{ backgroundColor: m.bg }}
                        className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[12px] font-extrabold ${
                          m.darkText ? "text-[#0a1a35]" : "text-white"
                        }`}
                      >
                        {m.code}
                      </span>
                    ))}
                    <span className="ml-1 text-[12px] font-semibold text-[#e0f2fe]">
                      {agency.accessLabel}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
