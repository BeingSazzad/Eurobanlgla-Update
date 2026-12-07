import { Plane } from "lucide-react";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-[#0066cc]">
      <Plane aria-hidden="true" className="h-9 w-9 motion-safe:animate-pulse" />
      <span className="text-[15px] font-semibold text-[#52647a]">Loading</span>
    </div>
  );
}
