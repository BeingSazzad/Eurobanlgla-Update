"use client";

import React, { useState } from "react";
import { Select, App as AntdApp } from "antd";
import {
  ArrowUpDown,
  Baby,
  CheckCircle2,
  Clock,
  Info,
  Minus,
  Plus,
  Send,
  User,
  Users,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  AIRPORT_SELECT_OPTIONS,
  DESTINATION_SELECT_OPTIONS,
} from "@/components/shared/routeOptions";
import ContactAdvisorsCard from "./contact/ContactAdvisorsCard";
import DualMonthDatePicker from "./contact/DualMonthDatePicker";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  adjustContactPassenger,
  openLegalModal,
  passengerMax,
  resetContactSubmission,
  setCalendarView,
  shiftCalendarMonth,
  submitContactStart,
  submitContactSuccess,
  swapContactRoute,
  updateContactField,
} from "@/redux/slices/travelSlice";

const LABEL =
  "mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#334155]";
const INPUT =
  "h-[44px] w-full rounded-xl border border-[#c8dcf2] bg-[#f4f8fc] px-3.5 text-base text-[#091c3a] placeholder:text-[#7c92ad] outline-none transition-[background-color,border-color,box-shadow] duration-200 focus:border-[#0066cc] focus:bg-white focus:ring-4 focus:ring-[#0066cc]/10";
const CIRCLE_ICON_BTN =
  "flex h-9 w-9 items-center justify-center rounded-full border border-[#c8dcf2] bg-white text-[#0f3f8a] transition-colors duration-200 hover:border-[#0066cc] hover:bg-[#0066cc] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#c8dcf2] disabled:hover:bg-white disabled:hover:text-[#0f3f8a]";

function StepHeading({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0066cc] text-xs font-extrabold text-white tabular-nums">
        {n}
      </span>
      <h4 className="font-display text-[18px] font-bold text-[#091c3a] leading-tight">
        {title}
      </h4>
    </div>
  );
}

