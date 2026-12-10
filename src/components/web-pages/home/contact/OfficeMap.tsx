"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { useCookieConsent } from "@/components/layout/CookieConsent";
import { ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from "@/config/contact";

const STREET = `${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`;
const HOURS = "Monday to Saturday, 8 AM – 5 PM";

function DirectionsButton() {
  return (
    <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-navy w-full">
      Get directions
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

/**
 * The office on Google Maps. Google Maps sets its own cookies, so the map loads only once
 * cookies are accepted or the visitor asks for it.
 */
function MapFrame({ className, placeholderClassName = "" }: { className: string; placeholderClassName?: string }) {
  const consent = useCookieConsent();
  const [requested, setRequested] = useState(false);
  const showMap = requested || consent === "accepted";

  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {showMap ? (
        <iframe
          src={MAPS_EMBED_URL}
          title={`Map: Euro Bangla Travel, ${STREET}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          // Taller than the frame and pulled up, so Google's own place card (with its review score)
          // falls outside; the Google logo and map credits along the bottom stay visible
          className="absolute inset-x-0 -top-[150px] h-[calc(100%+150px)] w-full border-0"
        />
      ) : consent === "pending" ? null : (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center ${placeholderClassName}`}
          style={{
            backgroundImage: "radial-gradient(var(--color-line-strong) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-panel">
            <MapPin aria-hidden="true" className="h-5 w-5" />
          </span>
          <button type="button" onClick={() => setRequested(true)} className="btn btn-sm btn-primary">
            Show map
          </button>
          <p className="max-w-[40ch] text-[14px] leading-snug text-muted">
            The map comes from Google Maps, which may set cookies.
          </p>
        </div>
      )}
    </div>
  );
}

/** Contact page: a wide map under the advisors card and the form, with the office card floating on it. */
export default function OfficeMap() {
  return (
    // Same corners and border as the form card, a lighter shadow so it stays below the form in weight
    <div className="relative mt-8 overflow-hidden rounded-3xl border border-line-strong bg-white shadow-card">
      <MapFrame className="h-[280px] sm:h-[340px] lg:h-[420px]" placeholderClassName="lg:pl-[400px]" />

      {/* The office card: floats on the map on desktop, sits under it on smaller screens */}
      <div className="border-t border-line p-6 lg:absolute lg:left-6 lg:top-6 lg:w-[340px] lg:rounded-2xl lg:border lg:border-line-strong lg:bg-white lg:shadow-panel">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-brand">
            <MapPin aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="type-h4 text-ink">Visit the agency</h2>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{STREET}</p>
          </div>
        </div>
        <p className="mt-4 flex items-center gap-2.5 border-t border-line pt-4 text-[15px] text-body">
          <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
          {HOURS}
        </p>
        <div className="mt-5">
          <DirectionsButton />
        </div>
      </div>
    </div>
  );
}

/** Home page: the map beside the form, as tall as the form, with the address and directions under it. */
export function OfficeMapCard({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-3xl border border-line-strong bg-white shadow-card ${className}`}>
      <MapFrame className="min-h-[280px] flex-1" />
      <div className="border-t border-line p-5">
        <div className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
          <p className="text-[15px] leading-snug">
            <span className="block font-semibold text-ink">{STREET}</span>
            <span className="text-muted">{HOURS}</span>
          </p>
        </div>
        <div className="mt-4">
          <DirectionsButton />
        </div>
      </div>
    </div>
  );
}
