import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";

/** Two primary channels share one style; everything else is a quiet detail list. */
const CHANNEL =
  "flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-white transition-[transform,background-color,border-color] duration-200 ease-out motion-safe:hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.12]";

const DETAILS = [
  {
    Icon: Smartphone,
    label: "Mobile",
    value: "+33 6 95 71 82 64",
    href: "tel:+33695718264",
  },
  {
    Icon: Mail,
    label: "Email",
    value: "eurobanglatravel@yahoo.com",
    href: "mailto:eurobanglatravel@yahoo.com",
  },
  { Icon: Clock, label: "Hours", value: "Mon–Sat · 8am–5pm" },
  {
    Icon: MapPin,
    label: "Address",
    value: "65 Rue Louis Blanc, 75010 Paris",
  },
];

export default function ContactAdvisorsCard() {
  return (
    <div className="lg:sticky lg:top-[100px]">
      <div
        className="relative overflow-hidden rounded-3xl p-7 text-white shadow-panel sm:p-8"
        style={{
          backgroundImage:
            "linear-gradient(155deg, #0f3f8a 0%, #0b2859 58%, #091c3a 100%)",
        }}
      >

        <div className="relative z-10">
          <h3 className="font-display text-[28px] font-bold leading-tight text-white">
            Direct advisors
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#dbeafe]">
            Call or message our Paris desk directly.
          </p>

          <div className="mt-6 space-y-3">
            <a href="tel:+33960419487" className={CHANNEL}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066cc] text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[12px] font-semibold text-[#93c5fd]">
                  Call the agency
                </span>
                <span className="text-[16px] font-bold tabular-nums">
                  +33 9 60 41 94 87
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/33758803516"
              target="_blank"
              rel="noopener noreferrer"
              className={CHANNEL}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16a34a] text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[12px] font-semibold text-[#86efac]">
                  WhatsApp
                </span>
                <span className="whitespace-nowrap text-[16px] font-bold tabular-nums">
                  +33 7 58 80 35 16
                </span>
              </span>
            </a>
          </div>

          <dl className="mt-6 divide-y divide-white/10 border-t border-white/10 text-[14px]">
            {DETAILS.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3 py-3">
                <dt className="inline-flex w-[84px] shrink-0 items-center gap-1.5 text-[#93c5fd]">
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </dt>
                <dd className="min-w-0 flex-1 text-right font-semibold text-white">
                  {href ? (
                    <a
                      href={href}
                      className="-my-1.5 inline-block break-words py-1.5 transition-colors duration-200 hover:text-[#7dd3fc]"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5">
            <span className="flex h-8 shrink-0 items-center rounded-md bg-white px-2 shadow-sm">
              <img
                src="/assets/figma/5a259e37-85e6-43c4-8d64-ac169a5f3c13.png"
                alt="IATA"
                className="h-5 w-auto object-contain"
              />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] font-bold leading-tight text-white">
                IATA Accredited Travel Agent
              </p>
              <p className="mt-0.5 text-[11px] text-[#93c5fd]">
                Atout France · APST guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
