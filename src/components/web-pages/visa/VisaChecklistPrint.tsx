"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ADDRESS, EMAIL, PHONE, WHATSAPP } from "@/config/contact";
import { OCCUPATIONS, type VisaRoute } from "@/data/visa";

const H2 = "mt-6 break-after-avoid text-[15px] font-bold text-navy";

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
        <li key={item} className="flex break-inside-avoid gap-3 border-b border-line py-2">
          <span className="mt-[3px] h-3 w-3 shrink-0 rounded-[2px] border border-navy" />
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
    <div className="print-sheet text-[12.5px] leading-relaxed text-ink">
      <div className="flex items-center justify-between gap-6 border-b-2 border-brand pb-3">
        <div className="flex items-center gap-3">
          <img src="/assets/brand/euro-bangla-logo.png" alt="" className="h-16 w-auto" />
          <span className="text-[20px] font-bold text-navy">Euro Bangla Travel</span>
        </div>
        <div className="text-right text-[11px] leading-[1.6] text-body">
          <div>WhatsApp: {WHATSAPP}</div>
          <div>Phone: {PHONE}</div>
          <div>{EMAIL}</div>
          <div>
            {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city}
          </div>
        </div>
      </div>

      <p className="mt-5 text-[22px] font-bold leading-tight text-navy">{country} visa checklist</p>
      <p className="text-muted">For: {purpose}</p>

      <dl className="mt-4 grid grid-cols-2 gap-4">
        {[
          ["Visa type", route.visa],
          ["Stay", route.stay],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-[11px] text-muted">{term}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      {route.notice && <p className="mt-4 border-l-[3px] border-brand pl-3">{route.notice}</p>}

      <p className={H2}>Documents you need</p>
      <Checklist items={documents} />

      {familyDocuments.length > 0 && (
        <>
          <p className={H2}>Visiting family? Add these</p>
          <Checklist items={familyDocuments} />
        </>
      )}

      {showWorkProof && (
        <>
          <p className={H2}>Proof of what you do</p>
          <Checklist items={OCCUPATIONS.map((o) => `${o.label}: ${o.proof}`)} />
        </>
      )}

      <p className="mt-6 text-[11px] text-muted">
        Checked in December 2026. Rules can change; we confirm them with you before you apply. The
        embassy makes the decision.
      </p>
    </div>,
    document.body
  );
}
