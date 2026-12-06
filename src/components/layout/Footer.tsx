"use client";

import React, { useState } from "react";
import { App as AntdApp } from "antd";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ACCREDITATIONS, ASSETS } from "@/Mockdata";
import { useAppDispatch } from "@/redux/hooks";
import { LegalDocKey, openLegalModal } from "@/redux/slices/travelSlice";

const SOCIAL_ICON_LINKS = [
  {
    label: "Follow Euro Bangla on Facebook",
    href: "https://facebook.com/EuroBanglaTravels",
    external: true,
    type: "facebook" as const,
  },
  {
    label: "Message on WhatsApp +33 7 58 80 35 16",
    href: "https://wa.me/33758803516",
    external: true,
    type: "whatsapp" as const,
  },
  {
    label: "Call Paris desk +33 9 60 41 94 87",
    href: "tel:+33960419487",
    external: false,
    type: "phone" as const,
  },
  {
    label: "Email eurobanglatravel@yahoo.com",
    href: "mailto:eurobanglatravel@yahoo.com",
    external: false,
    type: "mail" as const,
  },
];

const FOOTER_LEGAL_LINKS: { label: string; legal: LegalDocKey }[] = [
  { label: "Terms and conditions", legal: "terms-of-use" },
  { label: "Privacy Policy", legal: "privacy-policy" },
];

