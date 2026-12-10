import { EMAIL, EMAIL_HREF, MAPS_URL, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_URL } from "@/config/contact";
import { Clock, Mail, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";

/** Two primary channels share one style; everything else is a quiet detail list. */
const CHANNEL =
  "flex items-center gap-3.5 py-1 text-white transition-opacity duration-200 ease-out hover:opacity-80 focus-visible:outline-accent";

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
    href: MAPS_URL,
  },
  { Icon: Clock, label: "Hours", value: "Mon–Sat · 8am–5pm" },
];

export default function ContactAdvisorsCard({ className = "" }: { className?: string }) {
  return (
    <div className={`lg:sticky lg:top-[100px] ${className}`}>
      {/* h-full: as tall as the form when the row stretches (home page) */}
      <div
        className="relative h-full overflow-hidden rounded-3xl p-7 text-white shadow-panel sm:p-8"
        style={{
          backgroundImage:
            "linear-gradient(155deg, #0f3f8a 0%, #0b2859 58%, #091c3a 100%)",
        }}
      >
        {/* Faint rings spreading from the top-right corner, each one lighter than the last */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0"
          width="340"
          height="340"
          viewBox="0 0 340 340"
          fill="none"
        >
          {[70, 130, 190, 250, 310].map((r, i) => (
            <circle
              key={r}
              cx="340"
              cy="0"
              r={r}
              stroke="#ffffff"
              strokeOpacity={0.07 - i * 0.012}
            />
          ))}
        </svg>
        {/* Soft light in the same corner, so the card is not one flat colour */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)" }}
        />

        <div className="relative z-10">
          <h2 className="type-h3 font-display text-white">
            Direct advisors
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-on-dark">
            Call or message us directly.
          </p>

          <div className="mt-6 space-y-3">
            <a href={PHONE_HREF} className={CHANNEL}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[14px] sm:text-[13px] font-semibold text-on-dark-muted">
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
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[14px] sm:text-[13px] font-semibold text-on-dark-muted">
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
                <dt className="inline-flex w-[84px] shrink-0 items-center gap-1.5 text-on-dark-muted">
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </dt>
                <dd className="min-w-0 grow basis-auto text-right font-semibold text-white">
                  {href ? (
                    <a
                      href={href}
                      // The map opens in a new tab; phone and email links hand over to their apps
                      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="-my-1.5 inline-block [overflow-wrap:anywhere] py-1.5 transition-colors duration-200 hover:text-accent"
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
