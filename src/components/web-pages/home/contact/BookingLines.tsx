"use client";

import { App } from "antd";
import Image from "next/image";
import { Phone } from "lucide-react";
import { BOOKING_LINES } from "@/config/contact";

export default function BookingLines({ ticket = false, mobileTicket = false }: { ticket?: boolean; mobileTicket?: boolean }) {
  const { message } = App.useApp();

  async function copyForImo(number: string) {
    try {
      await navigator.clipboard.writeText(number.replaceAll(" ", ""));
      message.success("Number copied. Add it as a contact in imo.");
    } catch {
      message.info(`Add ${number} as a contact in imo.`);
    }
  }

  const mobile = {
    list: "divide-y divide-white/15",
    row: "flex items-center justify-between py-1",
    call: "group flex min-h-12 grow items-center gap-2 whitespace-nowrap text-[14px] font-bold tabular-nums min-[360px]:gap-3 min-[360px]:text-base min-[410px]:text-[17px]",
    icon: "grid size-8 shrink-0 place-items-center rounded-full bg-sky-400/15 text-sky-300 group-active:bg-sky-400/30 min-[360px]:size-9",
    actions: "flex shrink-0 items-center before:mr-1 before:h-6 before:w-px before:bg-white/15",
  };

  return (
    <div className={mobileTicket ? mobile.list : ticket ? "grid grid-cols-2 divide-x divide-white/15" : "space-y-2"}>
      {BOOKING_LINES.map(({ number, href, whatsapp }, index) => (
        <div key={number} className={mobileTicket ? mobile.row : ticket ? "flex items-center justify-between px-5 xl:px-7" : "flex items-center justify-between rounded-xl bg-white/10 px-1 ring-1 ring-white/20 sm:px-2"}>
          <a href={href} aria-label={`Call ${number}`} className={mobileTicket ? mobile.call : ticket ? "group flex min-h-12 items-center gap-3" : "flex min-h-12 grow items-center gap-1.5 whitespace-nowrap pl-1 text-[13px] min-[360px]:text-[14px] font-bold tabular-nums hover:underline sm:text-[16px]"}>
            <span className={mobileTicket ? mobile.icon : ticket ? "grid size-10 place-items-center rounded-full bg-sky-300/10 text-sky-300 group-hover:bg-sky-300/20" : "text-sky-300"}>
              <Phone aria-hidden="true" className={ticket ? "size-5" : "size-4"} />
            </span>
            <span>
              {ticket && <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-sky-200">Booking line 0{index + 1}</span>}
              <span className={ticket ? "whitespace-nowrap text-base font-bold tabular-nums group-hover:underline xl:text-lg" : undefined}>{number}</span>
            </span>
          </a>
          {/* Center the actions on the number below the 16px label and 4px gap. */}
          <div className={mobileTicket ? mobile.actions : ticket ? "flex shrink-0 translate-y-2.5" : "flex"}>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${number}`}
              title="Chat on WhatsApp"
              className="grid size-11 place-items-center rounded-full hover:bg-white/10"
            >
              <Image src="/whatsapp.svg" width={26} height={26} alt="" />
            </a>
            <button
              type="button"
              onClick={() => copyForImo(number)}
              aria-label={`Copy ${number} for imo`}
              title="Copy number for imo"
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10"
            >
              <Image src="/imo.ico" width={24} height={24} alt="" className="rounded-md bg-white" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
