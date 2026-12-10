import { WHATSAPP_URL } from "@/config/contact";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import CountryGrid from "@/components/web-pages/visa/CountryGrid";
import { CalendarCheck, ListChecks, MessageCircle, SearchCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Visa assistance",
  description: "Visa help for Australia, Canada, the UK, the USA, Germany, Switzerland and Qatar. See the documents you need; we check your file before you apply.",
};

/** What the agency does for a file; the decision stays with the embassy. */
const HELP = [
  {
    icon: ListChecks,
    title: "Only the papers you need",
    text: "Your list depends on why you travel and what you do for work. We leave out what does not apply to you.",
  },
  {
    icon: SearchCheck,
    title: "Every page checked",
    text: "We match names, dates and bank balances to the embassy rules, and tell you what is missing before you pay a fee.",
  },
  {
    icon: CalendarCheck,
    title: "Forms and appointments",
    text: "We help you fill in the online form, book the VFS or embassy slot, and know what to bring on the day.",
  },
  {
    icon: MessageCircle,
    title: "Ask before you send",
    text: "Not sure about a document? Send us a photo on WhatsApp and an advisor answers, Monday to Saturday.",
  },
];

export default function VisaIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["Visa assistance", "/visa"]]} />
      {/* Same banner layout and shade as the country pages */}
      {/* The photo keeps its full height on the right; the left blends into the same dark navy */}
      <header className="relative isolate overflow-hidden bg-[#020715] text-white">
        <img
          src="/assets/photos/visa/hero-folder.jpg"
          alt=""
          className="absolute inset-y-0 right-0 -z-10 h-full w-auto max-w-none"
        />
        <div className="absolute inset-0 -z-10 backdrop-blur-md [mask-image:linear-gradient(90deg,#000_0%,#000_45%,transparent_70%)]" />
        <div className="absolute inset-0 -z-10 bg-[#020715]/60 lg:bg-[linear-gradient(90deg,rgba(2,7,21,0.96)_0%,rgba(2,7,21,0.9)_45%,rgba(2,7,21,0.4)_65%,rgba(2,7,21,0)_80%)]" />
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-between lg:px-8 lg:pb-12 lg:pt-10">
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">Visa assistance</span>
          </nav>

          <div className="mt-10 lg:mt-0">
            <h1 className="type-h1 font-display font-bold">Visa assistance</h1>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-white/90">
              We check your file before you apply. The embassy makes the decision.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1304px] px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
        <h2 className="type-h2 font-display font-bold text-[#091c3a]">Choose a country</h2>
        <p className="mt-2 text-[17px] leading-relaxed text-[#52647a]">See the visa types and the documents you need.</p>

        <div className="mt-8">
          <CountryGrid />
        </div>
      </div>

      <section className="bg-[#f4f8fc] section-y">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <h2 className="type-h2 max-w-[20ch] font-display font-bold text-[#091c3a]">What we do with your file</h2>
          <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-[#52647a]">
            Four things we do before you apply.
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {HELP.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t-2 border-[#0066cc] pt-6">
                <Icon aria-hidden="true" className="h-6 w-6 text-[#0066cc]" strokeWidth={1.8} />
                <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#091c3a]">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#52647a]">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col items-start gap-5 border-t border-[#d4e4f7] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[20px] font-bold text-[#091c3a]">Country not listed?</h2>
              <p className="mt-1 text-[15px] text-[#52647a]">Send us the country name and we will tell you if we can help.</p>
            </div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
