"use client";

import React from "react";
import { Select, App as AntdApp } from "antd";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { TRAVEL_DESTINATION_OPTIONS } from "@/components/shared/routeOptions";
import ContactAdvisorsCard from "./contact/ContactAdvisorsCard";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  openLegalModal,
  resetContactSubmission,
  submitContactStart,
  submitContactSuccess,
  updateContactField,
} from "@/redux/slices/travelSlice";

const LABEL =
  "mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#334155]";
const INPUT =
  "h-[46px] w-full rounded-xl border border-[#c8dcf2] bg-[#f4f8fc] px-3.5 text-[15px] text-[#091c3a] placeholder:text-[#7c92ad] outline-none transition-[background-color,border-color,box-shadow] duration-200 focus:border-[#0066cc] focus:bg-white focus:ring-4 focus:ring-[#0066cc]/10";

export default function ContactSection() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((s) => s.travel.contactForm);
  const { message } = AntdApp.useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
      message.warning("Please enter your name, phone number, and email.");
      return;
    }
    dispatch(submitContactStart());
    setTimeout(() => {
      const refCode = `EB-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      dispatch(submitContactSuccess(refCode));
      message.success(
        `Request ${refCode} sent. Our Paris desk will reply within 24 hours.`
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
          icon={MessageSquare}
          title="Get a flight quote"
          subtitle="Send your contact details and destination. A Paris advisor will reply within 24 business hours."
          watermark="Contact"
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,375px)_minmax(0,1fr)] xl:grid-cols-[403px_minmax(0,1fr)]">
          <ContactAdvisorsCard />

          <div>
            <div className="rounded-3xl border border-[#1558b0]/16 bg-white p-6 text-[#091c3a] shadow-panel sm:p-9">
              {form.status === "submitted" ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50 p-7 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h4 className="mt-4 font-display text-[24px] font-bold leading-tight text-[#091c3a]">
                    Thank you, {form.fullName}!
                  </h4>
                  <p className="mx-auto mt-2 max-w-[46ch] text-[15px] leading-relaxed text-[#334155]">
                    Your request (<strong>{form.submittedRef}</strong>)
                    {form.to ? (
                      <>
                        {" "}
                        for <strong>{form.to}</strong>
                      </>
                    ) : null}{" "}
                    has been received. An advisor will reply within 24 business
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => dispatch(resetContactSubmission())}
                    className="mt-6 inline-flex min-h-[46px] items-center rounded-md bg-[#0066cc] px-6 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                        placeholder="Nadia Rahman"
                        value={form.fullName}
                        onChange={(e) =>
                          dispatch(
                            updateContactField({ fullName: e.target.value })
                          )
                        }
                        className={INPUT}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={LABEL}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        placeholder="+33 6 12 34 56 78"
                        value={form.phone}
                        onChange={(e) =>
                          dispatch(
                            updateContactField({ phone: e.target.value })
                          )
                        }
                        className={`${INPUT} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                          dispatch(
                            updateContactField({ email: e.target.value })
                          )
                        }
                        className={INPUT}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-to" className={LABEL}>
                        Destination (optional)
                      </label>
                      <Select
                        id="contact-to"
                        showSearch
                        allowClear
                        optionFilterProp="value"
                        placeholder="e.g. Bangladesh, India, Senegal"
                        value={form.to || undefined}
                        onChange={(val) =>
                          dispatch(updateContactField({ to: val ?? "" }))
                        }
                        size="large"
                        className="w-full"
                        options={TRAVEL_DESTINATION_OPTIONS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={LABEL}>
                      Your message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Preferred travel dates, number of travellers, luggage, or visa questions…"
                      value={form.message}
                      onChange={(e) =>
                        dispatch(
                          updateContactField({ message: e.target.value })
                        )
                      }
                      className="block w-full rounded-xl border border-[#c8dcf2] bg-[#f4f8fc] p-3.5 text-[15px] text-[#091c3a] placeholder:text-[#7c92ad] outline-none transition-[background-color,border-color,box-shadow] duration-200 focus:border-[#0066cc] focus:bg-white focus:ring-4 focus:ring-[#0066cc]/10"
                    />
                  </div>

                  <div className="flex flex-col-reverse gap-4 border-t border-[#d4e4f7] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12.5px] leading-relaxed text-[#52647a]">
                      We only use your details to reply to your request.{" "}
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(openLegalModal("privacy-policy"))
                        }
                        className="font-semibold text-[#0066cc] underline underline-offset-2 hover:text-[#0f3f8a]"
                      >
                        Privacy policy
                      </button>
                      .
                    </p>

                    <button
                      type="submit"
                      disabled={form.status === "submitting"}
                      className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-md bg-[#0066cc] px-7 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110 disabled:opacity-60 sm:w-auto"
                    >
                      {form.status === "submitting" ? (
                        <span>Sending…</span>
                      ) : (
                        <>
                          <span>Send message</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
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
