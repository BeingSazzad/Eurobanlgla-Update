"use client";

import { PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import { useState } from "react";
import { Check, ChevronDown, Download, FileUp, Info, Landmark, MessageCircle, Phone, SearchCheck } from "lucide-react";
import VisaChecklistPrint from "./VisaChecklistPrint";
import StepRow from "@/components/ui/StepRow";
import {
  BASE_DOCUMENTS,
  OCCUPATIONS,
  PURPOSES,
  type VisaCountry,
} from "@/data/visa";

const SUMMARY =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#091c3a] [&::-webkit-details-marker]:hidden";
const H2 = "font-display text-[24px] font-bold text-[#091c3a]";

/**
 * One question drives the whole page: why you are going decides the visa,
 * the documents, the summary panel and how to apply.
 */
export default function VisaApplication({ country }: { country: VisaCountry }) {
  const merged = !country.separateFamilyVisa;
  const purposes = PURPOSES.filter(
    (p) => country.routes[p.route] && !(merged && p.route === "family")
  );
  const [purposeId, setPurposeId] = useState(purposes[0].id);
  const purpose = purposes.find((p) => p.id === purposeId)!;
  const route = country.routes[purpose.route]!;
  const documents = [...new Set([...BASE_DOCUMENTS, ...purpose.items, ...route.extras])];

  // Same visa, a few more papers: listed under the checklist instead of behind another choice.
  const family = country.routes.family;
  const showFamily = merged && purpose.route === "visit";
  const familyDocuments = showFamily
    ? [...PURPOSES.find((p) => p.route === "family")!.items, ...family.extras].filter(
        (item) => !documents.includes(item)
      )
    : [];

  const facts = [
    ["Visa type", route.visa],
    ["Stay", route.stay],
  ];
  // "GBP 135 for 6 months" shows as a big price with its condition underneath
  const [, fee, feeNote] =
    route.governmentFee.match(/^(.*?),? ((?:plus|for) .*)$/) ?? ["", route.governmentFee, ""];
  const steps = [
    { icon: FileUp, title: "Send your documents", text: "Share clear scans on WhatsApp or bring them to our office." },
    { icon: SearchCheck, title: "We review and quote", text: "We tell you what is missing and what our help costs." },
    { icon: Landmark, title: "We file it with you", text: "We fill in the form and book your appointment. The embassy decides." },
  ];
  const enquiry = encodeURIComponent(`Hello, I need help with a ${route.visa} for ${country.name}.`);

  // The browser's print window saves the checklist as a PDF; the page title becomes the file name
  const downloadChecklist = () => {
    const title = document.title;
    document.title = `Euro Bangla - ${country.name} visa checklist - ${purpose.label}`;
    window.addEventListener("afterprint", () => (document.title = title), { once: true });
    window.print();
  };

  return (
    <>
      <fieldset className="mt-10">
        <legend className="text-[15px] font-semibold text-[#091c3a]">Why are you going?</legend>
        {/* Native radios, so arrow keys work without extra code */}
        <div className="seg mt-3 flex-wrap">
          {purposes.map((option) => (
            <label
              key={option.id}
              data-active={purposeId === option.id}
              className="seg-item"
            >
              <input
                type="radio"
                name="purpose"
                checked={purposeId === option.id}
                onChange={() => setPurposeId(option.id)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div
        className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20"
      >
        {/* Summary and actions: after the checklist on mobile, pinned beside it on desktop */}
        <aside className="rounded-2xl border border-[#d4e4f7] bg-white p-6 order-2 lg:sticky lg:top-[100px]">
          <p className="text-[14px] text-[#52647a]">Government fee</p>
          <p className="mt-1 font-display text-[28px] font-bold leading-tight text-[#091c3a]">{fee}</p>
          {feeNote && <p className="mt-1 text-[14px] leading-snug text-[#52647a]">{feeNote}</p>}
          <dl className="mt-5 divide-y divide-[#e2ecf8] border-y border-[#e2ecf8]">
            {facts.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-[14px] text-[#52647a]">{term}</dt>
                <dd className="text-right text-[15px] font-semibold leading-snug text-[#091c3a]">{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={`${WHATSAPP_URL}?text=${enquiry}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 btn btn-primary w-full"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Send documents on WhatsApp
          </a>
          <a
            href={PHONE_HREF}
            className="mt-2 flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-semibold text-[#0066cc] hover:underline"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            Or call {PHONE}
          </a>
        </aside>

        <div className="order-1 min-w-0 space-y-14">
          <section>
            <h2 className={H2}>Documents you need</h2>
            {route.notice && (
              <p role="note" className="mt-5 flex gap-3 text-[15px] leading-relaxed text-[#334155]">
                <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0066cc]" />
                {route.notice}
              </p>
            )}
            <ul className="mt-4 divide-y divide-[#e2ecf8] border-b border-[#e2ecf8]">
              {documents.map((item) => (
                <li key={item} className="flex items-start gap-3.5 py-3.5">
                  <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0066cc]" />
                  <span className="text-[16px] leading-relaxed text-[#1f3350]">{item}</span>
                </li>
              ))}
            </ul>
            {familyDocuments.length > 0 && (
              <details className="group mt-6 border-b border-[#e2ecf8] pb-4">
                <summary className={SUMMARY}>
                  Visiting family? Add these
                  <ChevronDown aria-hidden="true" className="h-5 w-5 text-[#52647a] transition-transform group-open:rotate-180" />
                </summary>
                {family.notice && family.notice !== route.notice && (
                  <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">{family.notice}</p>
                )}
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[#1f3350]">
                  {familyDocuments.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            )}

            {/* Work proof is shown for everyone at once, so there is nothing else to choose */}
            {purpose.route !== "student" && (
              <details className="group border-b border-[#e2ecf8] py-4">
                <summary className={SUMMARY}>
                  Proof of what you do
                  <ChevronDown aria-hidden="true" className="h-5 w-5 text-[#52647a] transition-transform group-open:rotate-180" />
                </summary>
                <dl className="mt-3 space-y-2.5 text-[15px] leading-relaxed">
                  {OCCUPATIONS.map((o) => (
                    <div key={o.id} className="sm:flex sm:gap-4">
                      <dt className="shrink-0 font-semibold text-[#091c3a] sm:w-[130px]">{o.label}</dt>
                      <dd className="text-[#52647a]">{o.proof}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
            <button type="button" onClick={downloadChecklist} className="mt-6 btn btn-outline w-full sm:w-auto">
              <Download aria-hidden="true" className="h-4 w-4" />
              Download checklist (PDF)
            </button>
            <p className="mt-6 text-[14px] leading-relaxed text-[#52647a]">
              Fees and times checked in December 2026 and can change. We confirm them with you before you apply.
            </p>
          </section>

        </div>
      </div>

      {/* Full width under the checklist: three steps side by side */}
      <section className="mt-20 border-t border-[#e2ecf8] pt-14">
        <h2 className={`${H2} text-center`}>How it works</h2>
        <p className="mt-2 text-center text-[16px] text-[#52647a]">From your first message to your appointment.</p>
        <div className="mt-12">
          <StepRow steps={steps} />
        </div>
      </section>

      <VisaChecklistPrint
        country={country.name}
        purpose={purpose.label}
        route={route}
        documents={documents}
        familyDocuments={familyDocuments}
        showWorkProof={purpose.route !== "student"}
      />
    </>
  );
}
