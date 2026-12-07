"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Award,
  BadgeCheck,
  CreditCard,
  RefreshCw,
  ShieldCheck,
  Ticket,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { EXCLUSIVES } from "@/Mockdata";

// One line icon per benefit, keyed by its number in EXCLUSIVES.
const ICONS: Record<string, LucideIcon> = {
  "01": Award,
  "02": Ticket,
  "03": CreditCard,
  "04": RefreshCw,
  "05": ShieldCheck,
  "06": Wallet,
};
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

  // The plane glyph points north-east: 135deg faces down, -45deg faces up.
  // It turns to face the way the reader scrolls.
  const heading = useMotionValue(135);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y > lastY.current) heading.set(135);
    else if (y < lastY.current) heading.set(-45);
    lastY.current = y;
  });
  const planeRotate = useSpring(heading, { stiffness: 260, damping: 30 });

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
          eyebrow="Why book with us"
          icon={BadgeCheck}
          title="What you get with Euro Bangla"
          subtitle="Lower fares, tickets you can change and payment in instalments."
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
                <motion.img
                  src="/assets/figma/b8968629-e26b-43dd-9c5f-c52535ef97d5.svg"
                  alt=""
                  style={{ rotate: planeRotate }}
                  className="h-[22px] w-[22px]"
                />
              </div>
            </motion.div>
          </div>

          {/* 6 Alternating Timeline Cards */}
          <div className="space-y-8 lg:space-y-10">
            {EXCLUSIVES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const Icon = ICONS[item.number] ?? Award;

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
                    className={`${isLeft ? "lg:col-start-1" : "lg:col-start-2"} w-full`}
                  >
                    {/* Left-aligned on both sides: a ragged left edge is hard to read */}
                    <div
                      className={`group flex items-start gap-4 rounded-3xl border border-[#1558b0]/14 bg-white p-6 shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-[#0066cc]/35 hover:shadow-panel motion-safe:hover:-translate-y-0.5 sm:p-7 lg:max-w-[460px] ${
                        isLeft ? "lg:ml-auto" : "lg:mr-auto"
                      }`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef5fc] text-[#0066cc] ring-1 ring-[#0066cc]/10 transition-colors duration-300 group-hover:bg-[#0066cc] group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[20px] font-bold leading-tight text-[#091c3a]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#52647a]">
                          {item.description}
                        </p>
                      </div>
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
