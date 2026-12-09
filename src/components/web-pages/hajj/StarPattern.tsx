/** Eight-pointed star lattice, the geometric motif of the pilgrimage pages. */
export default function StarPattern({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id="khatam" width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#9cc7f5" strokeWidth="1">
            <path d="M21 21h30v30H21z" />
            <path d="M36 15 57 36 36 57 15 36z" />
            <path d="M36 0v15M36 57v15M0 36h15M57 36h15" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#khatam)" />
    </svg>
  );
}
