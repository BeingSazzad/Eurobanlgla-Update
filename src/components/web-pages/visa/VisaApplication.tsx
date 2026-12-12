"use client";

import { PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import { useState, type ReactNode } from "react";
import { Check, ChevronDown, Info, MessageCircle, Phone } from "lucide-react";
import DownloadCard from "@/components/ui/DownloadCard";
import { OCCUPATIONS, checklistFor, purposesFor, type VisaCountry } from "@/data/visa";

const SUMMARY =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden";
const H2 = "type-h3 font-display text-ink";

/**
 * One question drives the whole page: why you are going decides the visa,
 * the documents, the summary panel and how to apply.
 */
export default function VisaApplication({
  country,
  children,
}: {
  country: VisaCountry;
  /** Extra sections for the main column, under the documents (e.g. how it works). */
  children?: ReactNode;
}) {
  const purposes = purposesFor(country);
  const [purposeId, setPurposeId] = useState(purposes[0].id);
  const purpose = purposes.find((p) => p.id === purposeId)!;
  const { route, documents, familyDocuments, showWorkProof } = checklistFor(country, purpose);
  const family = country.routes.family;

  const facts = [
    ["Visa type", route.visa],
    ["Stay", route.stay],
  ];
  // Fees change often, so the visitor asks and we answer with today's figure
  // The purpose goes in too: one visa can serve several purposes (e.g. Australia's visitor visa 600)
  const enquiry = encodeURIComponent(
    `Hello, I need a visa for ${country.name} (${purpose.label.toLowerCase()}, ${route.visa}). What is the fee?`
  );

  return (
    <>
      <fieldset>
        <legend className="sr-only">Why are you going?</legend>
        {/* Native radios, so arrow keys work without extra code; same underline tabs as the gallery */}
        {/* Scrolls sideways on narrow phones, with no scrollbar; the 1px tab overlap must not make it scroll down */}
        <div
          className="flex gap-8 overflow-x-auto border-b border-line sm:gap-10"
          style={{ overflowY: "hidden", scrollbarWidth: "none" }}
        >
          {purposes.map((option) => (
            <label
              key={option.id}
              // Shared underline tab (globals.css); the checked radio inside marks the active one
              className="tab"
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
        {/* Side column: summary and actions, then the checklist download */}
        <div className="order-2 space-y-6">
          <aside className="rounded-2xl border border-line-strong bg-white p-6">
            <p className="type-h4 font-display text-ink">Ask us for the fee</p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">
              Send us a message and we reply with the embassy fee and our price.
            </p>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {facts.map(([term, value]) => (
                <div key={term} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="shrink-0 text-[14px] text-muted">{term}</dt>
                  <dd className="text-right text-[15px] font-semibold leading-snug text-ink">{value}</dd>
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
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-semibold text-brand hover:underline"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              Or call {PHONE}
            </a>
          </aside>

          <DownloadCard
            title="Your checklist"
            href={`/visa/${country.slug}/checklist/${purpose.id}`}
            name={`${purpose.label} visa documents`}
            meta={`${country.name} · PDF`}
          />
        </div>

        <div className="order-1 min-w-0 space-y-14">
          <section>
            <h2 className={H2}>Documents you need</h2>
            {route.notice && (
              <p role="note" className="mt-5 flex gap-3 text-[15px] leading-relaxed text-body">
                <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {route.notice}
              </p>
            )}
            <ul className="mt-4 divide-y divide-line border-b border-line">
              {documents.map((item) => (
                <li key={item} className="flex items-start gap-3.5 py-3.5">
                  <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="text-[16px] leading-relaxed text-body">{item}</span>
                </li>
              ))}
            </ul>
            {familyDocuments.length > 0 && (
              <details className="group mt-6 border-b border-line pb-4">
                <summary className={SUMMARY}>
                  Visiting family? Add these
                  <ChevronDown aria-hidden="true" className="h-5 w-5 text-muted transition-transform group-open:rotate-180" />
                </summary>
                {family.notice && family.notice !== route.notice && (
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{family.notice}</p>
                )}
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-body">
                  {familyDocuments.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            )}

            {/* Work proof is shown for everyone at once, so there is nothing else to choose */}
            {showWorkProof && (
              <details className="group border-b border-line py-4">
                <summary className={SUMMARY}>
                  Proof of what you do
                  <ChevronDown aria-hidden="true" className="h-5 w-5 text-muted transition-transform group-open:rotate-180" />
                </summary>
                <dl className="mt-3 space-y-2.5 text-[15px] leading-relaxed">
                  {OCCUPATIONS.map((o) => (
                    <div key={o.id} className="sm:flex sm:gap-4">
                      <dt className="shrink-0 font-semibold text-ink sm:w-[130px]">{o.label}</dt>
                      <dd className="text-muted">{o.proof}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
            <p className="mt-6 text-[14px] leading-relaxed text-muted">
              Checked in December 2026. Rules can change; we confirm them with you before you apply.
            </p>
          </section>
          {children}
        </div>
      </div>
    </>
  );
}
