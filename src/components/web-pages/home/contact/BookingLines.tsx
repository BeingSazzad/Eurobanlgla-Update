"use client";

import { App } from "antd";
import Image from "next/image";
import { Phone } from "lucide-react";
import { BOOKING_LINES } from "@/config/contact";

export default function BookingLines() {
  const { message } = App.useApp();

  async function copyForImo(number: string) {
    try {
      await navigator.clipboard.writeText(number.replaceAll(" ", ""));
      message.success("Number copied. Add it as a contact in imo.");
    } catch {
      message.info(`Add ${number} as a contact in imo.`);
    }
  }

  return (
    <div className="space-y-2">
      {BOOKING_LINES.map(({ number, href, whatsapp }) => (
        <div key={number} className="flex items-center justify-between rounded-xl bg-white/10 px-1 ring-1 ring-white/20 sm:px-2">
          <a href={href} aria-label={`Call ${number}`} className="flex min-h-12 grow items-center gap-1.5 whitespace-nowrap pl-1 text-[13px] min-[360px]:text-[14px] font-bold tabular-nums hover:underline sm:text-[16px]">
            <Phone aria-hidden="true" className="size-4 shrink-0 text-sky-300" />
            {number}
          </a>
          <div className="flex">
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
