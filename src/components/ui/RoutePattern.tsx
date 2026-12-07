import React from "react";

/**
 * Faint flight-route arcs with waypoint rings, for dark travel bands.
 * Decorative only; fades out toward the text side through a mask.
 */
export default function RoutePattern({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMaxYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{
        maskImage:
          "radial-gradient(ellipse 60% 85% at 82% 45%, #000 0%, rgba(0,0,0,0.5) 45%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 60% 85% at 82% 45%, #000 0%, rgba(0,0,0,0.5) 45%, transparent 80%)",
      }}
    >
      <g fill="none" stroke="#bfe3ff" strokeLinecap="round">
        <path d="M620 520 C 760 300, 960 180, 1180 160" strokeOpacity="0.22" strokeDasharray="2 9" strokeWidth="1.5" />
        <path d="M700 560 C 820 420, 1000 360, 1190 380" strokeOpacity="0.16" strokeDasharray="2 9" strokeWidth="1.5" />
        <path d="M560 90 C 720 40, 900 70, 1060 210" strokeOpacity="0.18" strokeDasharray="2 9" strokeWidth="1.5" />
        <path d="M760 40 C 860 160, 900 300, 880 470" strokeOpacity="0.12" strokeDasharray="2 9" strokeWidth="1.5" />
      </g>
      <g fill="#0b2859" stroke="#bfe3ff" strokeOpacity="0.35" strokeWidth="1.5">
        <circle cx="1060" cy="210" r="5" />
        <circle cx="880" cy="470" r="5" />
        <circle cx="620" cy="520" r="4" />
        <circle cx="560" cy="90" r="4" />
      </g>
      <circle cx="1060" cy="210" r="14" fill="none" stroke="#bfe3ff" strokeOpacity="0.14" />
      <circle cx="880" cy="470" r="14" fill="none" stroke="#bfe3ff" strokeOpacity="0.1" />
      {/* Small plane resting on the first arc */}
      <path
        d="M0 -6 L2 -1 L9 1 L9 3 L2 2 L1 6 L3 8 L3 9 L0 8 L-3 9 L-3 8 L-1 6 L-2 2 L-9 3 L-9 1 L-2 -1 Z"
        transform="translate(870 265) rotate(55)"
        fill="#bfe3ff"
        fillOpacity="0.35"
      />
    </svg>
  );
}
