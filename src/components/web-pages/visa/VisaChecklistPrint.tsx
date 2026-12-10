"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ADDRESS, EMAIL, PHONE, WHATSAPP } from "@/config/contact";
import { OCCUPATIONS, type VisaRoute } from "@/data/visa";

const H2 = "mt-6 break-after-avoid text-[15px] font-bold text-[#0b2859]";

interface Props {
  country: string;
  purpose: string;
  route: VisaRoute;
  documents: string[];
  familyDocuments: string[];
  showWorkProof: boolean;
}

/** One document per line with an empty box, so it can be ticked off on paper. */
function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-2">
      {items.map((item) => (
        <li key={item} className="flex break-inside-avoid gap-3 border-b border-[#e2ecf8] py-2">
          <span className="mt-[3px] h-3 w-3 shrink-0 rounded-[2px] border border-[#0b2859]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * The paper version of a visa checklist. Hidden on screen; when printing (or saving as PDF)
 * it is the only thing on the page, see `.print-sheet` in globals.css.
 */
export default function VisaChecklistPrint({
  country,
  purpose,
  route,
  documents,
  familyDocuments,
  showWorkProof,
}: Props) {
  // The portal needs document.body, which only exists in the browser
  const inBrowser = useSyncExternalStore(() => () => {}, () => true, () => false);
  if (!inBrowser) return null;

  return createPortal(
    <div className="print-sheet text-[12.5px] leading-relaxed text-[#091c3a]">
      <div className="flex items-center justify-between gap-6 border-b-2 border-[#0066cc] pb-3">
        <div className="flex items-center gap-3">
          <img src="/assets/brand/euro-bangla-logo.png" alt="" className="h-16 w-auto" />
          <span className="text-[20px] font-bold text-[#0b2859]">Euro Bangla Travel</span>
        </div>
        <div className="text-right text-[11px] leading-[1.6] text-[#334155]">
          <div>WhatsApp: {WHATSAPP}</div>
          <div>Phone: {PHONE}</div>
          <div>{EMAIL}</div>
          <div>
            {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city}
          </div>
        </div>
      </div>

      <h1 className="mt-5 text-[22px] font-bold leading-tight text-[#0b2859]">{country} visa checklist</h1>
      <p className="text-[#52647a]">For: {purpose}</p>

      <dl className="mt-4 grid grid-cols-3 gap-4">
        {[
          ["Visa type", route.visa],
          ["Stay", route.stay],
          ["Government fee", route.governmentFee],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-[11px] text-[#52647a]">{term}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      {route.notice && <p className="mt-4 border-l-[3px] border-[#0066cc] pl-3">{route.notice}</p>}

      <h2 className={H2}>Documents you need</h2>
      <Checklist items={documents} />

      {familyDocuments.length > 0 && (
        <>
          <h2 className={H2}>Visiting family? Add these</h2>
          <Checklist items={familyDocuments} />
        </>
      )}

      {showWorkProof && (
        <>
          <h2 className={H2}>Proof of what you do</h2>
          <Checklist items={OCCUPATIONS.map((o) => `${o.label}: ${o.proof}`)} />
        </>
      )}

      <h2 className={H2}>How to apply</h2>
      <p className="mt-2">{route.apply}</p>

      <p className="mt-6 text-[11px] text-[#52647a]">
        Fees and times checked in December 2026 and can change. We confirm them with you before you apply. The
        embassy makes the decision.
      </p>
    </div>,
    document.body
  );
}
