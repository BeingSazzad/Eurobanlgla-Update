"use client";

import { useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import { DOCUMENT_GROUPS } from "@/visaData";

/** Applicant tabs over a document list, so people see only what applies to them. */
export default function DocumentChecklist() {
  const [active, setActive] = useState(0);
  const group = DOCUMENT_GROUPS[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + DOCUMENT_GROUPS.length) % DOCUMENT_GROUPS.length;
    setActive(next);
    document.getElementById(`tab-${DOCUMENT_GROUPS[next].id}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="I am applying as"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-1 rounded-xl bg-[#f4f8fc] p-1 sm:grid-cols-4"
      >
        {DOCUMENT_GROUPS.map((g, i) => (
          <button
            key={g.id}
            id={`tab-${g.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="document-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-[44px] rounded-lg px-3 text-[15px] font-semibold transition-colors ${
              i === active ? "bg-white text-[#0066cc] shadow-sm" : "text-[#52647a] hover:text-[#091c3a]"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div id="document-panel" role="tabpanel" aria-labelledby={`tab-${group.id}`}>
        <ul className="mt-2 divide-y divide-[#e2ecf8] border-b border-[#e2ecf8]">
          {group.items.map((item) => (
            <li key={item} className="flex items-start gap-3.5 py-3.5">
              <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0066cc]" />
              <span className="text-[16px] leading-relaxed text-[#1f3350]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
