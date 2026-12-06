"use client";

import React from "react";
import { ArrowUpRight, Info, MapPinned } from "lucide-react";
import { AgencyLocation } from "@/Mockdata";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  grantGoogleMapsConsent,
  openLegalModal,
} from "@/redux/slices/travelSlice";

interface AgencyMapCardProps {
  agency: AgencyLocation;
}

export default function AgencyMapCard({ agency }: AgencyMapCardProps) {
  const dispatch = useAppDispatch();
  const consentGranted = useAppSelector(
    (state) => state.travel.googleMapsConsent[agency.id]
  );

  const isParis = agency.id === "paris";

  return (
    <div className="relative h-[260px] w-full overflow-hidden rounded-3xl border border-[#1558b0]/15 bg-[#eef5fc] shadow-card">
      {consentGranted ? (
        <iframe
          title={`${agency.cityTitle} Map`}
          src={agency.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      ) : (
        <div className="relative h-full w-full overflow-hidden select-none">
          {/* Illustrated Figma Vector Metro Street Map */}
          <img
            src="/assets/figma/f2991270-800b-4b63-9e9e-ce56449e473e.svg"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <img
            src="/assets/figma/2e3ec1b4-75ba-4315-9ef4-81f797191c17.svg"
            alt=""
            className="pointer-events-none absolute -left-[6%] -top-[6%] h-[114%] w-[114%] max-w-none object-cover opacity-90"
          />
          <img
            src="/assets/figma/04e987e5-7e78-498d-adf2-52289bbe2da5.svg"
            alt=""
            className="pointer-events-none absolute bottom-[22%] left-[4%] w-[86%] opacity-85"
          />

          {/* Station label pill */}
          <div className="absolute left-[36%] top-[28%] flex items-center gap-2 rounded-lg border border-[#1558b0]/20 bg-white/95 px-3 py-1.5 shadow-sm">
            <img
              src={
                isParis
                  ? "/assets/figma/b259db11-44cd-4091-b7a4-22a8f5e1a616.svg"
                  : "/assets/figma/94481448-04c6-43eb-9112-b8ca0402192a.svg"
              }
              alt=""
              className="hidden"
            />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0066cc]" />
            <span className="text-[13px] font-bold text-[#0f3f8a]">
              {agency.stationName}
            </span>
          </div>

          {/* Pulsing agency pin marker */}
          <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
            
            <div className="relative flex h-12 w-12 items-center justify-center">
              <img
                src="/assets/figma/17c55972-729d-42b9-82ff-82d698377566.svg"
                alt={`${agency.cityTitle} location pin`}
                className="h-12 w-12 drop-shadow-card"
              />
              <img
                src="/assets/figma/85033474-55a8-4fcb-b0a0-1bdcbc34228b.svg"
                alt=""
                className="absolute top-[11px] h-3.5 w-3.5"
              />
            </div>
          </div>

          {/* Cookie / Google Maps notice strip matching Figma */}
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1558b0]/15 bg-white/92 px-3 py-2 text-[11px] text-[#52647a] shadow-sm backdrop-blur-sm">
            <span className="flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#0066cc]" />
              <span>
                Map powered by Google Maps (may use cookies).{" "}
                <button
                  type="button"
                  onClick={() => dispatch(openLegalModal("privacy-policy"))}
                  className="font-semibold text-[#1558b0] underline underline-offset-2 hover:text-[#0066cc]"
                >
                  Privacy policy
                </button>
              </span>
            </span>
            <button
              type="button"
              onClick={() => dispatch(grantGoogleMapsConsent(agency.id))}
              className="inline-flex items-center gap-1 rounded-full bg-[#1558b0]/10 px-2.5 py-1 text-[11px] font-bold text-[#0f3f8a] transition hover:bg-[#1558b0] hover:text-white"
            >
              <MapPinned className="h-3 w-3" />
              Load map
            </button>
          </div>
        </div>
      )}

      {/* Top-right Open in Google Maps pill */}
      <a
        href={agency.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#1558b0]/18 bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0f3f8a] shadow-md backdrop-blur-sm transition hover:bg-[#0f3f8a] hover:text-white"
      >
        <span>Open in Google Maps</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
