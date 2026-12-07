import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { VISA_COUNTRIES } from "@/visaData";

export const metadata: Metadata = {
  title: "Visa assistance | Euro Bangla Travels",
  description: "Documents, visa types and processing times by country, checked by our advisors before you apply.",
};

export default function VisaIndexPage() {
  return (
    <div className="mx-auto max-w-[920px] px-4 pb-28 pt-14 sm:px-6 sm:pt-20">
      <h1 className="font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#091c3a] sm:text-[44px]">
        Visa assistance
      </h1>
      <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-[#52647a]">
        Choose a country to see the documents you need. We check your file before you apply; the embassy makes the decision.
      </p>

      <ul className="mt-10 divide-y divide-[#e2ecf8] border-y border-[#e2ecf8]">
        {VISA_COUNTRIES.map((country) => (
          <li key={country.slug}>
            <Link
              href={`/visa/${country.slug}`}
              className="group flex items-center gap-4 py-5 transition-colors hover:bg-[#f4f8fc] sm:gap-5 sm:px-3"
            >
              <img
                src={`/assets/flags/${country.code}.svg`}
                alt=""
                className="h-8 w-12 shrink-0 rounded object-cover ring-1 ring-black/10"
              />
              <span className="min-w-0 flex-1 sm:grid sm:grid-cols-[1fr_1.4fr] sm:items-center sm:gap-6">
                <span className="block text-[18px] font-bold text-[#091c3a] group-hover:text-[#0066cc]">
                  {country.name}
                </span>
                <span className="block text-[15px] text-[#52647a]">{country.visaTypes}</span>
              </span>
              <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-[#7c92ad] group-hover:text-[#0066cc]" />
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[15px] text-[#52647a]">
        Country not listed?{" "}
        <a href="https://wa.me/33758803516" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0066cc] underline underline-offset-2">
          Ask us on WhatsApp
        </a>
        .
      </p>
    </div>
  );
}
