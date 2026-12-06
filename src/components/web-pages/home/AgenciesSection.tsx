"use client";

import React, { useEffect, useState } from "react";
import { Tooltip } from "antd";
import {
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  TrainFront,
} from "lucide-react";
import { AGENCIES, FootfallLevel } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";
import AgencyMapCard from "@/components/shared/AgencyMapCard";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setAubervilliersView } from "@/redux/slices/travelSlice";

interface ParisTimeState {
  weekdayIndex: number; // 0=Sun..6=Sat
  hourDecimal: number;
}

const FOOTFALL_STYLES: Record<
  FootfallLevel,
  { bg: string; label: string; text: string }
> = {
  quiet: { bg: "#99e2b4", label: "Quiet (~5 min wait)", text: "#14452f" },
  moderate: { bg: "#fce38a", label: "Moderate (~15 min wait)", text: "#5c4200" },
  busy: { bg: "#f4a0a0", label: "Busy (20+ min wait)", text: "#611a1a" },
};

function getParisNow(): ParisTimeState {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const wdStr = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const mapWd: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    return {
      weekdayIndex: mapWd[wdStr] ?? 0,
      hourDecimal: hour + minute / 60,
    };
  } catch {
    return { weekdayIndex: 0, hourDecimal: 19 };
  }
}

