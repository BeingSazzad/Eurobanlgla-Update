import { EMAIL, EMAIL_HREF, MAPS_URL, LANDLINE, LANDLINE_HREF } from "@/config/contact";
import BookingLines from "./BookingLines";
import { Mail, MapPin, Phone } from "lucide-react";
import OfficePhoneIcon from "@/components/ui/OfficePhoneIcon";

const DETAILS = [
  { Icon: OfficePhoneIcon, label: "Landline", value: LANDLINE, href: LANDLINE_HREF },
  {
    Icon: Phone,
    label: "Manager",
    value: "+33 6 95 71 82 64",
    href: "tel:+33695718264",
  },
  { Icon: Mail, label: "Email", value: EMAIL, href: EMAIL_HREF },
  {
    Icon: MapPin,
    label: "Address",
    value: "65 Rue Louis Blanc, 75010 Paris",
    href: MAPS_URL,
  },
];

export default function ContactAdvisorsCard({ className = "" }: { className?: string }) {
  return (
    <div className={`lg:sticky lg:top-[100px] ${className}`}>
      <section
        aria-labelledby="booking-card-title"
        className="relative h-full overflow-hidden rounded-2xl border border-white/10 p-4 text-white shadow-panel min-[390px]:p-5 sm:rounded-3xl sm:p-7"
        style={{
          backgroundImage:
            "linear-gradient(145deg, #123f83 0%, #0b2d62 48%, #081d3b 100%)",
        }}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0"
          width="300"
          height="300"
          viewBox="0 0 300 300"
          fill="none"
        >
          {[54, 102, 150, 198, 246, 294].map((radius, index) => (
            <circle
              key={radius}
              cx="300"
              cy="0"
              r={radius}
              stroke="white"
              strokeOpacity={0.07 - index * 0.008}
            />
          ))}
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.2), transparent 70%)" }}
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-sky-200">
                Talk to our team
              </p>
              <h2 id="booking-card-title" className="mt-1 font-display text-[23px] font-bold tracking-tight sm:text-[26px]">
                Booking numbers
              </h2>
            </div>
          </div>

          <div className="mt-5">
            <BookingLines />
          </div>

          <dl className="mt-5 divide-y divide-white/10 border-t border-white/15">
            {DETAILS.map(({ Icon, label, value, href }) => (
              <div
                key={label}
                className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
              >
                <dt className="flex items-center gap-1.5 text-xs font-medium text-sky-100/70">
                  <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                  {label}
                </dt>
                <dd className="min-w-0 text-[13px] font-semibold leading-snug text-white sm:text-right">
                  <a
                    href={href}
                    {...(href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="break-words transition-colors hover:text-sky-200 focus-visible:outline-accent"
                  >
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
