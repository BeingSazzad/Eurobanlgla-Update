"use client";

import Link from "next/link";
import React from "react";
import { Select, App as AntdApp } from "antd";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { TRAVEL_DESTINATION_OPTIONS } from "@/components/shared/routeOptions";
import ContactAdvisorsCard from "./contact/ContactAdvisorsCard";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  resetContactSubmission,
  submitContactStart,
  submitContactSuccess,
  updateContactField,
} from "@/redux/slices/travelSlice";

const LABEL =
  "mb-1.5 block text-[14px] sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#334155]";
const INPUT =
  "h-[46px] w-full rounded-xl border border-[#c8dcf2] bg-[#f4f8fc] px-3.5 text-[15px] text-[#091c3a] placeholder:text-[#7c92ad] outline-none transition-[background-color,border-color,box-shadow] duration-200 focus:border-[#0066cc] focus:bg-white focus:ring-4 focus:ring-[#0066cc]/10";

export default function ContactSection({ heading }: { heading?: "h1" }) {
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
        `Request ${refCode} sent. We will reply within 24 hours.`
      );
    }, 450);
  };

  return (
    <section
      id="contact"
      className="relative bg-white section-y"
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          heading={heading}
          eyebrow="Contact"
          icon={MessageSquare}
          title={heading ? "Contact us" : "Send us a message"}
          subtitle="Flights, Hajj and Umrah, or a visa: tell us what you need. We reply within 24 business hours."
        />

        <div className={`mt-14 grid grid-cols-1 gap-8 ${heading ? "items-start" : "items-stretch"} lg:grid-cols-[minmax(0,375px)_minmax(0,1fr)] xl:grid-cols-[403px_minmax(0,1fr)]`}>
          {/* The contact page lists every channel; on the home page a photo is enough beside the form */}
          {heading ? (
            <ContactAdvisorsCard />
          ) : (
            <img
              src="/assets/photos/services/contact-plane.jpg"
              alt="A plane flying over the Eiffel Tower, the Statue of Liberty and the Leaning Tower of Pisa"
              loading="lazy"
              className="hidden h-full w-full rounded-3xl object-cover lg:block"
            />
          )}

          <div>
            <div className="rounded-3xl border border-[#1558b0]/16 bg-white p-6 text-[#091c3a] shadow-panel sm:p-9">
              {form.status === "submitted" ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50 p-7 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h3 className="mt-4 font-display text-[24px] font-bold leading-tight text-[#091c3a]">
                    Thank you, {form.fullName}!
                  </h3>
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
                    className="mt-6 btn btn-primary"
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
                        placeholder="Your full name"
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
                    <p className="text-[14px] sm:text-[12.5px] leading-relaxed text-[#52647a]">
                      We only use your details to reply to your request.{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-semibold text-[#0066cc] underline underline-offset-2 hover:text-[#0f3f8a]"
                      >
                        Privacy policy
                      </Link>
                      .
                    </p>

                    <button
                      type="submit"
                      disabled={form.status === "submitting"}
                      className="btn btn-primary w-full shrink-0 sm:w-auto"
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
