"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PILGRIMAGE_PLANS, PILGRIMAGE_TYPES } from "@/data/hajj";
import { smallPhoto } from "@/lib/photos";

type PilgrimageType = (typeof PILGRIMAGE_TYPES)[number]["type"];

const typeFromHash = (): PilgrimageType | null => {
  const hash = window.location.hash.slice(1);
  return hash === "hajj" ? "Hajj" : hash === "umrah" ? "Umrah" : null;
};

/** One list at a time: Umrah or Hajj. The header links (#umrah, #hajj) pick the tab. */
export default function PackageTabs() {
  const [active, setActive] = useState<PilgrimageType>("Umrah");

  useEffect(() => {
    const sync = () => {
      const next = typeFromHash();
      if (next) setActive(next);
    };
    sync();
    // Router navigations use pushState, which fires no event, so announce it ourselves
    const { pushState, replaceState } = window.history;
    const announce = () => queueMicrotask(sync);
    window.history.pushState = function (...args) {
      pushState.apply(this, args);
      announce();
    };
    window.history.replaceState = function (...args) {
      replaceState.apply(this, args);
      announce();
    };
    window.addEventListener("hashchange", sync);
    return () => {
      window.history.pushState = pushState;
      window.history.replaceState = replaceState;
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const current = PILGRIMAGE_TYPES.find((t) => t.type === active) ?? PILGRIMAGE_TYPES[0];

  return (
    <div id="programmes" className="scroll-mt-[100px] pt-12 lg:pt-16">
      <span id="umrah" className="block scroll-mt-[100px]" />
      <span id="hajj" className="block scroll-mt-[100px]" />

      <div role="tablist" aria-label="Pilgrimage type" className="seg mx-auto flex w-fit">
        {PILGRIMAGE_TYPES.map(({ type }) => (
          <button
            key={type}
            type="button"
            role="tab"
            aria-selected={active === type}
            onClick={() => setActive(type)}
            data-active={active === type}
            className="seg-item min-w-[130px] px-8"
          >
            {type}
          </button>
        ))}
      </div>

      <p className="mt-5 text-center text-[16px] text-muted">{current.about}</p>

      {/* Both lists are rendered so search engines see every package link; the inactive one is hidden. */}
      {PILGRIMAGE_TYPES.map(({ type }) => (
        <div
          // Remounts when shown, so the new list fades in and the switch is easy to follow
          key={`${type}-${active === type}`}
          role="tabpanel"
          aria-label={type}
          hidden={active !== type}
          className="mt-10 motion-safe:animate-[fade-in_200ms_ease-out]"
        >
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILGRIMAGE_PLANS.filter((plan) => plan.type === type).map((plan) => (
              <li key={plan.slug}>
                <Link
                  href={`/hajj-umrah/${plan.slug}`}
                  className="group card-link flex h-full flex-col overflow-hidden rounded-3xl border border-line-strong bg-white"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden skeleton-dark">
                    <img
                      src={smallPhoto(plan.image.src)}
                      alt={plan.image.alt}
                      loading="lazy"
                      className="card-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1.5 text-[14px] font-bold text-navy shadow-sm sm:text-[13px]">
                      {plan.duration}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="font-display text-[24px] font-bold leading-tight text-navy">{plan.name}</span>
                    <span className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{plan.summary}</span>
                    <span className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <strong className="whitespace-nowrap text-[22px] font-bold leading-tight text-navy">
                        {plan.price}
                        <span className="ml-1 text-[14px] font-medium text-muted">/ person</span>
                      </strong>
                      <span className="btn btn-sm btn-navy group-hover:bg-brand">
                        View details
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
