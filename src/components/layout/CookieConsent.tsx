"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { useAppDispatch } from "@/redux/hooks";
import {
  grantGoogleMapsConsent,
  openLegalModal,
} from "@/redux/slices/travelSlice";

const STORAGE_KEY = "eb-cookie-consent";
const CHANGE_EVENT = "eb-cookie-consent-change";

// Same style for both choices: refusing must be as easy as accepting.
const BUTTON =
  "inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#0066cc] bg-white px-6 text-[15px] font-semibold text-[#0066cc] transition-colors duration-200 hover:bg-[#0066cc] hover:text-white sm:flex-none";

type Consent = "accepted" | "declined" | null;

function readConsent(): Consent {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/**
 * Cookie notice. Accept and Decline carry equal weight (CNIL guidance for French sites).
 * Rendered only in the browser: the server snapshot reports "decided", so no banner
 * flashes during hydration.
 */
export default function CookieConsent() {
  const dispatch = useAppDispatch();
  const consent = useSyncExternalStore<Consent | "pending">(
    subscribe,
    readConsent,
    () => "pending"
  );

  // Accepting cookies also covers the Google Maps embed on the agency card.
  useEffect(() => {
    if (consent === "accepted") dispatch(grantGoogleMapsConsent("paris"));
  }, [consent, dispatch]);

  const choose = (value: Exclude<Consent, null>) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage blocked: the banner closes for this page view only.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  const open = consent === null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-6 sm:bottom-6"
        >
          <div className="mx-auto flex max-w-[960px] flex-col gap-4 rounded-2xl border border-[#1558b0]/14 bg-white p-5 text-[#091c3a] shadow-panel sm:flex-row sm:items-center sm:gap-6 sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0066cc]/10 text-[#0066cc]">
                <Cookie className="h-4 w-4" />
              </span>
              <p className="text-[14px] leading-relaxed text-[#334155]">
                We use cookies to run this site and, with your consent, to load
                Google Maps. Read our{" "}
                <button
                  type="button"
                  onClick={() => dispatch(openLegalModal("privacy-policy"))}
                  className="font-semibold text-[#0066cc] underline underline-offset-2 hover:text-[#0f3f8a]"
                >
                  privacy policy
                </button>
                .
              </p>
            </div>

            <div className="flex shrink-0 gap-2.5 sm:ml-auto">
              <button
                type="button"
                onClick={() => choose("declined")}
                className={BUTTON}
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className={BUTTON}
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
