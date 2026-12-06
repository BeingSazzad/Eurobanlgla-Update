import React from "react";
import {
  ArrowRight,
  Clock,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

export default function ContactAdvisorsCard() {
  return (
    <div className="lg:sticky lg:top-[100px]">
      <div
        className="relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 text-white shadow-panel sm:p-8"
        style={{
          backgroundImage:
            "linear-gradient(155deg, #0f3f8a 0%, #0b2859 58%, #091c3a 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(147,197,253,0.45) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative z-10">
          <h3 className="font-display text-[28px] font-extrabold leading-tight text-white">
            Direct advisors
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#dbeafe]">
            Call or message our Euro Bangla Paris desk directly, no call
            centres.
          </p>

          <div className="mt-6 space-y-3">
            <a
              href="tel:+33960419487"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 text-white transition-[background-color,border-color] duration-200 hover:border-[#7dd3fc]/60 hover:bg-white/16"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066cc] text-white shadow-sm">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#93c5fd]">
                    Paris Landline
                  </span>
                  <span className="text-[16px] font-bold tracking-wide text-white tabular-nums">
                    +33 9 60 41 94 87
                  </span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#93c5fd] transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="https://wa.me/33758803516"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#22c55e]/35 bg-[#0a2d4d]/85 px-4 py-3.5 text-white transition-[background-color,border-color] duration-200 hover:border-[#22c55e]/70 hover:bg-[#0d3961]"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22c55e]/20 text-[#4ade80]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#86efac]">
                    Instant Chat
                  </span>
                  <span className="whitespace-nowrap text-[16px] font-bold tracking-wide text-white tabular-nums">
                    +33 7 58 80 35 16
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-[#22c55e] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#052e16]">
                WhatsApp
              </span>
            </a>
          </div>

          <div className="mt-6 divide-y divide-white/12 border-y border-white/12 text-[14px]">
            <a
              href="tel:+33695718264"
              className="flex items-center justify-between py-3 text-white transition-colors duration-200 hover:text-[#7dd3fc]"
            >
              <span className="text-[#93c5fd]">Mobile</span>
              <span className="font-semibold tabular-nums">
                +33 6 95 71 82 64
              </span>
            </a>

            <a
              href="mailto:eurobanglatravel@yahoo.com"
              className="flex items-center justify-between gap-2 py-3 text-white transition-colors duration-200 hover:text-[#7dd3fc]"
            >
              <span className="inline-flex items-center gap-1.5 text-[#93c5fd]">
                <Mail className="h-3.5 w-3.5" />
                Email
              </span>
              <span className="truncate font-semibold">
                eurobanglatravel@yahoo.com
              </span>
            </a>

            <div className="flex items-center justify-between gap-2 py-3 text-white">
              <span className="inline-flex items-center gap-1.5 text-[#93c5fd]">
                <Clock className="h-3.5 w-3.5" />
                Hours
              </span>
              <span className="text-right font-medium text-white/95">
                Mon–Sat · 8am–5pm
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
              Follow us
            </span>
            <a
              href="https://facebook.com/EuroBanglaTravels"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Euro Bangla on Facebook"
              title="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition duration-200 hover:brightness-110"
            >
              <img
                src="/assets/figma/8a52422e-7ab4-40d6-b2e4-b4b63af67729.svg"
                alt=""
                className="h-4 w-4"
              />
            </a>
          </div>

          <div className="mt-6 rounded-2xl border border-[#7dd3fc]/25 bg-[#081a38]/70 p-4">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#7dd3fc]">
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Tip</span>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#e0f2fe]">
              For a faster reply, include your dates and destination in your
              first message.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 flex items-center gap-2 border-t border-white/12 pt-4 text-xs font-semibold text-[#bae6fd]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
          <span>Paris agency · 65 Rue Louis Blanc, 75010 Paris</span>
        </div>
      </div>
    </div>
  );
}
