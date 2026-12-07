"use client";

import { Modal } from "antd";
import { ArrowUpRight, Calendar, Clock, MapPin, Plane, X } from "lucide-react";
import { COUNTRIES, DESTINATIONS } from "@/Mockdata";
import CountryFlag from "@/components/ui/CountryFlag";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  applyDestinationToContact,
  openDestinationModal,
} from "@/redux/slices/travelSlice";

export default function DestinationGuideModal() {
  const dispatch = useAppDispatch();
  const activeSlug = useAppSelector(
    (state) => state.travel.activeDestinationSlug
  );
  // Destinations first; the hero still opens guides from the older country list.
  const destination = DESTINATIONS.find((c) => c.slug === activeSlug);
  const legacy = COUNTRIES.find((c) => c.slug === activeSlug);
  const country = destination ?? legacy ?? null;

  const handleRequestQuote = () => {
    if (!country) return;
    dispatch(applyDestinationToContact(country.name));
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Modal
      open={Boolean(country)}
      onCancel={() => dispatch(openDestinationModal(null))}
      footer={null}
      width={680}
      centered
      destroyOnHidden
      closeIcon={
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#091c3a] shadow-card">
          <X className="h-5 w-5" aria-hidden="true" />
        </span>
      }
      styles={{ close: { top: 12, insetInlineEnd: 12, width: 36, height: 36 } }}
      aria-label={country ? `${country.name} travel guide` : "Travel guide"}
    >
      {country && (
        <div>
          <div className="relative h-64 w-full overflow-hidden">
            <img
              src={country.image}
              alt={`${country.name} destination`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/90 via-[#061329]/30 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[14px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#e0f2fe] backdrop-blur-md">
                  {country.region}
                </span>
                <div className="mt-2.5 flex items-center gap-3">
                  <CountryFlag
                    flag={destination?.flag}
                    flagIndex={legacy?.flagIndex}
                    size="lg"
                  />
                  <h3 className="font-display text-[28px] font-bold text-white leading-tight">
                    {country.name}
                  </h3>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#7dd3fc]">
                  {country.tagline}
                </p>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[14px] sm:text-xs font-semibold text-white backdrop-blur-sm">
                <MapPin className="mr-1 inline h-3.5 w-3.5 text-[#38bdf8]" />
                {country.capital}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-7">
            <p className="text-[15px] leading-relaxed text-[#334155]">
              {country.description}
            </p>

            <div
              className={`mt-5 grid grid-cols-1 gap-3 ${
                legacy ? "sm:grid-cols-3" : ""
              }`}
            >
              <div className="rounded-2xl border border-[#1558b0]/15 bg-[#f0f7ff] p-3.5">
                <div className="flex items-center gap-2 text-[14px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
                  <Plane className="h-3.5 w-3.5" />
                  Main airport
                </div>
                <div className="mt-1 text-sm font-bold text-[#091c3a]">
                  {country.airportCode}
                </div>
              </div>
              {legacy && (
                <>
                  <div className="rounded-2xl border border-[#1558b0]/15 bg-[#f0f7ff] p-3.5">
                    <div className="flex items-center gap-2 text-[14px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
                      <Clock className="h-3.5 w-3.5" />
                      From Paris
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#091c3a]">
                      {legacy.flightDuration}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#1558b0]/15 bg-[#f0f7ff] p-3.5">
                    <div className="flex items-center gap-2 text-[14px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
                      <Calendar className="h-3.5 w-3.5" />
                      Best period
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#091c3a]">
                      {legacy.bestSeason}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="mt-5">
              <h4 className="text-[14px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#52647a]">
                {destination ? "What we arrange" : "Highlights & must-sees"}
              </h4>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {country.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl bg-[#f4f8fc] px-3.5 py-2.5 text-[14px] sm:text-[13px] font-medium text-[#091c3a]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066cc]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1558b0]/12 pt-5">
              <p className="text-[14px] sm:text-xs text-[#52647a]">
                One advisor handles your flight, visit and visa file.
              </p>
              <button
                type="button"
                onClick={handleRequestQuote}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0066cc] px-6 text-[15px] font-semibold text-white shadow-lg transition-[filter] duration-200 hover:brightness-110"
              >
                <span>Request a flight quote to {country.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
