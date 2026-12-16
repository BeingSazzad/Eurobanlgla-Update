"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "eb-cookie-consent";
const CHANGE_EVENT = "eb-cookie-consent-change";

// Same style for both choices: refusing must be as easy as accepting.
const BUTTON =
  "btn btn-sm btn-outline flex-1 sm:flex-none";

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

/** The visitor's cookie choice; "pending" on the server and during hydration. */
export function useCookieConsent() {
  return useSyncExternalStore<Consent | "pending">(subscribe, readConsent, () => "pending");
}

/**
 * Cookie notice. Accept and Decline carry equal weight (CNIL guidance for French sites).
 * Rendered only in the browser: the server snapshot reports "decided", so no banner
 * flashes during hydration.
 */
export default function CookieConsent() {
  const consent = useCookieConsent();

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
          className="bg-white lg:fixed lg:inset-x-6 lg:bottom-6 lg:z-50 lg:bg-transparent"
        >
          <div className="mx-auto flex max-w-[960px] flex-col gap-2 border-b border-line-strong bg-white px-4 py-3 text-ink lg:rounded-2xl lg:border lg:py-5 lg:shadow-panel sm:flex-row sm:items-center sm:gap-6 sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Cookie className="h-4 w-4" />
              </span>
              <p className="text-sm leading-snug text-body">
                We use cookies to remember your choices. See our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-brand underline underline-offset-2 hover:text-navy-mid"
                >
                  privacy policy
                </Link>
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
