"use client";

import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  FileCheck,
  IdCard,
  Landmark,
  ShieldCheck,
  Stamp,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ASSETS, FORMALITY_STEPS } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setFormalitiesStep } from "@/redux/slices/travelSlice";

/** One icon per check, in FORMALITY_STEPS order: passport, visa, embassy. */
const TAB_ICONS: LucideIcon[] = [IdCard, Stamp, Landmark];

export default function FormalitiesSection() {
  const dispatch = useAppDispatch();
  const activeStep = useAppSelector((s) => s.travel.formalitiesStep);
  const current =
    FORMALITY_STEPS.find((f) => f.step === activeStep) ?? FORMALITY_STEPS[0];
  const index = FORMALITY_STEPS.indexOf(current);
  const prev = FORMALITY_STEPS[index - 1];
  const next = FORMALITY_STEPS[index + 1];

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
                eyebrow="Formalities"
                icon={FileCheck}
                title="Travel documents"
                subtitle="We check your passport, visa and residence papers before we book."
                align="left"
              />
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
              {/* Step tabs: icon, label, sliding underline on the active one */}
              <div
                role="tablist"
                aria-label="Travel document checks"
                className="relative z-10 grid grid-cols-3 border-b border-white/15"
              >
                {FORMALITY_STEPS.map((item, i) => {
                  const isActive = item.step === activeStep;
                  const Icon = TAB_ICONS[i] ?? FileCheck;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => dispatch(setFormalitiesStep(item.step))}
                      className={`group relative flex min-h-[52px] min-w-0 items-center justify-center gap-2.5 px-2 pb-3 text-[15px] font-semibold transition-colors duration-200 sm:justify-start ${
                        isActive ? "text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      <span
                        className={`hidden h-8 w-8 shrink-0 sm:flex items-center justify-center rounded-md border transition-colors duration-200 ${
                          isActive
                            ? "border-[#7dd3fc]/50 bg-[#7dd3fc]/15 text-[#7dd3fc]"
                            : "border-white/15 bg-white/[0.06] text-white/60 group-hover:text-white"
                        }`}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="truncate">
                        {item.tabLabel}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="formalities-tab-line"
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#7dd3fc]"
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      )}
                    </button>
                  );
                })}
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
                    <h3 className="font-display text-[28px] font-bold leading-tight text-white">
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
                    <span className="absolute bottom-2.5 left-3 right-3 truncate text-center text-[12px] font-semibold uppercase tracking-[0.1em] text-white">
                      {current.tag}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Call to action, then previous / next step */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6">
                  <a
                    href="#contact"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-white px-6 text-[15px] font-semibold text-[#0f3f8a] transition-[filter] duration-200 hover:brightness-95"
                  >
                    <span>Ask an advisor</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={prev ? `Previous: ${prev.tabLabel}` : "Previous step"}
                      disabled={!prev}
                      onClick={() => prev && dispatch(setFormalitiesStep(prev.step))}
                      className="flex h-12 w-12 items-center justify-center rounded-md border border-white/25 text-white transition-colors duration-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label={next ? `Next: ${next.tabLabel}` : "Next step"}
                      disabled={!next}
                      onClick={() => next && dispatch(setFormalitiesStep(next.step))}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/25 px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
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
