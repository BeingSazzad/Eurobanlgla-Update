"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { AGENCIES } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";
import AgencyMapCard from "@/components/shared/AgencyMapCard";

const agency = AGENCIES[0];

const OPEN_HOUR = 8;
const CLOSE_HOUR = 17;

/** Open or closed right now, in Paris time. Null until the browser has the clock. */
function useOpenStatus(openDays: number[]) {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(
    null
  );

  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        weekday: "short",
        hour: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
        parts.find((p) => p.type === "weekday")?.value ?? "Sun"
      );
      const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
      const openToday = openDays.includes(day);

      if (openToday && hour >= OPEN_HOUR && hour < CLOSE_HOUR) {
        setStatus({ open: true, text: "Open now, until 5pm" });
      } else if (openToday && hour < OPEN_HOUR) {
        setStatus({ open: false, text: "Closed, opens today at 8am" });
      } else if (openDays.includes((day + 1) % 7)) {
        setStatus({ open: false, text: "Closed, opens tomorrow at 8am" });
      } else {
        setStatus({ open: false, text: "Closed, opens Monday at 8am" });
      }
    };
    read();
    const id = setInterval(read, 60_000);
    return () => clearInterval(id);
  }, [openDays]);

  return status;
}

export default function AgenciesSection() {
  const status = useOpenStatus(agency.openDays);

  const details = [
    { label: "Address", value: `${agency.street}, ${agency.postalCity}` },
    { label: "Metro", value: agency.accessLabel, metro: true },
    { label: "Hours", value: agency.hoursShort },
    {
      label: "Phone",
      value: agency.phone,
      href: `tel:${agency.phone.replace(/\s+/g, "")}`,
    },
    { label: "Email", value: agency.email, href: `mailto:${agency.email}` },
  ];

  return (
    <section id="agencies" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our agency"
          title="Visit us in Paris"
          subtitle="Walk in at 65 Rue Louis Blanc, 75010 Paris. No appointment needed."
          watermark="Agencies"
        />

        <div className="mt-14 overflow-hidden rounded-3xl border border-[#1558b0]/14 bg-white shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative min-h-[280px] lg:min-h-full">
              <img
                src={agency.image}
                alt={`Inside the Euro Bangla agency, ${agency.street}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-[24px] font-bold leading-tight text-[#091c3a] sm:text-[28px]">
                  {agency.cityTitle}
                </h3>
                {status && (
                  <span
                    className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[13px] font-semibold ${
                      status.open
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-[#f4f8fc] text-[#52647a]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        status.open ? "bg-emerald-500" : "bg-[#94a3b8]"
                      }`}
                    />
                    {status.text}
                  </span>
                )}
              </div>

              <dl className="mt-6 divide-y divide-[#1558b0]/10 border-y border-[#1558b0]/10">
                {details.map(({ label, value, href, metro }) => (
                  <div
                    key={label}
                    className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 py-3.5"
                  >
                    <dt className="text-[14px] text-[#52647a]">{label}</dt>
                    <dd className="flex min-w-0 flex-wrap items-center gap-1.5 text-[15px] font-semibold text-[#091c3a]">
                      {metro &&
                        agency.metroBadges.map((m) => (
                          <span
                            key={m.code}
                            style={{ backgroundColor: m.bg }}
                            className={`inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-1.5 text-[12px] font-bold ${
                              m.darkText ? "text-[#0a1a35]" : "text-white"
                            }`}
                          >
                            {m.code}
                          </span>
                        ))}
                      {href ? (
                        <a
                          href={href}
                          className="break-all text-[#0066cc] transition-colors duration-200 hover:text-[#0f3f8a]"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className={metro ? "ml-1" : ""}>{value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={agency.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0066cc] px-6 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
                >
                  <span>Get directions</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${agency.phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#c8dcf2] px-6 text-[15px] font-semibold text-[#0f3f8a] transition-colors duration-200 hover:border-[#0066cc]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call the agency</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-[#1558b0]/10 p-4 sm:p-6">
            <AgencyMapCard agency={agency} />
          </div>
        </div>
      </div>
    </section>
  );
}
