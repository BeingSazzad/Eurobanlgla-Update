"use client";

import React from "react";
import { Heart, Languages, Users } from "lucide-react";
import { motion } from "motion/react";
import { AGENCY_LANGUAGES, ASSETS } from "@/Mockdata";
import {
  QUOTE_PLANE_ROTATE,
  QUOTE_PLANE_ROTATE_TIMES,
  QUOTE_PLANE_X,
  QUOTE_PLANE_XY_TIMES,
  QUOTE_PLANE_Y,
} from "./dividerMotionData";
import FlagSprite from "@/components/ui/FlagSprite";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ValuesSection() {
  return (
    <section
      id="values"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        backgroundImage: "linear-gradient(180deg, #f4f8fc 0%, #ebf2fa 100%)",
      }}
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)]">
          {/* Left Editorial + Team + Quote Column */}
          <div className="min-w-0 flex flex-col justify-between gap-6">
            <SectionHeader
              eyebrow="Our commitment"
              title="Our Values"
              subtitle="We plan each trip with you, check every visa rule and stay reachable until you are home."
              watermark="Values"
              align="left"
            />

            {/* White Team & Languages Card */}
            <div className="rounded-3xl border border-[#1558b0]/14 bg-white p-6 shadow-panel sm:p-8">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0066cc]">
                <Heart className="h-4 w-4" />
                <span>Our team</span>
              </div>

              <h3 className="mt-2 font-display text-[24px] font-extrabold leading-tight text-[#091c3a] sm:text-[28px]">
                A team of experts by your side
              </h3>

              <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155]">
                <strong className="font-bold text-[#1558b0]">
                  12 advisors
                </strong>{" "}
                at your service who speak your language (French, Bengali,
                English, Hindi, Tamil, Urdu), each one a specialist in their
                own destinations.
              </p>

              {/* Two inner sand cards */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f4f8fc] p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-5 w-5 text-[#0066cc]" />
                    <h4 className="font-display text-[17px] font-extrabold text-[#091c3a]">
                      Experienced agents
                    </h4>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#52647a]">
                    Specialist advisors in ethnic travel since 2012, who know
                    your destinations, airlines and constraints.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f4f8fc] p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <Languages className="h-5 w-5 text-[#0066cc]" />
                    <h4 className="font-display text-[17px] font-extrabold text-[#091c3a]">
                      Multilingual team
                    </h4>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#52647a]">
                    We welcome and advise you in your language.
                  </p>
                </div>
              </div>

              {/* 6 Language Pills matching Figma */}
              <div className="mt-5 flex flex-wrap gap-2">
                {AGENCY_LANGUAGES.map((lang) => (
                  <span
                    key={lang.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1558b0]/14 bg-[#f0f7ff] px-3.5 py-1.5 text-[13px] font-semibold text-[#0a1a35]"
                  >
                    {lang.flagIndex !== null && (
                      <FlagSprite flagIndex={lang.flagIndex} size="sm" />
                    )}
                    <span>{lang.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Dark Purple Quote Card with Verbatim Figma Orbiting Plane (22184:3677) */}
            <div>
              <div
                className="relative overflow-hidden rounded-3xl p-6 text-white shadow-panel sm:p-8"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #0b2859 0%, #0f3f8a 65%, #1558b0 100%)",
                }}
              >
                <div className="relative z-10 max-w-[600px]">
                  <img
                    src="/assets/figma/ac51449d-5044-48b6-a1b7-38a824d22411.svg"
                    alt=""
                    className="mb-3 h-10 w-10 opacity-85"
                  />
                  <blockquote className="font-display text-[22px] font-bold leading-snug text-white sm:text-[28px]">
                    “Euro Bangla Travels, the specialist in ethnic travel to South Asia
                    and Sub-Saharan Africa.”
                  </blockquote>
                  <p className="mt-4 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                    Euro Bangla Travels — Paris
                  </p>
                </div>

                {/* Animated Orbiting Quote-Loop Graphic (node 22184:3677) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative ml-auto mt-2 hidden h-[72px] w-[200px] sm:block lg:-mt-10"
                >
                  <img
                    src={ASSETS.quoteLoopBg}
                    alt=""
                    className="absolute bottom-1 right-2 h-[46px] w-[185px] opacity-85"
                  />
                  <motion.div
                    style={{ transformOrigin: "50% 50%", left: 0, top: 0 }}
                    transformTemplate={(_, generated) =>
                      `var(--motion-layout-transform, translate(0px)) ${
                        generated === "none" ? "" : generated
                      }`
                    }
                    initial={{ rotate: 0, x: 9, y: 54 }}
                    animate={{
                      rotate: QUOTE_PLANE_ROTATE,
                      x: QUOTE_PLANE_X,
                      y: QUOTE_PLANE_Y,
                    }}
                    transition={{
                      rotate: {
                        duration: 7,
                        times: QUOTE_PLANE_ROTATE_TIMES,
                        ease: "linear",
                        repeat: Infinity,
                      },
                      x: {
                        duration: 7,
                        times: QUOTE_PLANE_XY_TIMES,
                        ease: "linear",
                        repeat: Infinity,
                      },
                      y: {
                        duration: 7,
                        times: QUOTE_PLANE_XY_TIMES,
                        ease: "linear",
                        repeat: Infinity,
                      },
                    }}
                    className="absolute -ml-[8px] -mt-[7px] h-[14.4px] w-[16.74px]"
                  >
                    <img
                      src={ASSETS.quoteLoopPlane}
                      alt=""
                      className="h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Eiffel Tower Dusk Photo Card */}
          <div
            className="relative min-h-[440px] overflow-hidden rounded-3xl shadow-panel lg:min-h-[635px]"
          >
            <img
              src={ASSETS.eiffelPhoto}
              alt="The Eiffel Tower at dusk by the Seine"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061329]/92 via-transparent to-black/20"
            />

            <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/22 bg-[#061329]/70 p-5 text-white backdrop-blur-xl sm:p-6">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#e0f2fe]">
                <img
                  src="/assets/figma/0bdc3919-1ed6-4558-a130-6ed0c4cf8d34.svg"
                  alt=""
                  className="h-3.5 w-3.5"
                />
                <span>Bon voyage</span>
              </div>
              <p className="mt-1.5 font-display text-[18px] font-bold leading-snug text-white">
                Above Paris, we already dream of the journey home.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
