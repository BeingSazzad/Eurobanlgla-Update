import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone, X } from "lucide-react";
import Ornament from "@/components/web-pages/hajj/Ornament";
import Reveal from "@/components/web-pages/hajj/Reveal";
import StarPattern from "@/components/web-pages/hajj/StarPattern";
import { PILGRIM_DOCUMENTS, PILGRIMAGE_PLANS } from "@/hajjData";

export const dynamicParams = false;

export function generateStaticParams() {
  return PILGRIMAGE_PLANS.map((p) => ({ plan: p.slug }));
}

type Props = { params: Promise<{ plan: string }> };

const findPlan = async (params: Props["params"]) => {
  const { plan } = await params;
  return PILGRIMAGE_PLANS.find((p) => p.slug === plan);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const plan = await findPlan(params);
  return plan ? { title: `${plan.name} | Euro Bangla Travels`, description: plan.summary } : {};
}

const H2 = "font-display text-[24px] font-bold text-[#0b2859]";

export default async function PilgrimagePlanPage({ params }: Props) {
  const plan = await findPlan(params);
  if (!plan) notFound();

  const facts = [
    ["Duration", plan.duration],
    ["Stay", plan.stay],
    ["Hotels", plan.hotels],
    ["Departure", "Paris"],
    ["Price", "Quoted for your dates"],
  ];
  const enquiry = encodeURIComponent(`Assalamu alaikum, I would like a quotation for ${plan.name}.`);

  return (
    <>
      <header className="relative isolate overflow-hidden bg-[#071a3d] py-16 text-white sm:py-24">
        <img
          src={plan.image.src}
          alt={plan.image.alt}
          className="absolute inset-0 -z-20 h-full w-full object-cover motion-safe:animate-[hajj-zoom_18s_ease-out_both]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071a3d]/95 via-[#071a3d]/75 to-[#071a3d]/30" />
        <StarPattern className="-z-10 opacity-[0.1]" />
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-[14px] text-[#dbeafe]">
            <Link href="/hajj-umrah" className="font-semibold text-[#e7cd8a] hover:underline">
              Hajj &amp; Umrah
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{plan.name}</span>
          </nav>
          <h1 className="mt-4 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[46px]">
            {plan.name}
          </h1>
          <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-[#dbeafe]">{plan.summary}</p>
        </div>
      </header>

      <div className="bg-[#f4f8fc]">
        <div className="mx-auto grid max-w-[1100px] items-start gap-12 px-4 pb-28 pt-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <aside className="overflow-hidden rounded-2xl border border-[#d9c690] bg-white lg:sticky lg:top-[100px] lg:order-2">
            <dl className="divide-y divide-[#d4e4f7] px-5">
              {facts.map(([term, value]) => (
                <div key={term} className="py-3.5">
                  <dt className="text-[13px] text-[#52647a]">{term}</dt>
                  <dd className="text-[15px] font-semibold leading-snug text-[#091c3a]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-[#d9c690] bg-[#eef6fe] p-5">
              <a
                href={`https://wa.me/33758803516?text=${enquiry}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0b2859] px-4 text-[15px] font-semibold text-white hover:brightness-125"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Ask for a quotation
              </a>
              <a href="tel:+33960419487" className="mt-2 flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-semibold text-[#0b2859] hover:underline">
                <Phone aria-hidden="true" className="h-4 w-4" />
                Or call +33 9 60 41 94 87
              </a>
            </div>
          </aside>

          <div className="min-w-0 space-y-14 lg:order-1">
            <Ornament className="!justify-start" />
            <section className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className={H2}>Included</h2>
                <ul className="mt-4 space-y-3">
                  {plan.included.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[#1f3350]">
                      <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0066cc]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className={H2}>Not included</h2>
                <ul className="mt-4 space-y-3">
                  {plan.notIncluded.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[#52647a]">
                      <X aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#94a3b8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className={H2}>{plan.kind === "Hajj" ? "The days of Hajj" : "Your journey"}</h2>
              <ol className="mt-6 border-l border-[#d9c690] pl-6">
                {plan.journey.map((step, i) => (
                  <li key={step.title} className="relative pb-6 last:pb-0">
                    <span aria-hidden="true" className="absolute -left-[30px] top-1.5 h-[11px] w-[11px] rotate-45 bg-[#b8933a]" />
                    <Reveal delay={i * 0.06}>
                      <h3 className="text-[16px] font-bold text-[#091c3a]">{step.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#52647a]">{step.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className={H2}>Documents</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#1f3350]">
                {PILGRIM_DOCUMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] leading-relaxed text-[#52647a]">
                Saudi entry rules, dates and quotas change each season. We confirm them with your quotation.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
