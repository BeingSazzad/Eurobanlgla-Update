"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Plane } from "lucide-react";
import { motion } from "motion/react";
import {
  ASSETS,
  SOUTH_ASIA_COUNTRIES,
  SUB_SAHARAN_COUNTRIES,
} from "@/Mockdata";
import { MAP_ORIGIN, MAP_ROUTES } from "./mapMotionData";
import FlagSprite from "@/components/ui/FlagSprite";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAppDispatch } from "@/redux/hooks";
import { openDestinationModal } from "@/redux/slices/travelSlice";

const LOGICAL_W = 741.344;
const LOGICAL_H = 458.922;

export default function DestinationsMapSection() {
  const dispatch = useAppDispatch();
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = mapWrapRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(Math.min(1, w / LOGICAL_W));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="destinations" className="relative bg-white pb-20 pt-10 sm:pb-24">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        {/* Top Floating Book CTA Pill matching Figma */}
        <div className="-mt-16 mb-8 flex justify-center relative z-20">
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#1558b0]/20 bg-white px-7 py-3 text-[15px] font-bold text-[#0f3f8a] shadow-card transition-[filter] duration-200 hover:brightness-95"
          >
            <Plane className="h-4 w-4 text-[#0066cc]" />
            <span>Book</span>
          </a>
        </div>

        <SectionHeader
          eyebrow="Explore"
          title="Our Destinations"
          subtitle="Come and meet us in our air-ticketing agency, Monday to Saturday from 8am to 5pm, to plan your trip."
          watermark="Destinations"
        />

        {/* Dark Purple Dotted World Map Card */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-[#091c3a] text-white shadow-panel">
          <div className="relative grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-[370px_1fr] lg:gap-4 lg:p-11">
            {/* Ambient Wave Texture */}
            <img
              src={ASSETS.waveStats}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-10 mix-blend-screen"
            />

            {/* Left Stats Column */}
            <div className="relative z-10 space-y-5">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                <Plane className="h-3.5 w-3.5 text-[#38bdf8]" />
                <span>Departing from Paris</span>
              </div>

              <h3 className="font-display text-[26px] font-extrabold leading-snug text-white">
                Our main routes to South Asia and Sub-Saharan Africa.
              </h3>

              <div className="space-y-3 pt-1">
                <a
                  href="#guides-asia"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/8 px-4 py-3.5 transition hover:bg-white/14"
                >
                  <span className="font-display text-2xl font-extrabold text-[#38bdf8]">
                    3
                  </span>
                  <span className="text-[15px] font-semibold text-white">
                    countries in South Asia
                  </span>
                </a>
                <a
                  href="#guides-africa"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/8 px-4 py-3.5 transition hover:bg-white/14"
                >
                  <span className="font-display text-2xl font-extrabold text-[#38bdf8]">
                    16
                  </span>
                  <span className="text-[15px] font-semibold text-white">
                    countries in Sub-Saharan Africa
                  </span>
                </a>
              </div>

              <div className="pt-2">
                <a
                  href="#guides"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#0f3f8a] shadow-md transition-[filter] duration-200 hover:brightness-95"
                >
                  <span>See the destination guides</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Dashed Legend */}
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-white/80">
                <span className="inline-flex items-center gap-2">
                  <span className="h-0.5 w-5 border-t-2 border-dashed border-[#7dd3fc]" />
                  South Asia
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-0.5 w-5 border-t-2 border-dashed border-[#38bdf8]" />
                  Sub-Saharan Africa
                </span>
              </div>
            </div>

            {/* Right Animated Dotted World Map Stage (Preserves 100% Exact Figma Coordinates) */}
            <div ref={mapWrapRef} className="relative w-full overflow-hidden">
              <div
                style={{ height: Math.round(LOGICAL_H * scale) }}
                className="relative w-full"
              >
                <div
                  style={{
                    width: LOGICAL_W,
                    height: LOGICAL_H,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                  }}
                  className="relative"
                >
                  {/* Dotted continents SVG background */}
                  <img
                    src="/assets/figma/fa41dd86-d525-47e4-99d5-8bc7bf1396e8.svg"
                    alt="Flight route network from Paris"
                    className="pointer-events-none absolute -top-4 left-[6.75%] h-[534px] w-[691px] opacity-40"
                  />

                  {/* Curved dashed SVG trajectory lines */}
                  <svg
                    viewBox={`0 0 ${LOGICAL_W} ${LOGICAL_H}`}
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    {MAP_ROUTES.map((r) => {
                      const endX = r.x[r.x.length - 1];
                      const endY = r.y[r.y.length - 1];
                      return (
                        <path
                          key={`arc-${r.id}`}
                          d={`M ${MAP_ORIGIN.x} ${MAP_ORIGIN.y} Q ${r.curveCtrl.cx} ${r.curveCtrl.cy} ${endX} ${endY}`}
                          fill="none"
                          stroke={
                            r.region === "south-asia"
                              ? "rgba(125, 211, 252, 0.45)"
                              : "rgba(56, 189, 248, 0.36)"
                          }
                          strokeWidth="1.6"
                          strokeDasharray="4 5"
                        />
                      );
                    })}
                  </svg>

                  {/* Origin marker: Paris */}
                  <div
                    style={{ left: MAP_ORIGIN.x, top: MAP_ORIGIN.y }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    
                    <span className="relative block h-3 w-3 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
                    <span className="ml-2 whitespace-nowrap rounded-full bg-[#0b2859]/90 px-2 py-0.5 text-[10.5px] font-bold text-white shadow">
                      {MAP_ORIGIN.label}
                    </span>
                  </div>

                  {/* Destination City Pins */}
                  {MAP_ROUTES.map((route) => {
                    const endX = route.x[route.x.length - 1];
                    const endY = route.y[route.y.length - 1];
                    return (
                      <button
                        key={`pin-${route.id}`}
                        type="button"
                        onClick={() =>
                          dispatch(openDestinationModal(route.countrySlug))
                        }
                        style={{ left: endX, top: endY }}
                        className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8] ring-4 ring-[#38bdf8]/25" />
                        <span className="whitespace-nowrap rounded-full bg-[#061329]/85 px-2 py-0.5 text-[10.5px] font-bold text-[#e0f2fe] shadow transition group-hover:bg-white group-hover:text-[#0f3f8a]">
                          {route.city}
                        </span>
                      </button>
                    );
                  })}

                  {/* Verbatim Figma MotionContext 8 Moving Planes */}
                  {MAP_ROUTES.map((route) => (
                    <motion.div
                      key={route.id}
                      style={{
                        transformOrigin: "50% 50%",
                        left: 0,
                        top: 0,
                      }}
                      transformTemplate={(_, generated) =>
                        `var(--motion-layout-transform, translate(0px)) ${
                          generated === "none" ? "" : generated
                        }`
                      }
                      initial={{
                        opacity: 0,
                        rotate: route.initialRotate,
                        x: route.x[0],
                        y: route.y[0],
                      }}
                      animate={{
                        opacity: route.opacity,
                        rotate: route.rotate,
                        x: route.x,
                        y: route.y,
                      }}
                      transition={{
                        opacity: {
                          duration: 7,
                          times: route.opacityTimes,
                          ease: "linear",
                          repeat: Infinity,
                        },
                        rotate: {
                          duration: 7,
                          times: route.keyframeTimes,
                          ease: "linear",
                          repeat: Infinity,
                        },
                        x: {
                          duration: 7,
                          times: route.keyframeTimes,
                          ease: "linear",
                          repeat: Infinity,
                        },
                        y: {
                          duration: 7,
                          times: route.keyframeTimes,
                          ease: "linear",
                          repeat: Infinity,
                        },
                      }}
                      className="pointer-events-none absolute z-30 -ml-[7px] -mt-[7px] h-[14.12px] w-[14.12px]"
                    >
                      <img
                        src={ASSETS.mapDotPlane}
                        alt=""
                        className="h-full w-full drop-shadow-[0_0_6px_rgba(255,255,255,0.85)]"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Regional Feature Cards (01 South Asia & 02 Sub-Saharan Africa) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 01: South Asia */}
          <div>
            <div className="group relative flex h-full min-h-[520px] flex-col justify-between overflow-hidden rounded-3xl p-7 text-white shadow-panel sm:p-9">
              <img
                src="/assets/figma/ee64a616-8e95-40cf-b6a1-2dc9026791af.png"
                alt="South Asia — The Taj Mahal"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061329]/95 via-[#091c3a]/70 to-[#091c3a]/30"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-4xl font-extrabold text-white/30">
                  01
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#e0f2fe] backdrop-blur-sm">
                  3 destinations
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-24">
                <h3 className="font-display text-3xl font-extrabold sm:text-4xl">
                  South Asia
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/88">
                  With Euro Bangla Travels, create your dream tailor-made trip across
                  South Asia, with 24/7 assistance. Travel with peace of mind —
                  family, couple or friends.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {SOUTH_ASIA_COUNTRIES.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => dispatch(openDestinationModal(c.slug))}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#0f3f8a]"
                    >
                      <FlagSprite flagIndex={c.flagIndex} size="sm" />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href="#guides-asia"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#93c5fd] transition hover:text-white"
                  >
                    <span>Discover South Asia</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Card 02: Sub-Saharan Africa */}
          <div>
            <div className="group relative flex h-full min-h-[520px] flex-col justify-between overflow-hidden rounded-3xl p-7 text-white shadow-panel sm:p-9">
              <img
                src="/assets/figma/c999b656-caee-49c2-8f3e-1e00243747f9.png"
                alt="Sub-Saharan Africa — Savannah Sunset"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061329]/95 via-[#091c3a]/72 to-[#091c3a]/30"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-4xl font-extrabold text-white/30">
                  02
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#e0f2fe] backdrop-blur-sm">
                  16 destinations
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-12">
                <h3 className="font-display text-3xl font-extrabold sm:text-4xl">
                  Sub-Saharan Africa
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/88">
                  Travel to Sub-Saharan Africa, cradle of humanity. An ideal
                  destination for the richness of its culture and landscapes.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {SUB_SAHARAN_COUNTRIES.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => dispatch(openDestinationModal(c.slug))}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/22 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#0f3f8a]"
                    >
                      <FlagSprite flagIndex={c.flagIndex} size="sm" />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href="#guides-africa"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#93c5fd] transition hover:text-white"
                  >
                    <span>Discover Africa</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
