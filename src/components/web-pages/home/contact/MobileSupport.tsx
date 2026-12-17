import effects from "./SupportEffects.module.css";
import { ArrowUpRight, MapPin, Plane } from "lucide-react";
import { ADDRESS, MAPS_URL } from "@/config/contact";
import { DAILY_HOURS, OPEN_NOW } from "@/lib/openingHours";
import BookingLines from "./BookingLines";
import styles from "./MobileSupport.module.css";

export default function MobileSupport({ status }: { status: string | null }) {
  return (
    <aside aria-label="Booking and support" className={`${effects.ticket} mx-auto mt-6 max-w-[460px] overflow-hidden rounded-2xl border border-white/15 bg-[#061329] text-white lg:hidden`}>
      <div className="flex border-b border-dashed border-white/30 bg-linear-to-r from-[#0b2d6b] via-[#0f469e] to-[#096bc2]">
        <div className="flex-1 px-3 py-4 min-[375px]:px-5">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-widest text-sky-100">
            <span aria-hidden="true" className={effects.dot} data-open={status === OPEN_NOW} />
            {status ?? "Paris office"}
          </span>
          <h2 className="mt-1 text-lg font-bold leading-snug">Booking &amp; Support</h2>
          <p className="mt-0.5 text-[13px] text-white/95 min-[375px]:text-sm">{DAILY_HOURS} · Paris time</p>
        </div>
        <div aria-hidden="true" className="relative flex w-14 shrink-0 flex-col items-center justify-center gap-2 border-l border-dashed border-white/35 bg-white/5 min-[375px]:w-[68px]">
          <span className="absolute -left-2 -top-2 size-4 rounded-full bg-[#061329]" />
          <span className="absolute -bottom-2 -left-2 size-4 rounded-full bg-[#061329]" />
          <span className="grid size-9 place-items-center rounded-full border border-white/30 bg-white/10">
            <Plane className={`size-4 ${styles.plane}`} />
          </span>
          <span className="text-[10px] font-bold tracking-[0.18em]">PARIS</span>
        </div>
      </div>
      <div className="bg-[#0d2548] px-3 min-[375px]:px-5">
        <BookingLines mobileTicket />
      </div>
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-1.5 text-[13px] font-medium text-sky-100"
      >
        <MapPin aria-hidden="true" className="size-4 shrink-0" />
        {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city}
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
      </a>
    </aside>
  );
}
