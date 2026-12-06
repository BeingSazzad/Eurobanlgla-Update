"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { EXCLUSIVES } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ExclusivesSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  // 0 when the timeline top hits viewport centre, 1 when its bottom does.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    restDelta: 0.001,
  });

  // The marker rides a full-height rail, so y: 100% = rail height.
  const markerY = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="exclusives"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        backgroundImage: "linear-gradient(180deg, #f4f8fc 0%, #ebf2fa 100%)",
      }}
    >

      <div className="relative z-10 mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why us"
          title="Our Exclusives"
          subtitle="Discover the packages and exclusive perks offered by your air-ticketing expert."
        />

        {/* Scroll-linked Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-16">
          {/* Track & Progress Fill */}
          <div className="absolute bottom-4 left-5 top-4 w-[2px] rounded-full bg-[#0066cc]/15 lg:left-1/2 lg:-translate-x-1/2">
            <motion.div
              style={{ scaleY: progress, originY: 0 }}
              className="h-full w-full rounded-full bg-gradient-to-b from-[#0066cc] via-[#2584fa] to-[#3898ff]"
            />
          </div>

          {/* Travelling Plane Marker: rail matches the track, marker moves down it */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-5 top-4 z-20 w-0 lg:left-1/2"
          >
            <motion.div style={{ y: markerY }} className="h-full w-0">
              <div className="flex h-[40px] w-[40px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0066cc]/25 bg-white shadow-card">
                <img
                  src="/assets/figma/b8968629-e26b-43dd-9c5f-c52535ef97d5.svg"
                  alt=""
                  className="h-[22px] w-[22px] rotate-[135deg]"
                />
              </div>
            </motion.div>
          </div>

          {/* 6 Alternating Timeline Cards */}
          <div className="space-y-8 lg:space-y-10">
            {EXCLUSIVES.map((item, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={item.number}
                  className="relative flex items-start pl-14 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-8 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-white ring-[3px] ring-[#0066cc] lg:left-1/2"
                  />

                  <div
                    className={`${
                      isLeft ? "lg:col-start-1 lg:text-right" : "lg:col-start-2 lg:text-left"
                    } w-full`}
                  >
                    <div
                      className={`rounded-3xl border border-[#1558b0]/14 bg-white p-6 shadow-panel sm:p-7 ${
                        isLeft ? "lg:ml-auto lg:max-w-[440px]" : "lg:mr-auto lg:max-w-[440px]"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? "lg:flex-row-reverse" : ""
                        }`}
                      >
                        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b2859] to-[#1558b0] shadow-md">
                          <img src={item.icon} alt="" className="h-[22px] w-[22px]" />
                        </div>
                        <div>
                          <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0066cc]">
                            {item.number}
                          </span>
                          <h3 className="font-display text-[20px] font-extrabold leading-tight text-[#091c3a]">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-[15px] font-semibold leading-snug text-[#334155]">
                        {item.subtitle}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#52647a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
