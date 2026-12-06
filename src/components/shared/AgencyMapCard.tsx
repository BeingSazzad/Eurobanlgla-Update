"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { AgencyLocation } from "@/Mockdata";
import { useAppDispatch } from "@/redux/hooks";
import { openLegalModal } from "@/redux/slices/travelSlice";

interface AgencyMapCardProps {
  agency: AgencyLocation;
}

/** Live Google Maps embed of the agency, with a link out and the cookie notice under it. */
export default function AgencyMapCard({ agency }: AgencyMapCardProps) {
  const dispatch = useAppDispatch();

  return (
    <div>
      <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[#1558b0]/15 bg-[#eef5fc]">
        <iframe
          title={`Map of ${agency.cityTitle}`}
          src={agency.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <a
          href={agency.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#0066cc] transition-colors duration-200 hover:text-[#0f3f8a]"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <p className="text-[12px] text-[#52647a]">
          Map by Google Maps, which may set cookies.{" "}
          <button
            type="button"
            onClick={() => dispatch(openLegalModal("privacy-policy"))}
            className="font-semibold text-[#1558b0] underline underline-offset-2 hover:text-[#0066cc]"
          >
            Privacy policy
          </button>
        </p>
      </div>
    </div>
  );
}
