import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_URL } from "@/config/contact";
import { Clock, Mail, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";

/** Two primary channels share one style; everything else is a quiet detail list. */
const CHANNEL =
  "flex items-center gap-3.5 py-1 text-white transition-opacity duration-200 ease-out hover:opacity-80 focus-visible:outline-[#7dd3fc]";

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
    value: EMAIL,
    href: EMAIL_HREF,
  },
  {
    Icon: MapPin,
    label: "Address",
    value: "65 Rue Louis Blanc, 75010 Paris",
  },
  { Icon: Clock, label: "Hours", value: "Mon–Sat · 8am–5pm" },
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
          <h2 className="font-display text-[28px] font-bold leading-tight text-white">
            Direct advisors
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#dbeafe]">
            Call or message us directly.
          </p>

          <div className="mt-6 space-y-3">
            <a href={PHONE_HREF} className={CHANNEL}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066cc] text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[14px] sm:text-[13px] font-semibold text-[#93c5fd]">
                  Call the agency
                </span>
                <span className="text-[16px] font-bold tabular-nums">
                  {PHONE}
                </span>
              </span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={CHANNEL}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066cc] text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[14px] sm:text-[13px] font-semibold text-[#93c5fd]">
                  WhatsApp
                </span>
                <span className="whitespace-nowrap text-[16px] font-bold tabular-nums">
                  {WHATSAPP}
                </span>
              </span>
            </a>
          </div>

          <dl className="mt-6 divide-y divide-white/10 border-t border-white/10 text-[14px]">
            {DETAILS.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex flex-wrap items-start gap-x-3 gap-y-1 py-3">
                <dt className="inline-flex w-[84px] shrink-0 items-center gap-1.5 text-[#93c5fd]">
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </dt>
                <dd className="min-w-0 grow basis-auto text-right font-semibold text-white">
                  {href ? (
                    <a
                      href={href}
                      className="-my-1.5 inline-block [overflow-wrap:anywhere] py-1.5 transition-colors duration-200 hover:text-[#7dd3fc]"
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
        </div>
      </div>
    </div>
  );
}
