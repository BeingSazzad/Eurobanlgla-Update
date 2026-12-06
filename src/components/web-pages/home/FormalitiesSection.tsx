"use client";

import React from "react";
import {
  ArrowUpRight,
  FileCheck,
  ShieldCheck,
} from "lucide-react";
import { ASSETS, FORMALITY_STEPS } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FormalitiesSection() {
  return (
    <section
      id="formalities"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
          {/* Left Interactive Formalities Card Column */}
          <div className="min-w-0">
            <div>
              <SectionHeader
                eyebrow="Formalities"
                icon={FileCheck}
                title="Travel documents"
                subtitle="We check your passport, visa and residence papers before we book."
                align="left"
              />
            </div>

            {/* All three checks visible at once: nothing hidden behind tabs */}
            <div className="mt-8 rounded-3xl border border-[#1558b0]/14 bg-white p-6 shadow-card sm:p-8">
              <ol className="space-y-6">
                {FORMALITY_STEPS.map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef5fc] text-[15px] font-bold text-[#0066cc] ring-1 ring-[#0066cc]/10">
                      {item.step}
                    </span>
                    <div className="min-w-0 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-[18px] font-bold leading-tight text-[#091c3a]">
                          {item.title}
                        </h3>
                        <span className="rounded-md bg-[#eef5fc] px-2 py-0.5 text-[12px] font-semibold text-[#0f3f8a]">
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#52647a]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 border-t border-[#1558b0]/10 pt-6">
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0066cc] px-6 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
                >
                  <span>Ask an advisor</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-w-0 min-h-[420px] overflow-hidden rounded-3xl shadow-panel lg:min-h-[620px]">
            <img
              src={ASSETS.formalitiesPhoto}
              alt="Commercial airliner wing flying cleanly above bright blue clouds"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, transparent 45%, rgba(11, 40, 89, 0.6) 66%, rgba(15, 63, 138, 0.92) 86%, #0b2859 100%)",
              }}
            />

            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-7 pt-16 text-center text-white sm:px-8 sm:pb-8">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0f3f8a] text-white shadow-sm ring-1 ring-white/30">
                  <ShieldCheck className="h-4 w-4 text-[#7dd3fc]" />
                </span>
                <span className="font-display text-[17px] font-bold tracking-tight text-white drop-shadow-sm">
                  Travel with peace of mind
                </span>
              </div>
              <p className="mt-2 max-w-[360px] text-[15px] font-medium leading-snug text-white/95">
                Papers checked before your ticket is issued.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
