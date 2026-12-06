"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Plane } from "lucide-react";
import { motion } from "motion/react";
import { ASSETS } from "@/Mockdata";
import { MAP_ORIGIN, MAP_ROUTES } from "./mapMotionData";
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
    <section id="destinations" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Destinations"
          title="Where we fly from Paris"
          subtitle="Our main routes to 3 countries in South Asia and 16 in Sub-Saharan Africa."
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
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
                <Plane className="h-3.5 w-3.5 text-[#38bdf8]" />
                <span>Departing from Paris</span>
              </div>

              <h3 className="font-display text-[28px] font-bold leading-tight text-white">
                One agency, 19 countries
              </h3>

              <div className="space-y-3 pt-1">
                <a
                  href="#guides-asia"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/8 px-4 py-3.5 transition-colors duration-200 hover:bg-white/14"
                >
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#38bdf8]">
                    3
                  </span>
                  <span className="text-[15px] font-semibold text-white">
                    countries in South Asia
                  </span>
                </a>
                <a
                  href="#guides-africa"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/8 px-4 py-3.5 transition-colors duration-200 hover:bg-white/14"
                >
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#38bdf8]">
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
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-[#0f3f8a] transition-[filter] duration-200 hover:brightness-95"
                >
                  <span>See the destination guides</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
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
                    <span className="ml-2 whitespace-nowrap rounded-full bg-[#0b2859]/90 px-2 py-0.5 text-[12px] font-bold text-white shadow">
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
                        <span className="whitespace-nowrap rounded-full bg-[#061329]/85 px-2 py-0.5 text-[12px] font-bold text-[#e0f2fe] shadow transition group-hover:bg-white group-hover:text-[#0f3f8a]">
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
      </div>
    </section>
  );
}
