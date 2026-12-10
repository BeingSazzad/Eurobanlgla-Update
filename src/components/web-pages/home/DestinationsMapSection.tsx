"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { ASSETS } from "@/data/site";
import {
  MAP_HEIGHT,
  MAP_ORIGIN,
  MAP_ROUTES,
  MAP_WIDTH,
  type LabelSide,
} from "./mapMotionData";
import SectionHeader from "@/components/ui/SectionHeader";

const LABEL_POSITION: Record<LabelSide, string> = {
  "top-left": "bottom-full right-1/2 mb-2 mr-2",
  "bottom-left": "top-full right-1/2 mt-2 mr-2",
  "top-right": "bottom-full left-1/2 mb-2 ml-2",
  "bottom-right": "top-full left-1/2 mt-2 ml-2",
  left: "right-full top-1/2 mr-2.5 -translate-y-1/2",
  right: "left-full top-1/2 ml-2.5 -translate-y-1/2",
};

export default function DestinationsMapSection() {
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = mapWrapRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / MAP_WIDTH);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="destinations" className="relative bg-white section-y">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Destinations"
          icon={MapPin}
          title="Where we fly from Paris"
          subtitle="Every route on this map starts in Paris."
        />

        {/* Full-Width Dotted World Map Card */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-ink p-4 text-white shadow-panel sm:p-8 lg:p-10">
          <div ref={mapWrapRef} className="relative w-full overflow-hidden">
            <div
              style={{ height: Math.round(MAP_HEIGHT * scale) }}
              className="relative w-full"
            >
              <div
                style={{
                  width: MAP_WIDTH,
                  height: MAP_HEIGHT,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
                className="relative"
              >
                {/* Full 7-Continent Dotted World Map */}
                <img
                  src="/assets/world-dotted-map.svg"
                  alt="Global flight route network from Paris"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                />

                {/* Curved dashed SVG flight trajectories */}
                <svg
                  viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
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
                        stroke="rgba(125, 211, 252, 0.42)"
                        strokeWidth="1.75"
                        strokeDasharray="4 5"
                      />
                    );
                  })}
                </svg>

                {/* Origin marker: Paris · France. Pins only show the network; clicking does nothing */}
                <span
                  style={{ left: MAP_ORIGIN.x, top: MAP_ORIGIN.y }}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 before:absolute before:-inset-2.5 before:content-[''] hover:z-40"
                >
                  <span className="absolute inset-0 -m-1.5 animate-ping rounded-full bg-white/40" />
                  <span className="relative block h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.95)] ring-4 ring-white/25" />
                  <span className="pointer-events-none absolute right-1/2 top-full mr-2 mt-1.5 hidden whitespace-nowrap lg:block text-[14px] sm:text-[13px] font-bold tracking-[0.01em] text-white [text-shadow:0_2px_8px_rgba(5,12,26,0.95)] transition-colors duration-200 group-hover:text-accent">
                    {MAP_ORIGIN.label}
                  </span>
                </span>

                {/* Destination Pins */}
                {MAP_ROUTES.map((route) => {
                  const endX = route.x[route.x.length - 1];
                  const endY = route.y[route.y.length - 1];
                  return (
                    <span
                      key={`pin-${route.id}`}
                      style={{ left: endX, top: endY }}
                      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 before:absolute before:-inset-2.5 before:content-[''] hover:z-40"
                    >
                      <span className="block h-2.5 w-2.5 rounded-full bg-accent-strong ring-4 ring-accent-strong/25 transition-transform duration-200 group-hover:scale-125 group-hover:bg-white" />
                      <span
                        className={`pointer-events-none absolute hidden whitespace-nowrap lg:block text-[14px] sm:text-[13px] font-semibold tracking-[0.01em] text-on-dark [text-shadow:0_2px_8px_rgba(5,12,26,0.98)] transition-colors duration-200 group-hover:text-accent-strong ${LABEL_POSITION[route.labelSide]}`}
                      >
                        {route.label}
                      </span>
                    </span>
                  );
                })}

                {/* Animated Planes */}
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
                        delay: route.delay,
                      },
                      rotate: {
                        duration: 7,
                        times: route.keyframeTimes,
                        ease: "linear",
                        repeat: Infinity,
                        delay: route.delay,
                      },
                      x: {
                        duration: 7,
                        times: route.keyframeTimes,
                        ease: "linear",
                        repeat: Infinity,
                        delay: route.delay,
                      },
                      y: {
                        duration: 7,
                        times: route.keyframeTimes,
                        ease: "linear",
                        repeat: Infinity,
                        delay: route.delay,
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
        {/* Below lg the map labels are hidden as too small to read, so the names are listed here */}
        <p className="mt-4 text-center text-[14px] font-semibold text-muted lg:hidden">
          {MAP_ROUTES.map((route) => route.label).join(" · ")}
        </p>
      </div>
    </section>
  );
}
