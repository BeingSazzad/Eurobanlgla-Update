import { ArrowUpRight, MapPin } from "lucide-react";
import { ADDRESS, MAPS_URL } from "@/config/contact";
import { DAILY_HOURS, OPEN_NOW } from "@/lib/openingHours";
import BookingLines from "./BookingLines";

export default function MobileSupport({ status }: { status: string | null }) {
  return (
    <aside className="mx-auto mt-5 max-w-xl rounded-2xl border border-white/15 bg-[#081e40] px-3 pt-4 text-white min-[375px]:px-4 lg:hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h2 className="text-base font-bold min-[390px]:text-lg">Booking &amp; Support</h2>
        {status && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-100">
            <span className={`size-1.5 rounded-full ${status === OPEN_NOW ? "bg-emerald-400" : "bg-sky-300"}`} />
            {status}
          </span>
        )}
      </div>
      <p className="mb-3 mt-1 text-sm text-white/80">{DAILY_HOURS} · Paris time</p>
      <BookingLines />
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 flex min-h-12 items-center justify-center gap-1.5 border-t border-white/15 text-[13px] font-medium text-sky-100"
      >
        <MapPin aria-hidden="true" className="size-4 shrink-0" />
        {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city}
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
      </a>
    </aside>
  );
}
