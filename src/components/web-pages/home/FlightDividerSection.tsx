"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { ASSETS } from "@/data/site";
import {
  DIVIDER_PLANE_OPACITY,
  DIVIDER_PLANE_OPACITY_TIMES,
  DIVIDER_SVG_OPACITY,
  DIVIDER_SVG_OPACITY_TIMES,
} from "./dividerMotionData";

const LOGICAL_W = 1502;
const LOGICAL_H = 84;
const PATH_TOP = 6; // svg sits at top-1.5
const PLANE = 34;
// The plane glyph points north-east (-45deg); add this so its nose follows the path tangent.
const GLYPH_OFFSET_DEG = 45;

export default function FlightDividerSection({ className = "bg-white" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const pathRef = useRef<SVGPathElement>(null);

  // One progress value drives both the drawn line and the plane, so the plane always rides the tip.
  const progress = useMotionValue(0);
  useEffect(() => {
    // The Figma keyframes stop at 77% of the path; run the full length so the plane exits on the right.
    const controls = animate(progress, [0, 0, 1, 1], {
      duration: 7,
      times: [0, 0.043, 0.97, 1],
      ease: ["linear", "easeInOut", "linear"],
      repeat: Infinity,
    });
    return () => controls.stop();
  }, [progress]);

  const dash = useTransform(progress, (p) => `${p} 1`);
  const pointAt = (p: number) => {
    const el = pathRef.current;
    if (!el) return null;
    const len = el.getTotalLength();
    const at = Math.max(0, Math.min(len, p * len));
    const a = el.getPointAtLength(Math.max(0, at - 1));
    const b = el.getPointAtLength(Math.min(len, at + 1));
    const pt = el.getPointAtLength(at);
    return { x: pt.x, y: pt.y, deg: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
  };
  const planeX = useTransform(progress, (p) => (pointAt(p)?.x ?? -PLANE) - PLANE / 2);
  const planeY = useTransform(progress, (p) => (pointAt(p)?.y ?? 0) + PATH_TOP - PLANE / 2);
  const planeRotate = useTransform(progress, (p) => (pointAt(p)?.deg ?? 0) + GLYPH_OFFSET_DEG);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) {
        setScale(Math.min(1.25, el.clientWidth / LOGICAL_W));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-2 ${className}`}
    >
      <div
        className="mx-auto relative"
        style={{
          width: Math.round(LOGICAL_W * scale),
          height: Math.round(LOGICAL_H * scale),
        }}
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
          {/* Base static dotted path */}
          <img
            src={ASSETS.flightDividerBase}
            alt=""
            className="pointer-events-none absolute left-0 top-1.5 h-[72px] w-[1502px]"
          />

          {/* Verbatim Figma animated drawing path (node 22184:3353) */}
          <motion.svg
            width="1503"
            height="73.0005"
            viewBox="0 0 1503 73.0005"
            fill="none"
            className="pointer-events-none absolute left-0 top-1.5 overflow-visible"
            initial={{ opacity: 1 }}
            animate={{ opacity: DIVIDER_SVG_OPACITY }}
            transition={{
              opacity: {
                duration: 7,
                times: DIVIDER_SVG_OPACITY_TIMES,
                ease: "linear",
                repeat: Infinity,
              },
            }}
          >
            <motion.path
              ref={pathRef}
              d="M1.5002 71.5002C268.167 31.5002 518.167 21.5002 751.5 41.5002C984.834 61.5002 1234.83 48.1669 1501.5 1.50025"
              strokeWidth="3"
              strokeLinecap="round"
              stroke="#3898ff"
              strokeOpacity="0.75"
              pathLength={1}
              style={{ strokeDasharray: dash, strokeDashoffset: 0 }}
            />
          </motion.svg>

          {/* Plane rides the tip of the drawn line, nose on the tangent (Figma node 22184:3364 opacity timing) */}
          <motion.div
            style={{ x: planeX, y: planeY, rotate: planeRotate }}
            initial={{ opacity: 0 }}
            animate={{ opacity: DIVIDER_PLANE_OPACITY }}
            transition={{
              opacity: {
                duration: 7,
                times: DIVIDER_PLANE_OPACITY_TIMES,
                ease: "linear",
                repeat: Infinity,
              },
            }}
            className="pointer-events-none absolute left-0 top-0 h-[34px] w-[34px]"
          >
            <img
              src={ASSETS.flightDividerPlane}
              alt=""
              className="h-[34px] w-[34px]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