export default function Footer() {
  const dispatch = useAppDispatch();
  const { message } = AntdApp.useApp();

  const [quickContact, setQuickContact] = useState("");
  const [quickSent, setQuickSent] = useState(false);

  const [alertEmail, setAlertEmail] = useState("");
  const [alertSent, setAlertSent] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = quickContact.trim();
    if (!cleaned) {
      message.warning("Please enter your phone number, WhatsApp, or email.");
      return;
    }
    setQuickSent(true);
    setQuickContact("");
    message.success(
      "Fast callback request sent! Our Paris travel desk will contact you shortly."
    );
  };

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = alertEmail.trim();
    if (!cleaned || !cleaned.includes("@")) {
      message.warning("Please enter a valid email address.");
      return;
    }
    setAlertSent(true);
    setAlertEmail("");
    message.success("Subscribed to Euro Bangla fare alerts.");
  };

  return (
    <footer className="relative text-white">
      <div className="border-t-2 border-dashed border-[#93c5fd]/55 bg-[#f4f8fc] pt-10 sm:pt-12" />

      <div
        className="relative px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "linear-gradient(180deg, #f4f8fc 0%, #f4f8fc 50%, #050c1a 50%, #050c1a 100%)",
        }}
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[minmax(0,350px)_minmax(0,1fr)]">
            <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white/20 bg-[#0b2859] shadow-[0_24px_50px_-14px_rgba(5,12,26,0.42)]">
              <img
                src={ASSETS.parisAgencyPhoto}
                alt="Euro Bangla Travels Paris agency interior"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050c1a]/75 via-[#050c1a]/15 to-transparent"
              />
              <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#050c1a]/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <MapPin className="h-3 w-3 text-[#7dd3fc]" />
                <span>65 Rue Louis Blanc · Paris</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#0f3f8a] p-7 shadow-[0_24px_50px_-14px_rgba(29,78,216,0.48)] sm:p-9 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-white/12 sm:block"
              >
                <div className="absolute inset-7 rounded-full border border-dashed border-white/20" />
                <div className="absolute inset-16 rounded-full border border-white/12" />
              </div>

              <div className="relative z-10 max-w-[560px]">
                <h2 className="font-display text-[26px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[31px]">
                  Need Flights or Visa Help? Reply in 15 Minutes
                </h2>
                <p className="mt-2.5 max-w-[460px] text-[13.5px] leading-relaxed text-[#dbeafe] sm:text-[14px]">
                  Flying to Bangladesh, India, Sri Lanka, or West Africa? Leave
                  your phone, WhatsApp, or email and a Paris specialist will
                  reply with live fares.
                </p>

                <form
                  onSubmit={handleQuickSubmit}
                  className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center"
                >
                  <input
                    type="text"
                    value={quickContact}
                    onChange={(e) => {
                      setQuickContact(e.target.value);
                      if (quickSent) setQuickSent(false);
                    }}
                    aria-label="Phone number, WhatsApp or email"
                    placeholder="Enter your phone, WhatsApp or email"
                    className="h-11 flex-1 rounded-xl border border-white/20 bg-white/12 px-4 text-[13px] font-medium text-white placeholder:text-white/65 outline-none transition focus:border-white/55 focus:bg-white/18"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-5 text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#091c3a] shadow-sm transition hover:bg-[#eff6ff] sm:flex-none"
                    >
                      {quickSent ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#16a34a]" />
                          <span>Request sent</span>
                        </>
                      ) : (
                        <span>Get a fast reply</span>
                      )}
                    </button>
                    <button
                      type="submit"
                      aria-label="Submit fast callback request"
                      title="Get a fast reply"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#091c3a] shadow-sm transition hover:bg-[#eff6ff]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative overflow-hidden bg-[#050c1a] pb-8 pt-14 sm:pt-16"
        style={{
          backgroundImage:
            "radial-gradient(circle 680px at 18% 22%, rgba(21, 88, 176, 0.24), transparent 68%)",
        }}
      >
        <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.72fr_0.9fr_1.15fr] lg:gap-8">
            <div>
              <a href="#top" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-md ring-2 ring-white/20">
                  <img
                    src={ASSETS.logoFooter}
                    alt="Euro Bangla"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <span className="font-display text-[20px] font-extrabold tracking-tight text-white">
                  Euro <span className="text-[#7dd3fc]">Bangla</span>
                </span>
              </a>

              <p className="mt-4 max-w-[290px] text-[13px] leading-relaxed text-white/60">
                Licensed Paris air-ticketing &amp; ethnic travel specialist since
                2012. Negotiated fares to South Asia &amp; Sub-Saharan Africa
                with transparent rules and multilingual support.
              </p>

              <div className="mt-5 flex items-center gap-2">
                {SOCIAL_ICON_LINKS.map((item) => (
                  <a
                    key={item.type}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white/75 transition hover:border-[#3b82f6] hover:bg-[#2563eb] hover:text-white"
                  >
                    {item.type === "facebook" && (
                      <img
                        src="/assets/figma/0fb32a60-662b-46b7-910a-35edba56e70d.svg"
                        alt=""
                        className="h-3.5 w-3.5"
                      />
                    )}
                    {item.type === "whatsapp" && (
                      <MessageCircle className="h-4 w-4" />
                    )}
                    {item.type === "phone" && <Phone className="h-4 w-4" />}
                    {item.type === "mail" && <Mail className="h-4 w-4" />}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/45">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/75">
                <li>
                  <a href="#top" className="transition hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#destinations"
                    className="transition hover:text-white"
                  >
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#packages" className="transition hover:text-white">
                    Air Ticketing
                  </a>
                </li>
                <li>
                  <a href="#formalities" className="transition hover:text-white">
                    Formalities
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-white">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/45">
                Paris Agency
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/75">
                <li>
                  <a href="#agencies" className="transition hover:text-white">
                    65 Rue Louis Blanc, Paris
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+33960419487"
                    className="transition hover:text-white"
                  >
                    +33 9 60 41 94 87
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/33758803516"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    WhatsApp +33 7 58 80 35 16
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => dispatch(openLegalModal("terms-of-sale"))}
                    className="transition hover:text-white"
                  >
                    Terms of sale
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => dispatch(openLegalModal("legal-notice"))}
                    className="transition hover:text-white"
                  >
                    Legal notice
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/45">
                Subscribe to Fare Alerts
              </h3>

              <form
                onSubmit={handleAlertSubmit}
                className="mt-4 flex h-11 items-center rounded-full border border-white/12 bg-[#0b1526] pl-4 pr-1.5 transition focus-within:border-[#3b82f6]/60"
              >
                <input
                  type="email"
                  value={alertEmail}
                  onChange={(e) => {
                    setAlertEmail(e.target.value);
                    if (alertSent) setAlertSent(false);
                  }}
                  aria-label="Email address for fare alerts"
                  placeholder="Enter email"
                  className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to fare alerts"
                  title="Subscribe"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white transition hover:bg-[#1d4ed8]"
                >
                  {alertSent ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </button>
              </form>

              <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/40">
                Accreditations &amp; Guarantees
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {ACCREDITATIONS.map((item) => (
                  <div
                    key={item.name}
                    title={item.name}
                    className="flex h-8 items-center justify-center rounded-lg bg-white/95 px-2.5 shadow-sm"
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-5 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-10 select-none overflow-hidden text-center sm:mt-14"
          >
            <span
              className="block font-display text-[clamp(48px,11.8vw,152px)] font-extrabold leading-[0.88] tracking-[-0.035em]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(168, 200, 245, 0.36) 0%, rgba(140, 178, 232, 0.14) 60%, rgba(5, 12, 26, 0) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              EuroBangla
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/50 sm:flex-row">
            <p>
              © 2026 Euro Bangla Travels. All Rights Reserved. · Mon–Sat 8am–5pm
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => dispatch(openLegalModal(item.legal))}
                  className="underline-offset-4 transition hover:text-white hover:underline"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80 transition hover:bg-white hover:text-[#091c3a]"
              >
                <span>Top</span>
                <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
