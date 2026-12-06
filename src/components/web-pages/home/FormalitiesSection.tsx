"use client";

import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ASSETS, FORMALITY_STEPS } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setFormalitiesStep } from "@/redux/slices/travelSlice";

export default function FormalitiesSection() {
  const dispatch = useAppDispatch();
  const activeStep = useAppSelector((s) => s.travel.formalitiesStep);
  const current =
    FORMALITY_STEPS.find((f) => f.step === activeStep) ?? FORMALITY_STEPS[0];

  const handleStep = (delta: number) => {
    const next = ((activeStep - 1 + delta + 3) % 3) + 1;
    dispatch(setFormalitiesStep(next as 1 | 2 | 3));
  };

  return (
    <section
      id="formalities"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
          {/* Left Interactive Formalities Card Column */}
          <div className="min-w-0 flex flex-col justify-between">
            <div>
              <SectionHeader
                eyebrow="Preparation"
                title="Formalities"
                watermark="Formalities"
                align="left"
              />

              <p className="mt-2 font-display text-[20px] font-bold text-[#091c3a]">
                Formalities{" "}
                <span className="text-[#0066cc]">for foreign nationals</span>
              </p>

              <p className="mt-4 max-w-[590px] text-[16px] leading-[1.68] text-[#52647a]">
                To travel with peace of mind, it is essential to check the
                required travel documents: passport, visa and identity papers
                with the embassy and consulate in your country of origin and in
                France.
              </p>
            </div>

            <div
              className="relative mt-8 flex min-h-[410px] flex-col justify-between overflow-hidden rounded-3xl border border-white/15 p-6 text-white shadow-panel sm:p-8"
              style={{
                backgroundImage:
                  "radial-gradient(circle 280px at 88% 24%, rgba(56, 189, 248, 0.2), transparent 72%), linear-gradient(140deg, #091c3a 0%, #0b2859 42%, #0f3f8a 82%, #0066cc 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255, 255, 255, 0.24) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                  maskImage:
                    "radial-gradient(ellipse 65% 85% at 88% 45%, rgba(0,0,0,0.85) 0%, transparent 78%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 65% 85% at 88% 45%, rgba(0,0,0,0.85) 0%, transparent 78%)",
                }}
              />
              {/* Top Stepper Pills + Prev/Next Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {FORMALITY_STEPS.map((item) => {
                    const isActive = item.step === activeStep;
                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => dispatch(setFormalitiesStep(item.step))}
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-bold transition ${
                          isActive
                            ? "bg-white text-[#0f3f8a] shadow-sm"
                            : "bg-white/12 text-white/85 hover:bg-white/22 hover:text-white"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-extrabold ${
                            isActive
                              ? "bg-[#0f3f8a] text-white"
                              : "bg-white/18 text-white"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span>{item.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous formality step"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white hover:text-[#0f3f8a]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next formality step"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white hover:text-[#0f3f8a]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Animated Step Body */}
              <div className="relative z-10 my-7 flex flex-col items-stretch justify-between gap-6 sm:flex-row sm:items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="max-w-[390px] flex-1"
                  >
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                      Step {current.step} / 3
                    </span>
                    <h3 className="mt-2 font-display text-[32px] font-extrabold leading-tight text-white">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.65] text-white/88">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`img-${current.step}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="relative h-[168px] w-full shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-[#091c3a] shadow-[0_18px_36px_-10px_rgba(2,10,28,0.65)] sm:h-[172px] sm:w-[154px]"
                  >
                    <img
                      src={current.icon}
                      alt={current.title}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        backgroundImage:
                          "linear-gradient(180deg, transparent 36%, rgba(9, 28, 58, 0.72) 72%, #0066cc 100%)",
                      }}
                    />
                    <span className="absolute bottom-2.5 left-3 right-3 truncate text-center text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-white">
                      {current.tag}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress Bar + Learn More CTA */}
              <div>
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/18">
                  <motion.div
                    animate={{ width: `${(activeStep / 3) * 100}%` }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#7dd3fc] to-[#38bdf8]"
                  />
                </div>

                <div className="mt-6">
                  <a
                    href="#contact"
                    className="ami-sheen inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[14px] font-bold text-[#0f3f8a] shadow-md transition-[filter] duration-200 hover:brightness-95"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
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
                  "linear-gradient(180deg, rgba(9, 28, 58, 0.05) 0%, transparent 42%, rgba(9, 28, 58, 0.58) 66%, rgba(15, 63, 138, 0.94) 86%, #0066cc 100%)",
              }}
            />

            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-7 pt-16 text-center text-white sm:px-8 sm:pb-8">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0f3f8a] text-white shadow-sm ring-1 ring-white/30">
                  <ShieldCheck className="h-4 w-4 text-[#7dd3fc]" />
                </span>
                <span className="font-display text-[17px] font-extrabold tracking-tight text-white drop-shadow-sm">
                  Travel with peace of mind
                </span>
              </div>
              <p className="mt-2 max-w-[360px] text-[14.5px] font-medium leading-snug text-white/95 sm:text-[15.5px]">
                We guide you through all the administrative steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