export default function ContactSection() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((s) => s.travel.contactForm);
  const { message } = AntdApp.useApp();
  const [swapRotated, setSwapRotated] = useState(false);

  const handleSwap = () => {
    if (!form.to) return;
    setSwapRotated((p) => !p);
    dispatch(swapContactRoute());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
      message.warning("Please fill in your name, phone number and email.");
      return;
    }
    dispatch(submitContactStart());
    setTimeout(() => {
      const refCode = `EB-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      dispatch(submitContactSuccess(refCode));
      message.success(
        `Quote request sent (${refCode}). An advisor will reply within 24 business hours.`
      );
    }, 450);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#f4f8fc] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Contact us"
          subtitle="Speak directly with our Paris advisors or send your itinerary below for a tailored flight quote."
          watermark="Contact"
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,375px)_minmax(0,1fr)] xl:grid-cols-[403px_minmax(0,1fr)]">
          <ContactAdvisorsCard />

          <div>
            <div className="rounded-3xl border border-[#1558b0]/16 bg-white p-6 text-[#091c3a] shadow-panel sm:p-9">
              <div className="border-b border-[#d4e4f7] pb-6">
                <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
                  Request form
                </span>
                <h3 className="mt-1.5 font-display text-[28px] font-bold leading-tight text-[#091c3a]">
                  Tell us about your trip
                </h3>
                <p className="mt-2 text-[14px] text-[#52647a]">
                  All fields marked * are required. Reply within 24 business
                  hours.
                </p>
              </div>

              {form.status === "submitted" ? (
                <div className="my-8 rounded-3xl border border-emerald-500/30 bg-emerald-50 p-7 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h4 className="mt-4 font-display text-[24px] font-bold text-[#091c3a] leading-tight">
                    Thank you, {form.fullName}!
                  </h4>
                  <p className="mt-2 text-sm text-[#334155]">
                    Your flight request (<strong>{form.submittedRef}</strong>) for{" "}
                    <strong>
                      {form.from} → {form.to || "to be confirmed"}
                    </strong>{" "}
                    has been recorded. A Euro Bangla advisor will reply within 24
                    business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => dispatch(resetContactSubmission())}
                    className="mt-6 rounded-full bg-[#0066cc] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0f3f8a]"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-8">
                  <div>
                    <StepHeading n={1} title="Your trip" />

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-end">
                      <div>
                        <label htmlFor="contact-from" className={LABEL}>
                          From
                        </label>
                        <Select
                          id="contact-from"
                          showSearch
                          value={form.from}
                          onChange={(val) =>
                            dispatch(updateContactField({ from: val }))
                          }
                          size="large"
                          className="w-full"
                          options={AIRPORT_SELECT_OPTIONS}
                        />
                      </div>

                      <div className="flex justify-center pb-0.5">
                        <button
                          type="button"
                          onClick={handleSwap}
                          disabled={!form.to}
                          aria-label="Swap departure and arrival"
                          title={form.to ? "Swap" : "Choose a destination first"}
                          className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#c8dcf2] bg-[#f0f7ff] text-[#0f3f8a] transition-[background-color,border-color] duration-200 hover:border-[#0066cc] hover:bg-[#e6f1ff] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#c8dcf2] disabled:hover:bg-[#f0f7ff]"
                        >
                          <ArrowUpDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              swapRotated ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <div>
                        <label htmlFor="contact-to" className={LABEL}>
                          To
                        </label>
                        <Select
                          id="contact-to"
                          showSearch
                          optionFilterProp="value"
                          placeholder="Choose your destination…"
                          value={form.to || undefined}
                          onChange={(val) =>
                            dispatch(updateContactField({ to: val }))
                          }
                          size="large"
                          className="w-full"
                          options={DESTINATION_SELECT_OPTIONS}
                        />
                      </div>
                    </div>
                  </div>

                  <DualMonthDatePicker
                    tripType={form.tripType}
                    departureDate={form.departureDate}
                    returnDate={form.returnDate}
                    calendarYear={form.calendarYear}
                    calendarMonth={form.calendarMonth}
                    circleNavClassName={CIRCLE_ICON_BTN}
                    onUpdateFields={(patch) => dispatch(updateContactField(patch))}
                    onSetCalendarView={(view) => dispatch(setCalendarView(view))}
                    onShiftMonth={(delta) => dispatch(shiftCalendarMonth(delta))}
                  />

                  <div>
                    <StepHeading n={3} title="Travellers" />

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          key: "adults" as const,
                          label: "Adults",
                          sub: "12 years and older",
                          min: 1,
                          Icon: User,
                        },
                        {
                          key: "children" as const,
                          label: "Children",
                          sub: "2 to 11 years",
                          min: 0,
                          Icon: Users,
                        },
                        {
                          key: "infants" as const,
                          label: "Infants",
                          sub: "under 2, one per adult",
                          min: 0,
                          Icon: Baby,
                        },
                      ].map(({ key, label, sub, min, Icon }) => (
                        <div
                          key={key}
                          className="flex items-center justify-between rounded-2xl border border-[#d4e4f7] bg-[#f4f8fc] px-4 py-3"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-[#0066cc]" />
                            <div>
                              <span className="block text-sm font-bold text-[#091c3a]">
                                {label}
                              </span>
                              <span className="block text-[12px] text-[#52647a]">
                                {sub}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Fewer ${label.toLowerCase()}`}
                              disabled={form[key] <= min}
                              onClick={() =>
                                dispatch(
                                  adjustContactPassenger({ type: key, delta: -1 })
                                )
                              }
                              className={CIRCLE_ICON_BTN}
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-[20px] text-center text-base font-extrabold text-[#091c3a] tabular-nums"
                            >
                              {form[key]}
                            </span>
                            <button
                              type="button"
                              aria-label={`More ${label.toLowerCase()}`}
                              disabled={form[key] >= passengerMax(form, key)}
                              onClick={() =>
                                dispatch(
                                  adjustContactPassenger({ type: key, delta: 1 })
                                )
                              }
                              className={CIRCLE_ICON_BTN}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-3 flex items-center gap-2 text-xs text-[#52647a]">
                      <Info className="h-3.5 w-3.5 shrink-0 text-[#0066cc]" />
                      <span>
                        Up to 9 travellers per request. Age counts on the return
                        date.
                      </span>
                    </p>
                  </div>

                  <div>
                    <StepHeading n={4} title="Your details" />

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label htmlFor="contact-name" className={LABEL}>
                          Full name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="John Smith"
                          value={form.fullName}
                          onChange={(e) =>
                            dispatch(updateContactField({ fullName: e.target.value }))
                          }
                          className={INPUT}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className={LABEL}>
                          Phone *
                        </label>
                        <input
                          id="contact-phone"
                          name="tel"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          required
                          placeholder="06 12 34 56 78"
                          value={form.phone}
                          onChange={(e) =>
                            dispatch(updateContactField({ phone: e.target.value }))
                          }
                          className={`${INPUT} tabular-nums`}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className={LABEL}>
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          required
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) =>
                            dispatch(updateContactField({ email: e.target.value }))
                          }
                          className={INPUT}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-3">
                      <StepHeading n={5} title="Your message" />
                      <span className="text-xs font-semibold text-[#52647a]">
                        Optional
                      </span>
                    </div>

                    <label htmlFor="contact-message" className="sr-only">
                      Your message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Preferred airline, flexible dates, visa, Umrah…"
                      value={form.message}
                      onChange={(e) =>
                        dispatch(updateContactField({ message: e.target.value }))
                      }
                      className="mt-4 w-full rounded-2xl border border-[#c8dcf2] bg-[#f4f8fc] p-4 text-base text-[#091c3a] placeholder:text-[#7c92ad] outline-none transition-[background-color,border-color,box-shadow] duration-200 focus:border-[#0066cc] focus:bg-white focus:ring-4 focus:ring-[#0066cc]/10"
                    />

                    <p className="mt-3 text-xs text-[#52647a]">
                      By submitting this form, I accept Euro Bangla’s{" "}
                      <button
                        type="button"
                        onClick={() => dispatch(openLegalModal("privacy-policy"))}
                        className="font-bold text-[#0066cc] underline underline-offset-2 hover:text-[#0f3f8a]"
                      >
                        privacy policy
                      </button>
                      .
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d4e4f7] pt-6">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#334155]">
                        <Clock className="h-4 w-4 text-[#0066cc]" />
                        <span>Reply within 24 business hours</span>
                      </div>

                      <button
                        type="submit"
                        disabled={form.status === "submitting"}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#0066cc] px-7 py-3 text-[15px] font-bold text-white shadow-card transition-[filter] duration-200 hover:brightness-110 disabled:opacity-60 sm:w-auto sm:min-w-[230px]"
                      >
                        {form.status === "submitting" ? (
                          <span>Sending…</span>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Send my request</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
