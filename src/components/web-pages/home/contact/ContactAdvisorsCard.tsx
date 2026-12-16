import { EMAIL, EMAIL_HREF, MAPS_URL, LANDLINE, LANDLINE_HREF } from "@/config/contact";
import { DAILY_HOURS } from "@/lib/openingHours";
import BookingLines from "./BookingLines";
import { Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";

const DETAILS = [
  { Icon: Phone, label: "Landline", value: LANDLINE, href: LANDLINE_HREF },
  {
    Icon: Smartphone,
    label: "Manager",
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
  {
    Icon: Clock,
    label: "Hours",
    value: (
      <>
        <span className="tabular-nums">{DAILY_HOURS}</span>
        <span className="mt-0.5 block text-[13px] font-normal text-on-dark-muted">Paris time</span>
      </>
    ),
  },
];

export default function ContactAdvisorsCard({ className = "" }: { className?: string }) {
  return (
    <div className={`lg:sticky lg:top-[100px] ${className}`}>
      {/* h-full: as tall as the form when the row stretches (home page) */}
      <div
        className="relative h-full overflow-hidden rounded-2xl p-4 min-[390px]:p-5 sm:rounded-3xl text-white shadow-panel sm:p-8"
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
            Booking numbers
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-on-dark">
            Call or message us on WhatsApp or imo.
          </p>

          <div className="mt-5">
            <BookingLines />
          </div>

          <dl className="mt-6 divide-y divide-white/10 border-t border-white/10 text-[14px]">
            {DETAILS.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-start justify-between gap-2 py-3 max-[390px]:flex-col max-[390px]:gap-0.5">
                <dt className="inline-flex shrink-0 items-center gap-1.5 text-on-dark-muted">
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </dt>
                <dd className="min-w-0 w-full flex-1 min-[390px]:text-right font-semibold text-white">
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
