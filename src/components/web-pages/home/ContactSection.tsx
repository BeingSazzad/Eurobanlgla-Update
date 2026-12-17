"use client";

import Link from "next/link";
import React from "react";
import { Select, App as AntdApp } from "antd";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Lock, MessageSquare } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { TRAVEL_DESTINATION_OPTIONS } from "@/components/shared/routeOptions";
import ContactAdvisorsCard from "./contact/ContactAdvisorsCard";
import OfficeMap from "./contact/OfficeMap";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  resetContactSubmission,
  submitContactStart,
  submitContactSuccess,
  updateContactField,
} from "@/redux/slices/travelSlice";

// Shared form styles (globals.css): the same label and field as the quote form in the hero
const LABEL = "type-label mb-1.5 block text-body";
const INPUT = "field";

export default function ContactSection({ heading }: { heading?: "h1" }) {
  const dispatch = useAppDispatch();
  const form = useAppSelector((s) => s.travel.contactForm);
  const { message } = AntdApp.useApp();
  // When the form is replaced by the thank-you panel, focus moves to its heading so keyboard and
  // screen reader users land on the confirmation instead of on nothing.
  // Only right after sending, never when the page opens on a stored "submitted" state.
  const doneHeading = React.useRef<HTMLHeadingElement>(null);
  const lastStatus = React.useRef(form.status);
  React.useEffect(() => {
    if (lastStatus.current === "submitting" && form.status === "submitted") doneHeading.current?.focus();
    lastStatus.current = form.status;
  }, [form.status]);

  // Arriving from the hero quote card ("Use the contact form"): the request is already written in the message
  React.useEffect(() => {
    const trip = new URLSearchParams(window.location.search).get("trip");
    if (trip) dispatch(updateContactField({ message: trip }));
  }, [dispatch]);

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
    }, 450);
  };

  return (
    <section
      id="contact"
      // As its own page (h1) it opens with the shared page-top gap; on the home page it is a normal section
      className={`relative bg-white ${heading ? "page-top pb-14 lg:pb-24" : "section-y"}`}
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
          {/* Every channel beside the form, on both pages; on the home page it moves under the form on phones */}
          <ContactAdvisorsCard className={heading ? undefined : "order-last lg:order-none"} />

          <div>
            <div className="rounded-3xl border border-line-strong bg-white p-6 text-ink shadow-panel sm:p-9">
              {form.status === "submitted" ? (
                <div
                  role="status"
                  className="rounded-2xl border border-brand/25 bg-tint p-7 text-center motion-safe:animate-[fade-in_300ms_ease-out]"
                >
                  <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-brand" />
                  <h3
                    ref={doneHeading}
                    tabIndex={-1}
                    className="type-h3 mt-4 font-display text-ink outline-none"
                  >
                    Thank you, {form.fullName}!
                  </h3>
                  <p className="mx-auto mt-2 max-w-[46ch] text-[14px] leading-relaxed text-body">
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
                <form onSubmit={handleSubmit} className="space-y-5 [&_input::placeholder]:text-[14px] [&_textarea::placeholder]:text-[14px] [&_.ant-select-selection-placeholder]:text-[14px]">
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
                        placeholder="Enter your phone number"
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
                        placeholder="e.g. Bangladesh, India, Canada"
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
                      placeholder="Tell us how we can help, including travel dates and number of travellers if known."
                      value={form.message}
                      onChange={(e) =>
                        dispatch(
                          updateContactField({ message: e.target.value })
                        )
                      }
                      className="field block py-3"
                    />
                  </div>

                  {/* The button, then the privacy line right beside it: it is read at the moment of sending */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5">
                    <button
                      type="submit"
                      disabled={form.status === "submitting"}
                      aria-busy={form.status === "submitting"}
                      className="btn btn-primary w-full shrink-0 sm:w-auto"
                    >
                      {form.status === "submitting" ? (
                        <>
                          <LoaderCircle aria-hidden="true" className="h-4 w-4 motion-safe:animate-spin" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <p className="flex items-start gap-2 text-[14px] leading-snug text-muted sm:text-[13px]">
                      <Lock aria-hidden="true" className="mt-px h-4 w-4 shrink-0 text-muted" />
                      <span>
                        We use your details to reply. {" "}
                        <Link
                          href="/privacy-policy"
                          className="whitespace-nowrap font-semibold text-brand underline underline-offset-2 hover:text-navy-mid"
                        >
                          Privacy policy
                        </Link>
                      </span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Contact page only: where the office is, last in the order after the channels and the form */}
        {heading && <OfficeMap />}
      </div>
    </section>
  );
}
