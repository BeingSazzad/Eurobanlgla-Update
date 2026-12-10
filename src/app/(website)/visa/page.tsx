import { WHATSAPP_URL } from "@/config/contact";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import CountryGrid from "@/components/web-pages/visa/CountryGrid";
import StepRow from "@/components/ui/StepRow";
import { CalendarCheck, ListChecks, MessageCircle, SearchCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Visa assistance",
  description: "Visa help for Australia, Canada, the UK, the USA, Germany, Switzerland and Qatar. See the documents you need; we check your file before you apply.",
};

/** What the agency does for a file, in order; the decision stays with the embassy. */
const HELP = [
  {
    icon: MessageCircle,
    title: "Ask before you send",
    text: "Not sure about a document? Send us a photo on WhatsApp and an advisor answers, Monday to Saturday.",
  },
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
];

export default function VisaIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["Visa assistance", "/visa"]]} />
      {/* Same banner layout as the country pages */}
      <header className="relative isolate overflow-hidden bg-[#020715] text-white">
        {/* The passport sits on the right of the photo; the empty desk on the left holds the heading */}
        <img
          src="/assets/photos/services/visa-banner.jpg"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          style={{ objectPosition: "70% 50%" }}
        />
        <div className="absolute inset-0 -z-10 bg-[#020715]/60 lg:bg-transparent" />
        {/* Dark black shade on the left behind the text; it clears before the passport */}
        <div
          className="absolute inset-0 -z-10 hidden lg:block"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.82) 32%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0.12) 60%, rgba(0,0,0,0) 70%)",
          }}
        />
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-center lg:px-8 lg:py-12">
          {/* Sits right above the title, so a small scroll does not hide it under the sticky header */}
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">Visa assistance</span>
          </nav>

          <div className="mt-4">
            <h1 className="type-h1 font-display font-bold">Visa assistance</h1>
            <p className="mt-4 text-[17px] leading-relaxed text-white/90">
              <span className="block">We check your documents and help you fill in the forms,</span>
              <span className="block">so you can apply for your visa with confidence.</span>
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

      <section className="bg-[#f4f8fc] pb-footer pt-14 lg:pt-24">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <h2 className="type-h2 text-center font-display font-bold text-[#091c3a]">What we do with your file</h2>
          <p className="mx-auto mt-2 max-w-[60ch] text-center text-[17px] leading-relaxed text-[#52647a]">
            Four steps from your first question to your appointment.
          </p>
          <div className="mt-12">
            <StepRow steps={HELP} />
          </div>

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
