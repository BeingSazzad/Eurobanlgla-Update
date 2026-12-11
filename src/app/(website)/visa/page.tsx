import { PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import type { Metadata } from "next";
import Link from "next/link";
import BannerPhoto from "@/components/ui/BannerPhoto";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import CountryGrid from "@/components/web-pages/visa/CountryGrid";
import StepRow from "@/components/ui/StepRow";
import { CalendarCheck, ListChecks, MessageCircle, Phone, Plane, SearchCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Visa assistance",
  description: "Visa help for Australia, Canada, the UK, the USA, Germany, Switzerland and Qatar. See the documents you need; we check your file before you apply.",
};

/** What the agency does for a file, in order; the decision stays with the embassy. */
const HELP = [
  {
    icon: MessageCircle,
    title: "Ask before you send",
    text: "Not sure about a document? Send a photo on WhatsApp and we answer.",
  },
  {
    icon: ListChecks,
    title: "Only the papers you need",
    text: "Your list fits your trip and your work. Nothing extra.",
  },
  {
    icon: SearchCheck,
    title: "Every page checked",
    text: "We check names, dates and bank balances, and tell you what is missing.",
  },
  {
    icon: CalendarCheck,
    title: "Forms and appointments",
    text: "We fill in the online form with you and book your appointment.",
  },
];

export default function VisaIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["Visa assistance", "/visa"]]} />
      {/* Same banner layout as the country pages */}
      <header className="relative isolate overflow-hidden bg-[#020715] text-white">
        {/* The passport sits on the right of the photo; the empty desk on the left holds the heading */}
        <BannerPhoto
          src="/assets/photos/services/visa-banner.jpg"
          fetchPriority="high"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover motion-safe:animate-[photo-settle_1.2s_cubic-bezier(0.22,1,0.36,1)_both]"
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
              <span className="lg:block">We check your documents and help you fill in the forms, </span>
              <span className="lg:block">so you can apply for your visa with confidence.</span>
            </p>
          </div>
        </div>
      </header>

      {/* Same section rhythm as the rest of the site: section-y around it, 16px title to intro, 48px to the content */}
      <section className="section-y">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <h2 className="type-h2 font-display font-bold text-ink">Choose a country</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">See the visa types and the documents you need.</p>

          <div className="mt-12">
            <CountryGrid />
          </div>
        </div>
      </section>

      <section className="bg-surface pb-footer pt-14 lg:pt-24">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <h2 className="type-h2 text-center font-display font-bold text-ink">What we do with your file</h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] leading-relaxed text-muted">
            Four steps from your first question to your appointment.
          </p>
          <div className="mt-12 lg:mt-14">
            <StepRow steps={HELP} />
          </div>

          {/* The page's closing action: dark, so it reads as the next thing to do, not a fifth step */}
          <div
            className="relative mt-16 overflow-hidden rounded-3xl px-6 py-10 text-white sm:px-10 lg:mt-24 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-12"
            style={{ backgroundImage: "linear-gradient(155deg, #0f3f8a 0%, #0b2859 58%, #091c3a 100%)" }}
          >
            {/* Same faint dot grid as the advisors card on the contact page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
                maskImage: "radial-gradient(ellipse 60% 90% at 100% 0%, #000 0%, rgba(0,0,0,0.35) 50%, transparent 85%)",
                WebkitMaskImage: "radial-gradient(ellipse 60% 90% at 100% 0%, #000 0%, rgba(0,0,0,0.35) 50%, transparent 85%)",
              }}
            />
            {/* The next thing a visa visitor needs: the flight and hotel the embassy asks for, which we also sell */}
            <div className="relative">
              <h2 className="type-h3 font-display">
                Flight and hotel bookings for your visa
              </h2>
              <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-on-dark">
                Most embassies ask to see both. We book them on the same dates as your application, so every page
                of your file agrees.
              </p>
            </div>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello, I need a flight and a hotel for my visa file.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg btn-light"
              >
                <Plane aria-hidden="true" className="h-5 w-5 text-brand" />
                Ask for a fare
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex min-h-11 items-center justify-center gap-2 px-3 text-[16px] font-semibold text-white hover:underline"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
