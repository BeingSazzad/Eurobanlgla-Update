// Nose points up, drawn around 0 0.
const PLANE =
  "M0 -6 L2 -1 L9 1 L9 3 L2 2 L1 6 L3 8 L3 9 L0 8 L-3 9 L-3 8 L-1 6 L-2 2 L-9 3 L-9 1 L-2 -1 Z";

// Planes that fly, each along one of the arcs below.
const FLIGHTS = [
  { path: "M620 520 C 760 300, 960 180, 1180 160", seconds: 9, delay: 0, size: 1.5 },
  { path: "M560 90 C 720 40, 900 70, 1060 210", seconds: 12, delay: 3, size: 1.1 },
];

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
      <g
        fill="none"
        stroke="#bfe3ff"
        strokeLinecap="round"
        className="motion-safe:animate-[route-flow_1.4s_linear_infinite]"
      >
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
      {/* Planes follow their arcs, fading in and out at the ends */}
      <g className="motion-reduce:hidden">
        {FLIGHTS.map((f) => (
          <g key={f.path} opacity="0">
            <path d={PLANE} transform={`rotate(90) scale(${f.size})`} fill="#e0f2ff" />
            <animateMotion path={f.path} dur={`${f.seconds}s`} begin={`${f.delay}s`} rotate="auto" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.85;0.85;0" keyTimes="0;0.12;0.85;1" dur={`${f.seconds}s`} begin={`${f.delay}s`} repeatCount="indefinite" />
          </g>
        ))}
        {/* Arrival pulse at the first waypoint */}
        <circle cx="1060" cy="210" r="5" fill="none" stroke="#7dd3fc">
          <animate attributeName="r" values="5;28" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.7;0" dur="2.6s" repeatCount="indefinite" />
        </circle>
      </g>
      {/* With reduced motion, one plane rests on the first arc */}
      <path d={PLANE} transform="translate(870 265) rotate(55)" fill="#bfe3ff" fillOpacity="0.35" className="hidden motion-reduce:block" />
    </svg>
  );
}
