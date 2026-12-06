"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { ASSETS, PACKAGES } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PackagesSection() {
  return (
    <section
      id="packages"
      className="relative overflow-hidden pb-24 pt-20 text-white sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28"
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

        {/* 3-Card Row with 3D Perspective */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3 [perspective:1400px]">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-3xl border ${
                  pkg.featured
                    ? "border-[#38bdf8]/45 bg-gradient-to-b from-[#0f3f8a]/95 to-[#091c3a]/95 shadow-panel md:-translate-y-2"
                    : "border-white/18 bg-[#0b2859]/85 shadow-panel hover:border-white/35"
                }`}
              >
                {/* Top Photo with Badge */}
                <div className="relative h-[230px] w-full overflow-hidden sm:h-[254px]">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#091c3a] via-transparent to-black/20"
                  />
                  <span className="absolute left-5 top-5 inline-flex rounded-full bg-[#061329]/70 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd] backdrop-blur-md">
                    {pkg.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-[24px] font-extrabold leading-tight text-white">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-white/82">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/12 pt-5">
                    <a
                      href={pkg.href}
                      className="inline-flex items-center gap-2 rounded-full bg-white/14 px-5 py-2.5 text-[13px] font-bold text-white transition hover:bg-white hover:text-[#0f3f8a]"
                    >
                      <span>{pkg.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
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
