import { Plane } from "lucide-react";

/** Decorative plane with a looping dashed route, for the empty side of a section header. */
export default function PlaneTrail({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute h-[183px] w-[210px] text-[#9aa9bd] ${className}`}>
      <svg viewBox="0 0 300 262" fill="none" className="h-full w-full">
        <path
          d="M52 62C78 130 140 186 205 183C262 181 284 140 274 108C260 68 200 58 162 85C124 112 114 162 142 204C172 246 232 262 298 238"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="7 6"
          strokeLinecap="round"
        />
      </svg>
      <Plane className="absolute left-0 top-0 h-12 w-12 -rotate-90 fill-current" strokeWidth={1} />
    </div>
  );
}
