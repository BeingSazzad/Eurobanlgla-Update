"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ASSETS, STATS_ITEMS } from "@/Mockdata";

const COUNT_DURATION = 1.8;

function CountUp({
  target,
  suffix = "",
  start,
}: {
  target: number;
  suffix?: string;
  start: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v));

  useEffect(() => {
    if (!start) return;
    if (reduceMotion) {
      value.set(target);
      return;
    }
    const controls = animate(value, target, {
      duration: COUNT_DURATION,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [start, target, reduceMotion, value]);

  return (
    <>
      {/* Screen readers get the final figure, not the ticking one. */}
      <span className="sr-only">
        {target}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        <motion.span>{rounded}</motion.span>
        {suffix}
      </span>
    </>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  // Count-up fires once, when half the section is on screen.
  const inView = useInView(sectionRef, { once: true, amount: 0.5 });

  return (
    <section
      ref={sectionRef}
      aria-label="Euro Bangla Travels in numbers"
      className="relative overflow-hidden py-16 text-white sm:py-20"
      style={{
        backgroundImage:
          "radial-gradient(circle 420px at 86% 24%, rgba(56, 189, 248, 0.24), transparent 72%), radial-gradient(circle 380px at 14% 78%, rgba(125, 211, 252, 0.14), transparent 70%), linear-gradient(122deg, #091c3a 0%, #0b2859 24%, #0f3f8a 60%, #0066cc 100%)",
      }}
    >
      <img
        src={ASSETS.waveStats}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse 85% 90% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.14) 58%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 90% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.14) 58%, transparent 92%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 hidden h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-white/15 sm:block"
        style={{
          maskImage:
            "linear-gradient(225deg, rgba(0,0,0,0.85) 10%, transparent 78%)",
          WebkitMaskImage:
            "linear-gradient(225deg, rgba(0,0,0,0.85) 10%, transparent 78%)",
        }}
      >
        <div className="absolute inset-8 rounded-full border border-dashed border-white/25" />
        <div className="absolute inset-16 rounded-full border border-white/15" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {STATS_ITEMS.map((stat) => (
            <div
              key={stat.label}
              className="group flex flex-col items-center px-4 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/12 shadow-inner backdrop-blur-sm transition-[transform,background-color] duration-300 ease-out group-hover:bg-white/20 motion-safe:group-hover:-translate-y-1">
                <img src={stat.icon} alt="" className="h-5 w-5" />
              </div>

              <div className="mt-4 font-display text-[44px] font-bold leading-none text-[#e0f2fe] sm:text-[52px] lg:text-[56px]">
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  start={inView}
                />
              </div>

              <p className="mt-3 text-[14px] sm:text-[13px] font-semibold uppercase leading-[1.45] tracking-[0.12em] text-white/92">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
