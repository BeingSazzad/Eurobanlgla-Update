"use client";

import React from "react";
import {
  ArrowUp,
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
  { label: "Legal notice", legal: "legal-notice" },
  { label: "Privacy policy", legal: "privacy-policy" },
  { label: "Terms and conditions", legal: "terms-of-use" },
];

export default function Footer() {
  const dispatch = useAppDispatch();


  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  return (
    <footer className="relative text-white">
      <div
        className="relative overflow-hidden bg-[#050c1a] pb-8 pt-6 sm:pt-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 55% at 18% 30%, rgba(21, 88, 176, 0.30) 0%, rgba(11, 40, 89, 0.14) 48%, transparent 74%)",
        }}
      >
        {/* Curved horizon transitions #f4f8fc seamlessly into the dark navy footer without a flat seam */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-[155px] w-full sm:h-[190px]"
        >
          <path
            d="M0,0 L1440,0 L1440,96 C1000,158 440,56 0,122 Z"
            fill="#f4f8fc"
          />
          <path
            d="M0,122 C440,56 1000,158 1440,96"
            fill="none"
            stroke="rgba(56, 189, 248, 0.24)"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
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
              <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#050c1a]/70 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur-sm">
                <MapPin className="h-3 w-3 text-[#7dd3fc]" />
                <span>65 Rue Louis Blanc · Paris</span>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-2xl border border-white/20 p-7 shadow-[0_24px_50px_-14px_rgba(9,28,58,0.52),inset_0_1px_0_rgba(255,255,255,0.22)] sm:p-9 lg:p-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle 340px at 88% 20%, rgba(125, 211, 252, 0.28), transparent 72%), linear-gradient(128deg, #0b2d6b 0%, #0f469e 42%, #0066cc 78%, #1d7ae8 100%)",
              }}
            >
              {/* Faded aviation dot grid & concentric rings masking cleanly toward text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255, 255, 255, 0.28) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                  maskImage:
                    "radial-gradient(ellipse 68% 90% at 88% 48%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 50%, transparent 82%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 90% at 88% 48%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 50%, transparent 82%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-white/15 sm:block"
                style={{
                  maskImage:
                    "linear-gradient(225deg, rgba(0,0,0,0.9) 10%, transparent 78%)",
                  WebkitMaskImage:
                    "linear-gradient(225deg, rgba(0,0,0,0.9) 10%, transparent 78%)",
                }}
              >
                <div className="absolute inset-7 rounded-full border border-dashed border-white/25" />
                <div className="absolute inset-16 rounded-full border border-white/15" />
              </div>

              <div className="relative z-10 max-w-[560px]">
                <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[32px]">
                  Talk to an advisor
                </h2>
                <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#dbeafe]">
                  Call or WhatsApp for a live fare. Monday to Saturday, 8am to
                  5pm.
                </p>

                {/* Direct channels: one tap to call or chat, nothing to type */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href="tel:+33960419487"
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white px-5 text-[15px] font-semibold text-[#091c3a] shadow-sm transition-[filter] duration-200 hover:brightness-95"
                  >
                    <Phone className="h-4 w-4 text-[#0066cc]" />
                    <span>Call</span>
                    <span className="tabular-nums">+33 9 60 41 94 87</span>
                  </a>
                  <a
                    href="https://wa.me/33758803516"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/35 bg-white/10 px-5 text-[15px] font-semibold text-white transition-[background-color,border-color] duration-200 hover:border-white/60 hover:bg-white/16"
                  >
                    <MessageCircle className="h-4 w-4 text-[#4ade80]" />
                    <span>WhatsApp</span>
                    <span className="tabular-nums">+33 7 58 80 35 16</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-14 max-w-[1304px] px-4 sm:mt-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.65fr_0.78fr_1.15fr] lg:gap-8">
            <div>
              <a href="#top" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-md ring-2 ring-white/20">
                  <img
                    src={ASSETS.logoFooter}
                    alt="Euro Bangla"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <span className="font-display text-[20px] font-bold tracking-tight text-white">
                  Euro <span className="text-[#7dd3fc]">Bangla</span>
                </span>
              </a>

              <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-white/65">
                Euro Bangla Travels helps you book flights, Hajj &amp; Umrah,
                tours, hotels, bus tickets and visa support with trusted service.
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors duration-200 hover:border-[#3b82f6] hover:bg-[#2563eb] hover:text-white"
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
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Explore
              </h3>
              <ul className="mt-3 space-y-1 text-[14px] font-medium text-white/75">
                <li>
                  <a href="#top" className="inline-block py-1.5 transition-colors duration-200 hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#destinations"
                    className="inline-block py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#packages" className="inline-block py-1.5 transition-colors duration-200 hover:text-white">
                    Air ticketing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="inline-block py-1.5 transition-colors duration-200 hover:text-white">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Legal
              </h3>
              <ul className="mt-3 space-y-1 text-[14px] font-medium text-white/75">
                {FOOTER_LEGAL_LINKS.map((item) => (
                  <li key={item.legal}>
                    <button
                      type="button"
                      onClick={() => dispatch(openLegalModal(item.legal))}
                      className="py-1.5 text-left transition-colors duration-200 hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Paris Agency
              </h3>
              <ul className="mt-3 space-y-1 text-[14px] font-medium text-white/80">
                <li>
                  <a
                    href="#agencies"
                    className="flex items-start gap-2.5 py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                    <span>65 Rue Louis Blanc, 75010 Paris</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+33960419487"
                    className="flex items-center gap-2.5 py-1.5 tabular-nums transition-colors duration-200 hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7dd3fc]" />
                    <span>+33 9 60 41 94 87</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/33758803516"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 py-1.5 tabular-nums transition-colors duration-200 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#4ade80]" />
                    <span>+33 7 58 80 35 16 (WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:eurobanglatravel@yahoo.com"
                    className="flex items-center gap-2.5 py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#7dd3fc]" />
                    <span className="truncate">eurobanglatravel@yahoo.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Accreditations &amp; Guarantees
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
              {ACCREDITATIONS.map((item) => (
                <div
                  key={item.name}
                  title={item.name}
                  className="flex h-9 w-[124px] items-center justify-center rounded-lg bg-white/95 px-2.5 shadow-sm"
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

          <div
            aria-hidden="true"
            className="mt-10 select-none overflow-hidden text-center sm:mt-14"
          >
            <span
              className="block font-display text-[clamp(48px,11.8vw,152px)] font-bold leading-[0.88] tracking-[-0.035em]"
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
            <div className="space-y-1 text-center sm:text-left">
              <p>© 2026 Euro Bangla Travels. All rights reserved.</p>
              <p>
                Padma river photo:{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Boats_are_on_Padma_river.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-white"
                >
                  Pantho Reja
                </a>
                , CC BY-SA 4.0
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 text-[13px] font-semibold text-white/80 transition-colors duration-200 hover:bg-white hover:text-[#091c3a]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
