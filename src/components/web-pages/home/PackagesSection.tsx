"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { ASSETS, PACKAGES } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PackagesSection() {
  return (
    <section
      id="packages"
      className="relative overflow-hidden py-20 text-white sm:py-24 lg:py-28"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 70% at 50% 25%, #1558b0 0%, #0b2859 58%, #091c3a 100%)",
      }}
    >
      {/* Wave Pattern */}
      <img
        src={ASSETS.wavePackages}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-screen"
      />

      <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our packages"
          title="Flights, roots trips and tours"
          subtitle="Book a ticket from any French airport, plan a family trip home, or travel further with a tailor-made tour."
          dark
        />

        {/* Three equal cards: same frame, CTA pinned to the bottom, whole card is the target */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/18 bg-[#0b2859]/85 shadow-panel transition-colors duration-200 hover:border-white/40"
            >
              <div className="relative h-[220px] w-full overflow-hidden">
                <img
                  src={pkg.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0b2859] via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-[24px] font-bold leading-tight text-white">
                  {pkg.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                  {pkg.description}
                </p>

                <a
                  href={pkg.href}
                  className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-[15px] font-semibold text-white after:absolute after:inset-0 after:content-['']"
                >
                  <span className="underline decoration-white/30 underline-offset-4 transition-colors duration-200 group-hover:decoration-white">
                    {pkg.cta}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Seamless Curve Transition matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent"
      />
    </section>
  );
}
