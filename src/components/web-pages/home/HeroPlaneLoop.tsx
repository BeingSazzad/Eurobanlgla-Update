"use client";

import React from "react";
import { motion } from "motion/react";

const FLIGHT_SECONDS = 8;

/**
 * Small illustrated airliner with a curved contrail, crossing the hero sky
 * left to right on a loop. x is linear; y and tilt ease out, which bends the
 * path into a gentle climbing arc. The anchor is the plane's nose: the SVG
 * hangs to its left, so the plane is fully off-screen at both ends.
 * Hidden for users who prefer reduced motion (CSS, so SSR markup matches).
 */
export default function HeroPlaneLoop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[44px] z-[1] motion-reduce:hidden sm:top-[52px] lg:top-[60px]"
    >
      <motion.div
        className="absolute left-0 top-0 h-0 w-0"
        initial={{ x: "-10vw", y: 0, rotate: -9 }}
        animate={{ x: "110vw", y: -34, rotate: -2 }}
        transition={{
          x: { duration: FLIGHT_SECONDS, ease: "linear", repeat: Infinity },
          y: { duration: FLIGHT_SECONDS, ease: "easeOut", repeat: Infinity },
          rotate: {
            duration: FLIGHT_SECONDS,
            ease: "easeOut",
            repeat: Infinity,
          },
        }}
      >
        <svg
          viewBox="0 0 320 60"
          fill="none"
          className="absolute right-0 top-0 h-auto w-[190px] -translate-y-1/2 sm:w-[240px]"
        >
          <defs>
            <linearGradient
              id="hero-plane-trail"
              x1="0"
              y1="0"
              x2="206"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="hero-plane-body" x1="0" y1="17" x2="0" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.48" stopColor="#f2f7fd" />
              <stop offset="0.8" stopColor="#c9dcf2" />
              <stop offset="1" stopColor="#b29ec2" />
            </linearGradient>
            <linearGradient id="hero-plane-tail" x1="4" y1="3" x2="22" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#1e78e8" />
              <stop offset="1" stopColor="#0d326e" />
            </linearGradient>
            <linearGradient id="hero-plane-wing" x1="0" y1="24" x2="0" y2="37" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#e9f2fc" />
              <stop offset="1" stopColor="#7ba5d6" />
            </linearGradient>
          </defs>

          {/* Curved twin contrail, fading out behind the tail */}
          <path
            d="M206 33 C150 36 80 44 0 56"
            stroke="url(#hero-plane-trail)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M206 29.5 C152 31.5 84 38 4 49"
            stroke="url(#hero-plane-trail)"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Airliner, side view, nose to the right */}
          <g transform="translate(200 11)">
            <path
              d="M10 19 L4.5 5 C4.1 3.9 4.7 3.2 5.8 3.2 H10.2 C11.8 3.2 12.9 3.8 14.2 5.2 L28 18.5 Z"
              fill="url(#hero-plane-tail)"
            />
            <path
              d="M4 20.5 C9 18.2 18 17.4 30 17.4 H100 C108 17.4 114 19.2 118 21.6 C114 24 108 26 100 26 H34 C22 26 12 24.6 4 22.4 Z"
              fill="url(#hero-plane-body)"
            />
            <path
              d="M8 22.6 L2 28.6 C1.8 29.3 2.2 29.8 2.9 29.8 H6.4 L16 23.4 Z"
              fill="#1558b0"
            />
            <path d="M30 23.2 H112" stroke="#38bdf8" strokeWidth="1.1" strokeLinecap="round" />
            {Array.from({ length: 15 }, (_, i) => (
              <circle key={i} cx={40 + i * 4} cy="20.6" r="0.85" fill="#0f3f8a" opacity="0.55" />
            ))}
            <path
              d="M107.5 18.8 C110.5 18.9 113 19.6 115 20.6 L109.8 21.1 C108.8 21.1 108 20.4 107.5 18.8 Z"
              fill="#0b2859"
            />
            <path
              d="M78 24.5 L58 24.6 L36 36.2 C35.8 36.9 36.3 37.4 37 37.4 H45 Z"
              fill="url(#hero-plane-wing)"
            />
            <rect x="55" y="26.6" width="13" height="4.6" rx="2.3" fill="#c9dcf2" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