export default function AgenciesSection() {
  const dispatch = useAppDispatch();
  const aubervilliersView = useAppSelector((s) => s.travel.aubervilliersView);
  const [parisTime, setParisTime] = useState<ParisTimeState | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setParisTime(getParisNow()));
    const id = setInterval(() => setParisTime(getParisNow()), 60_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, []);

  const getStatusText = (openDays: number[]) => {
    if (!parisTime) {
      return { isOpen: false, text: "Closed · opens tomorrow at 8:00" };
    }
    // Mon–Sat 8:00–17:00, Sunday closed
    const { weekdayIndex, hourDecimal } = parisTime;
    const isDayOpen = openDays.includes(weekdayIndex);
    const isWithinHours = hourDecimal >= 8 && hourDecimal < 17;

    if (isDayOpen && isWithinHours) {
      return { isOpen: true, text: "Open now · closes at 17:00" };
    }
    if (isDayOpen && hourDecimal < 8) {
      return { isOpen: false, text: "Closed · opens today at 8:00" };
    }
    if (weekdayIndex === 6 || weekdayIndex === 0) {
      return { isOpen: false, text: "Closed · opens Monday at 8:00" };
    }
    return { isOpen: false, text: "Closed · opens tomorrow at 8:00" };
  };

  return (
    <section
      id="agencies"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our shops"
          title="Come and meet us"
          subtitle="Our agency at 65 Rue Louis Blanc, Paris is open Monday to Saturday, 8am to 5pm. Closed on Sunday."
          watermark="Agencies"
        />

        {/* Agency Card */}
        <div className="mx-auto mt-14 grid max-w-[880px] grid-cols-1 gap-8">
          {AGENCIES.map((agency) => {
            const status = getStatusText(agency.openDays);
            const isAub = agency.id === "aubervilliers";
            const showWindowZoom = isAub && aubervilliersView === "window";

            return (
              <div
                key={agency.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#1558b0]/14 bg-white shadow-panel"
              >
                {/* Agency Storefront Header Photo */}
                <div className="relative h-[300px] w-full overflow-hidden sm:h-[360px]">
                  <img
                    src={agency.image}
                    alt={`${agency.cityTitle} — ${agency.street}`}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                      showWindowZoom ? "scale-125 object-[50%_38%]" : "scale-100"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-[#061329]/10 via-[#061329]/25 to-[#061329]/88"
                  />

                  {/* Top Badges Row */}
                  <div className="absolute inset-x-5 top-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0f3f8a] shadow-sm">
                      <img
                        src="/assets/figma/00a2f50f-91d8-42fb-ac91-33d534b229d4.svg"
                        alt=""
                        className="h-3 w-3"
                      />
                      <span>{agency.badge}</span>
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full bg-[#061329]/75 px-3.5 py-1.5 text-[12px] font-extrabold tracking-[0.04em] text-white backdrop-blur-md">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          status.isOpen ? "bg-emerald-400" : "bg-[#38bdf8]"
                        }`}
                      />
                      <span>{status.text}</span>
                    </span>
                  </div>

                  {/* Window Overlay Callout when toggled */}
                  {showWindowZoom && (
                    <div className="absolute right-5 top-16 rounded-xl border border-white/25 bg-[#091c3a]/80 px-3 py-1.5 text-[11px] font-bold text-[#93c5fd] backdrop-blur-md">
                      Window display & visa counter
                    </div>
                  )}

                  {/* Bottom Title + Optional Switcher */}
                  <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
                        Agency
                      </span>
                      <h3 className="mt-0.5 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[32px]">
                        {agency.cityTitle}
                      </h3>
                    </div>

                    {isAub && (
                      <div className="inline-flex rounded-full border border-white/25 bg-[#061329]/75 p-1 backdrop-blur-md">
                        {(["storefront", "window"] as const).map((view) => {
                          const active = aubervilliersView === view;
                          return (
                            <button
                              key={view}
                              type="button"
                              onClick={() => dispatch(setAubervilliersView(view))}
                              className={`rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.04em] transition ${
                                active
                                  ? "bg-white text-[#0f3f8a]"
                                  : "text-white/85 hover:text-white"
                              }`}
                            >
                              {view}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Agency Details + Metro + Map */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-4">
                    {/* Address */}
                    <div className="flex items-start gap-3.5 border-b border-[#1558b0]/10 pb-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6f1ff] text-[#1558b0]">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                          Address
                        </p>
                        <p className="mt-0.5 text-[15px] font-semibold leading-snug text-[#0a1a35]">
                          {agency.street}, {agency.postalCity}
                        </p>
                      </div>
                    </div>

                    {/* Access / Metro */}
                    <div className="flex items-start gap-3.5 border-b border-[#1558b0]/10 pb-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6f1ff] text-[#1558b0]">
                        <TrainFront className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                          Access
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          {agency.metroBadges.map((m) => (
                            <span
                              key={m.code}
                              style={{ backgroundColor: m.bg }}
                              className={`inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold ${
                                m.darkText ? "text-[#0a1a35]" : "text-white"
                              }`}
                            >
                              {m.code}
                            </span>
                          ))}
                          <span className="ml-1 text-[15px] font-bold text-[#0a1a35]">
                            {agency.accessLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Phone / Email / Opening Hours */}
                    <div className="grid grid-cols-1 gap-3.5 border-b border-[#1558b0]/10 pb-4 sm:grid-cols-2">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6f1ff] text-[#1558b0]">
                          <Phone className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                            Phone
                          </p>
                          <a
                            href={`tel:${agency.phone.replace(/\s+/g, "")}`}
                            className="mt-0.5 block text-[15px] font-bold text-[#1558b0] transition hover:text-[#0066cc]"
                          >
                            {agency.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6f1ff] text-[#1558b0]">
                          <Clock className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                            Opening hours
                          </p>
                          <p className="mt-0.5 text-[15px] font-semibold text-[#0a1a35]">
                            {agency.hoursShort}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pb-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6f1ff] text-[#1558b0]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52647a]">
                          Email
                        </p>
                        <a
                          href={`mailto:${agency.email}`}
                          className="block truncate text-[15px] font-bold text-[#1558b0] transition hover:text-[#0066cc]"
                        >
                          {agency.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Interactive / Illustrated Map */}
                  <div className="mt-3">
                    <AgencyMapCard agency={agency} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Good to Know — Live Agency Footfall Heatmap */}
        <div className="mt-12">
          <div className="rounded-3xl border border-[#1558b0]/14 bg-white p-6 shadow-panel sm:p-9">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1558b0]/10 pb-6">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0066cc]">
                  Good to know
                </p>
                <h3 className="mt-1 font-display text-[26px] font-extrabold tracking-[-0.02em] text-[#091c3a] sm:text-[28px]">
                  Agency footfall
                </h3>
                <p className="mt-1 text-[15px] text-[#52647a]">
                  To be advised in peace, choose the quietest time slots (in green).
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-8">
              {AGENCIES.map((agency) => {
                const isLiveDay =
                  parisTime !== null &&
                  agency.footfallDayIndexes.includes(parisTime.weekdayIndex) &&
                  parisTime.hourDecimal >= 8 &&
                  parisTime.hourDecimal < 17;

                return (
                  <div key={agency.id}>
                    <div className="mb-4 flex items-center justify-between">
                      <h4 className="font-display text-lg font-extrabold text-[#091c3a]">
                        {agency.cityTitle}
                      </h4>
                      <span className="text-xs font-bold text-[#1558b0]">
                        {agency.hoursShort}
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <div className="min-w-[440px]">
                        {/* Weekday headers */}
                        <div
                          className="grid gap-1.5 text-center text-[12px] font-extrabold text-[#1558b0]"
                          style={{
                            gridTemplateColumns: `88px repeat(${agency.footfallDays.length}, minmax(0, 1fr))`,
                          }}
                        >
                          <div />
                          {agency.footfallDays.map((day, dIdx) => {
                            const activeDay =
                              parisTime?.weekdayIndex ===
                              agency.footfallDayIndexes[dIdx];
                            return (
                              <div
                                key={day}
                                className={`py-1 ${
                                  activeDay
                                    ? "rounded-md bg-[#0066cc]/10 text-[#0f3f8a]"
                                    : ""
                                }`}
                              >
                                {day}
                              </div>
                            );
                          })}
                        </div>

                        {/* Time Slot Rows */}
                        <div className="mt-1.5 space-y-1.5">
                          {agency.footfallRows.map((row) => (
                            <div
                              key={row.slot}
                              className="grid items-center gap-1.5"
                              style={{
                                gridTemplateColumns: `88px repeat(${agency.footfallDays.length}, minmax(0, 1fr))`,
                              }}
                            >
                              <span className="text-[11px] font-bold text-[#334155]">
                                {row.slot}
                              </span>

                              {row.levels.map((level, cellIdx) => {
                                const isCurrentCell =
                                  isLiveDay &&
                                  parisTime!.weekdayIndex ===
                                    agency.footfallDayIndexes[cellIdx] &&
                                  parisTime!.hourDecimal >= row.startHour &&
                                  parisTime!.hourDecimal < row.endHour;

                                const style = FOOTFALL_STYLES[level];
                                return (
                                  <Tooltip
                                    key={cellIdx}
                                    title={`${agency.footfallDays[cellIdx]} ${row.slot}: ${style.label}`}
                                  >
                                    <div
                                      style={{ backgroundColor: style.bg }}
                                      className={`relative flex h-[30px] items-center justify-center rounded-lg transition hover:brightness-95 ${
                                        isCurrentCell
                                          ? "ring-2 ring-[#091c3a] ring-offset-1"
                                          : ""
                                      }`}
                                    >
                                      {isCurrentCell && (
                                        <span className="rounded bg-[#091c3a] px-1.5 py-0.5 text-[9.5px] font-extrabold text-white shadow">
                                          Right now
                                        </span>
                                      )}
                                    </div>
                                  </Tooltip>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Heatmap Legend & Contact Prompt */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#1558b0]/10 pt-5 text-xs">
              <div className="flex flex-wrap items-center gap-5">
                {(["quiet", "moderate", "busy"] as const).map((lvl) => (
                  <div key={lvl} className="flex items-center gap-2">
                    <span
                      className="h-3.5 w-3.5 rounded-sm"
                      style={{ backgroundColor: FOOTFALL_STYLES[lvl].bg }}
                    />
                    <span className="font-semibold capitalize text-[#334155]">
                      {lvl}
                    </span>
                  </div>
                ))}
                <span className="flex items-center gap-1 italic text-[#52647a]">
                  <Info className="h-3.5 w-3.5" />
                  Indicative — footfall may vary by period (holidays, promotions…).
                </span>
              </div>

              <p className="text-[13px] font-medium text-[#334155]">
                No time to drop by?{" "}
                <a
                  href="#contact"
                  className="font-bold text-[#1558b0] underline underline-offset-4 transition hover:text-[#0066cc]"
                >
                  Contact us online
                </a>
                , we handle everything.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
