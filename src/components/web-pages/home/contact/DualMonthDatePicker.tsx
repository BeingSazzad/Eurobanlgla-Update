"use client";

import React, { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  buildMonthGrid,
  formatReadableDate,
  MONTH_NAMES,
  toIso,
  WEEKDAYS,
} from "./dateCalendarUtils";

export type DateField = "departure" | "return";

interface DualMonthDatePickerProps {
  tripType: "return" | "oneway";
  departureDate: string | null;
  returnDate: string | null;
  calendarYear: number;
  calendarMonth: number;
  circleNavClassName: string;
  onUpdateFields: (patch: {
    tripType?: "return" | "oneway";
    departureDate?: string | null;
    returnDate?: string | null;
  }) => void;
  onSetCalendarView: (view: { year: number; month: number }) => void;
  onShiftMonth: (delta: -1 | 1) => void;
}

export default function DualMonthDatePicker({
  tripType,
  departureDate,
  returnDate,
  calendarYear,
  calendarMonth,
  circleNavClassName,
  onUpdateFields,
  onSetCalendarView,
  onShiftMonth,
}: DualMonthDatePickerProps) {
  const [picker, setPicker] = useState<DateField | null>(null);
  const [hoverIso, setHoverIso] = useState<string | null>(null);
  const [todayIso, setTodayIso] = useState("");

  const months = useMemo(() => {
    const nextDate = new Date(calendarYear, calendarMonth + 1, 1);
    return [
      {
        label: `${MONTH_NAMES[calendarMonth]} ${calendarYear}`,
        cells: buildMonthGrid(calendarYear, calendarMonth),
      },
      {
        label: `${MONTH_NAMES[nextDate.getMonth()]} ${nextDate.getFullYear()}`,
        cells: buildMonthGrid(nextDate.getFullYear(), nextDate.getMonth()),
      },
    ];
  }, [calendarYear, calendarMonth]);

  const openPicker = (requested: DateField) => {
    if (picker === requested) {
      setPicker(null);
      return;
    }
    if (requested === "return" && tripType === "oneway") {
      onUpdateFields({ tripType: "return" });
    }
    // Return date requires a departure anchor first.
    const field: DateField =
      requested === "return" && !departureDate ? "departure" : requested;
    const anchor = field === "return" ? returnDate ?? departureDate : departureDate;
    const now = new Date();
    const base = anchor ? new Date(`${anchor}T00:00:00`) : now;
    onSetCalendarView({ year: base.getFullYear(), month: base.getMonth() });
    setTodayIso(toIso(now));
    setHoverIso(null);
    setPicker(field);
  };

  const pickDay = (iso: string) => {
    const isReturn = tripType === "return";
    if (picker === "return" && departureDate) {
      if (iso < departureDate) {
        onUpdateFields({ departureDate: iso, returnDate: null });
        return;
      }
      onUpdateFields({ returnDate: iso });
      setPicker(null);
      return;
    }
    const keptReturn = isReturn && returnDate && returnDate >= iso ? returnDate : null;
    onUpdateFields({ departureDate: iso, returnDate: keptReturn });
    setPicker(isReturn && !keptReturn ? "return" : null);
  };

  const setTripType = (t: "return" | "oneway") => {
    if (t === tripType) return;
    onUpdateFields({ tripType: t });
    if (t === "oneway" && picker === "return") setPicker(null);
    if (t === "return" && departureDate && !returnDate) {
      setTodayIso(toIso(new Date()));
      setPicker("return");
    }
  };

  const currentMonthStart = todayIso ? todayIso.slice(0, 7) : "";
  const viewMonth = `${calendarYear}-${String(calendarMonth + 1).padStart(2, "0")}`;
  const canGoBack = !currentMonthStart || viewMonth > currentMonthStart;
  const previewEnd =
    picker === "return" && departureDate && hoverIso && hoverIso > departureDate
      ? hoverIso
      : null;
  const rangeEnd = returnDate ?? previewEnd;
  const dateHint =
    picker === "return"
      ? `Departure ${formatReadableDate(departureDate)}. Now pick your return`
      : "Pick your departure date";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0066cc] text-xs font-extrabold text-white tabular-nums">
            2
          </span>
          <h4 className="font-display text-[18px] font-bold text-[#091c3a] leading-tight">
            Your dates
          </h4>
        </div>

        <div
          role="radiogroup"
          aria-label="Trip type"
          className="inline-flex rounded-full border border-[#d4e4f7] bg-[#f4f8fc] p-1"
        >
          {(["return", "oneway"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={tripType === t}
              onClick={() => setTripType(t)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors duration-200 ${
                tripType === t
                  ? "bg-[#0066cc] text-white shadow-sm"
                  : "text-[#52647a] hover:text-[#091c3a]"
              }`}
            >
              {t === "return" ? "Return trip" : "One way"}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`mt-4 grid grid-cols-1 gap-3 ${
          tripType === "return" ? "sm:grid-cols-2" : ""
        }`}
      >
        {(tripType === "return"
          ? (["departure", "return"] as const)
          : (["departure"] as const)
        ).map((field) => {
          const value = field === "departure" ? departureDate : returnDate;
          const active = picker === field;
          return (
            <button
              key={field}
              type="button"
              onClick={() => openPicker(field)}
              aria-expanded={active}
              aria-controls="contact-calendar"
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-[background-color,border-color,box-shadow] duration-200 ${
                active
                  ? "border-[#0066cc] bg-white ring-4 ring-[#0066cc]/10"
                  : "border-[#c8dcf2] bg-[#f4f8fc] hover:border-[#0066cc]/60"
              }`}
            >
              <CalendarDays className="h-4 w-4 shrink-0 text-[#0066cc]" />
              <span className="min-w-0">
                <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
                  {field === "departure" ? "Departure" : "Return"}
                </span>
                <span
                  className={`mt-0.5 block text-[15px] tabular-nums ${
                    value
                      ? "font-bold text-[#091c3a]"
                      : "font-medium text-[#7c92ad]"
                  }`}
                >
                  {value ? formatReadableDate(value) : "Add date"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {picker && (
        <div
          id="contact-calendar"
          role="group"
          aria-label={
            picker === "departure"
              ? "Choose departure date"
              : "Choose return date"
          }
          onKeyDown={(e) => {
            if (e.key === "Escape") setPicker(null);
          }}
          onMouseLeave={() => setHoverIso(null)}
          className="mt-3 rounded-2xl border border-[#d4e4f7] bg-[#f8fbff] p-4 sm:p-5"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onShiftMonth(-1)}
              disabled={!canGoBack}
              aria-label="Previous month"
              className={circleNavClassName}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span
              aria-live="polite"
              className="text-center text-xs font-bold text-[#0f3f8a]"
            >
              {dateHint}
            </span>
            <button
              type="button"
              onClick={() => onShiftMonth(1)}
              aria-label="Next month"
              className={circleNavClassName}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {months.map((m, monthIdx) => (
              <div
                key={m.label}
                className={monthIdx === 1 ? "hidden md:block" : ""}
              >
                <p className="mb-2.5 text-center font-display text-sm font-extrabold text-[#091c3a]">
                  {m.label}
                </p>
                <div
                  aria-hidden="true"
                  className="grid grid-cols-7 gap-1 text-center text-[12px] font-bold text-[#52647a]"
                >
                  {WEEKDAYS.map((wd) => (
                    <div key={wd} className="py-1">
                      {wd}
                    </div>
                  ))}
                </div>
                <div className="mt-1 grid grid-cols-7 gap-1">
                  {m.cells.map((cell, idx) => {
                    if (!cell.iso) {
                      return <div key={`empty-${idx}`} />;
                    }
                    const isPast = Boolean(todayIso) && cell.iso < todayIso;
                    const isToday = cell.iso === todayIso;
                    const isStart = cell.iso === departureDate;
                    const isEnd = cell.iso === rangeEnd;
                    const inRange = Boolean(
                      departureDate &&
                        rangeEnd &&
                        cell.iso > departureDate &&
                        cell.iso < rangeEnd
                    );

                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        disabled={isPast}
                        aria-label={formatReadableDate(cell.iso)}
                        aria-pressed={isStart || cell.iso === returnDate}
                        onClick={() => pickDay(cell.iso)}
                        onMouseEnter={() => setHoverIso(cell.iso)}
                        className={`flex h-10 items-center justify-center rounded-lg text-[13px] font-semibold tabular-nums transition-colors duration-150 ${
                          isPast
                            ? "cursor-not-allowed text-[#b6c4d6]"
                            : isStart || isEnd
                            ? "bg-[#0066cc] font-extrabold text-white shadow-sm"
                            : inRange
                            ? "bg-[#dbeafe] text-[#0f3f8a]"
                            : `text-[#091c3a] hover:bg-[#e6f1ff] ${
                                isToday ? "ring-1 ring-inset ring-[#0066cc]/45" : ""
                              }`
                        }`}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#d4e4f7] pt-3">
            {departureDate ? (
              <button
                type="button"
                onClick={() => {
                  onUpdateFields({ departureDate: null, returnDate: null });
                  setPicker("departure");
                }}
                className="text-xs font-bold text-[#52647a] underline underline-offset-2 hover:text-[#091c3a]"
              >
                Clear dates
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => setPicker(null)}
              className="rounded-full bg-[#0066cc] px-4 py-1.5 text-xs font-bold text-white transition-[filter] duration-200 hover:brightness-110"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
