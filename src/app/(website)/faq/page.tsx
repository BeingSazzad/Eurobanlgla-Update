import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import JsonLd, { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import RoutePattern from "@/components/ui/RoutePattern";
import FaqAccordion from "@/components/web-pages/home/FaqAccordion";
import { PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import { FAQ_ITEMS, FAQ_TOPICS } from "@/data/site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about flights, payment, changes and refunds, visas, Hajj and Umrah from Euro Bangla Travel, a travel agency in Paris since 2019.",
};

const GROUPS = FAQ_TOPICS.map((topic) => ({
  ...topic,
  items: FAQ_ITEMS.filter((item) => item.topic === topic.id),
}));

export default function FaqPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["FAQ", "/faq"]]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />

      {/* Same banner as the legal pages: flight routes instead of a photo */}
      <header className="relative isolate overflow-hidden bg-[linear-gradient(90deg,#071a3d_0%,#0b2859_55%,#0f3f8a_100%)] text-white">
        <RoutePattern className="-z-10" />
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-center lg:px-8 lg:py-12">
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">FAQ</span>
          </nav>
          <div className="mt-4">
            <h1 className="type-h1 font-display font-bold">Frequently asked questions</h1>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-white/90">
              Flights, payment, changes and refunds, visas, Hajj and Umrah. Pick a topic or scroll through.
            </p>
          </div>
        </div>
      </header>

      <div className="bg-surface pb-footer pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-[1304px] grid-cols-[minmax(0,1fr)] gap-10 px-4 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:px-8">
          {/* Topic links: a scrolling row on phones, a list that stays in view on desktop */}
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-[120px] lg:self-start">
            <ul
              className="-mx-4 flex gap-6 overflow-x-auto border-b border-line px-4 lg:mx-0 lg:block lg:space-y-1 lg:border-b-0 lg:border-l lg:px-0"
              style={{ scrollbarWidth: "none" }}
            >
              {GROUPS.map((group) => (
                <li key={group.id} className="shrink-0">
                  <a
                    href={`#${group.id}`}
                    className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-semibold text-muted transition-colors hover:text-brand lg:-ml-px lg:border-l-2 lg:border-transparent lg:pl-4 lg:hover:border-brand"
                  >
                    {group.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-14">
            {GROUPS.map((group) => (
              <section key={group.id} id={group.id} className="scroll-mt-[110px]">
                <h2 className="type-h3 font-display text-ink">{group.label}</h2>
                <div className="mt-5">
                  <FaqAccordion items={group.items} />
                </div>
              </section>
            ))}

            <section className="flex flex-col gap-5 border-t border-line-strong pt-10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="type-h3 font-display text-ink">Still have a question?</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  Send it on WhatsApp or call us, any day from 10 AM to 9 PM (Paris time).
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
                <a href={PHONE_HREF} className="btn btn-outline">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {PHONE}
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
