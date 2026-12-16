import effects from "./SupportEffects.module.css";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ADDRESS, MAPS_URL } from "@/config/contact";
import { DAILY_HOURS, OPEN_NOW } from "@/lib/openingHours";
import BookingLines from "./BookingLines";

export default function DesktopSupport({ status }: { status: string | null }) {
  return (
    <aside
      aria-label="Booking and Paris office"
      className={`${effects.ticket} mx-auto mt-7 hidden max-w-[1120px] grid-cols-[2fr_1fr] overflow-hidden rounded-2xl border border-sky-200/20 bg-linear-to-r from-[#143c70] to-[#102d54] text-white lg:grid`}
      style={{
        maskImage: "radial-gradient(circle at 66.667% 0, transparent 8px, black 9px), radial-gradient(circle at 66.667% 100%, transparent 8px, black 9px)",
        maskComposite: "intersect",
      }}
    >
      <div className="self-center py-5">
        <BookingLines ticket />
      </div>
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 border-l border-dashed border-sky-200/40 bg-sky-400/10 px-5 py-4 transition-colors hover:bg-sky-400/20 xl:px-7"
      >
        <MapPin aria-hidden="true" className="size-5 shrink-0 text-sky-300" />
        <div>
          <div className="flex flex-wrap items-center gap-x-3 text-xs font-semibold">
            <span className="uppercase tracking-widest text-sky-200">Paris office</span>
            {status && (
              <span className={status === OPEN_NOW ? "text-emerald-300" : "text-sky-100"}>
                <span aria-hidden="true" className={effects.dot} data-open={status === OPEN_NOW} /> {status}
              </span>
            )}
          </div>
          <p className="mt-1 font-bold group-hover:underline">{ADDRESS.street}, {ADDRESS.city}</p>
          <p className="text-[13px] text-sky-100">{DAILY_HOURS} · Paris time</p>
        </div>
        <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-sky-200" />
      </a>
    </aside>
  );
}
