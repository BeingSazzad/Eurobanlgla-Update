"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ASSETS } from "@/Mockdata";

const WORKING_PILLARS = [
  {
    index: "01",
    title: "Negotiated fares",
    detail:
      "Partner rates to Dhaka, Sylhet, Delhi, Colombo, and 16 African hubs with clear checked-baggage rules.",
  },
  {
    index: "02",
    title: "Document checks",
    detail:
      "Passport validity, e-Visa or ETA files, and prefecture return permits verified before ticketing.",
  },
  {
    index: "03",
    title: "Six spoken languages",
    detail:
      "Speak directly with our advisors in French, Bengali (বাংলা), English, Hindi, Tamil, or Urdu.",
  },
];

export default function ValuesSection() {
  return (
    <section
      id="values"
      className="relative border-t border-[#e2ecf8] bg-[#f8fbff] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-14">
          <div className="flex min-w-0 flex-col justify-center gap-7">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0066cc]">
                Paris Agency · Since 2012
              </p>
              <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#091c3a] sm:text-[36px] lg:text-[40px]">
                How we work with you
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.65] text-[#475569]">
                Twelve advisors at 65 Rue Louis Blanc plan each itinerary
                personally, verify documents before issue, and stay reachable
                until you fly home.
              </p>
            </div>

            <div className="divide-y divide-[#dbe7f5] border-y border-[#dbe7f5]">
              {WORKING_PILLARS.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-6"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[12px] font-bold tabular-nums text-[#0066cc]">
                      {item.index}
                    </span>
                    <h3 className="text-[15px] font-bold text-[#091c3a]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#475569]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0066cc] px-5 text-[14.5px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
              >
                <span>Plan your trip with us</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+33960419487"
                className="text-[14.5px] font-semibold text-[#091c3a] tabular-nums transition-colors duration-200 hover:text-[#0066cc]"
              >
                Or call +33 9 60 41 94 87
              </a>
            </div>
          </div>

          <div className="relative h-[340px] overflow-hidden rounded-2xl shadow-[0_18px_42px_-16px_rgba(9,28,58,0.28)] sm:h-[380px] lg:h-auto lg:min-h-[380px]">
            <img
              src={ASSETS.eiffelPhoto}
              alt="The Eiffel Tower and Trocadéro fountains under a clear blue Paris sky"
              className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, transparent 48%, rgba(9, 28, 58, 0.7) 75%, rgba(15, 63, 138, 0.96) 92%, #0066cc 100%)",
              }}
            />

            <div className="absolute inset-x-0 bottom-0 z-10 px-7 pb-7 pt-16 text-white sm:px-8 sm:pb-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7dd3fc]">
                65 Rue Louis Blanc · 75010 Paris
              </p>
              <p className="mt-1.5 max-w-[340px] font-display text-[19px] font-bold leading-snug text-white sm:text-[21px]">
                Above Paris, we already dream of the journey home.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
