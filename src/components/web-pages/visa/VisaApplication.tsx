"use client";

import { useState } from "react";
import { Check, Info, MessageCircle, Phone } from "lucide-react";
import {
  BASE_DOCUMENTS,
  OCCUPATIONS,
  PURPOSES,
  type VisaCountry,
} from "@/visaData";

const H2 = "font-display text-[24px] font-bold text-[#091c3a]";

/**
 * One question drives the whole page: why you are going decides the visa,
 * the documents, the summary panel and how to apply.
 */
export default function VisaApplication({ country }: { country: VisaCountry }) {
  const merged = !country.separateFamilyVisa;
  const purposes = PURPOSES.filter(
    (p) => country.routes[p.route] && !(merged && p.route === "family")
  ).map((p) => (merged && p.route === "visit" ? { ...p, label: "Visit (tourist or family)" } : p));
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
    ["Processing time", route.processingTime],
    ["Stay", route.stay],
    ["Government fee", route.governmentFee],
    ["Our fee", "Quoted after file review"],
  ];
  const steps = [
    { title: "Send your documents", text: "Share clear scans on WhatsApp or bring them to our office." },
    { title: "We review and quote", text: "We tell you what is missing and what our help costs." },
    { title: "You apply", text: route.apply },
    { title: "The embassy decides", text: "Approval and timing are in the mission’s hands." },
  ];
  const enquiry = encodeURIComponent(`Hello, I need help with a ${route.visa} for ${country.name}.`);

  return (
    <>
      <fieldset className="mt-10">
        <legend className="text-[15px] font-semibold text-[#091c3a]">Why are you going?</legend>
        {/* Native radios, so arrow keys work without extra code */}
        <div className="mt-2.5 inline-flex flex-wrap gap-1 rounded-xl bg-[#f4f8fc] p-1">
          {purposes.map((option) => (
            <label
              key={option.id}
              className="flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-6 text-[15px] font-semibold text-[#52647a] transition-colors hover:text-[#091c3a] has-checked:bg-white has-checked:text-[#0066cc] has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#0066cc]"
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
        className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16"
      >
        {/* Summary and actions: first on mobile, pinned beside the checklist on desktop */}
        <aside className="rounded-2xl border border-[#d4e4f7] bg-[#f4f8fc] p-6 lg:sticky lg:top-[100px] lg:order-2">
          <dl className="divide-y divide-[#d4e4f7] border-b border-[#d4e4f7]">
            {facts.map(([term, value]) => (
              <div key={term} className="py-3 first:pt-0">
                <dt className="text-[13px] text-[#52647a]">{term}</dt>
                <dd className="text-[15px] font-semibold leading-snug text-[#091c3a]">{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={`https://wa.me/33758803516?text=${enquiry}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0066cc] px-4 text-[15px] font-semibold text-white hover:brightness-110"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Send documents on WhatsApp
          </a>
          <a
            href="tel:+33960419487"
            className="mt-2 flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-semibold text-[#0066cc] hover:underline"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            Or call +33 9 60 41 94 87
          </a>
        </aside>

        <div className="min-w-0 space-y-14 lg:order-1">
          <section>
            <h2 className={H2}>Documents you need</h2>
            {route.notice && (
              <p role="note" className="mt-5 flex gap-3 border-l-4 border-[#e0a832] pl-4 text-[15px] leading-relaxed text-[#5c4208]">
                <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b7791f]" />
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
              <>
                <h3 className="mt-8 text-[17px] font-bold text-[#091c3a]">Visiting family? Add these</h3>
                {family.notice && family.notice !== route.notice && (
                  <p className="mt-2 text-[15px] leading-relaxed text-[#5c4208]">{family.notice}</p>
                )}
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[#1f3350]">
                  {familyDocuments.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Work proof is shown for everyone at once, so there is nothing else to choose */}
            {purpose.route !== "student" && (
              <>
                <h3 className="mt-8 text-[17px] font-bold text-[#091c3a]">Plus proof of what you do</h3>
                <dl className="mt-3 space-y-2.5 text-[15px] leading-relaxed">
                  {OCCUPATIONS.map((o) => (
                    <div key={o.id} className="sm:flex sm:gap-4">
                      <dt className="shrink-0 font-semibold text-[#091c3a] sm:w-[130px]">{o.label}</dt>
                      <dd className="text-[#52647a]">{o.proof}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            <p className="mt-5 text-[14px] leading-relaxed text-[#52647a]">
              Fees and times checked in December 2026 and can change. We confirm them with you before you apply.
            </p>
          </section>

          <section>
            <h2 className={H2}>How it works</h2>
            <ol className="mt-5 space-y-5">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf3fd] text-[14px] font-bold text-[#0066cc]">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-[16px] font-bold text-[#091c3a]">{step.title}</span>
                    <span className="block text-[15px] leading-relaxed text-[#52647a]">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
