import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone, X } from "lucide-react";
import Reveal from "@/components/web-pages/hajj/Reveal";
import StarPattern from "@/components/web-pages/hajj/StarPattern";
import { PILGRIMAGE_PLANS, PILGRIMAGE_TYPES } from "@/hajjData";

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
    ["Pilgrimage", PILGRIMAGE_TYPES.find((t) => t.type === plan.type)!.label],
    ["When", plan.when],
    ["Duration", plan.duration],
    ["Rooms", plan.rooms],
    ["Departure", "Dhaka"],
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
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[14px] text-[#dbeafe]">
            <Link href="/hajj-umrah" className="font-semibold text-[#e7cd8a] hover:underline">
              Hajj &amp; Umrah
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{plan.name}</span>
          </nav>
          <h1 className="type-h1 mt-4 font-display font-bold">
            {plan.name}
          </h1>
          <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-[#dbeafe]">{plan.summary}</p>
        </div>
      </header>

      <div className="bg-white">
        <div className="mx-auto grid max-w-[1304px] items-start gap-12 px-4 pb-28 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 lg:px-8">
          <aside className="rounded-2xl border border-[#d4e4f7] bg-[#f4f8fc] p-6 lg:sticky lg:top-[100px] lg:order-2">
            <p className="text-[14px] sm:text-[13px] text-[#52647a]">From, per person</p>
            <p className="font-display text-[30px] font-bold leading-tight text-[#0b2859]">{plan.price}</p>
            <p className="text-[14px] sm:text-[13px] text-[#52647a]">Indicative, confirmed after inquiry</p>
            <dl className="mt-5 divide-y divide-[#d4e4f7] border-y border-[#d4e4f7]">
              {facts.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-3 text-[14px]">
                  <dt className="text-[#52647a]">{term}</dt>
                  <dd className="text-right font-semibold leading-snug text-[#091c3a]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-5">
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

          <div className="min-w-0 divide-y divide-[#e2ecf7] lg:order-1 [&>section]:py-10 [&>section:first-child]:pt-0">
            <section>
              <h2 className={H2}>About this package</h2>
              <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.7] text-[#1f3350]">{plan.about}</p>
            </section>

            <section>
              <h2 className={H2}>Package highlights</h2>
              <ul className="mt-5 grid gap-4 md:grid-cols-3 md:gap-6">
                {plan.highlights.map((item, i) => (
                  <li key={item}>
                    <Reveal delay={i * 0.08}>
                      <div className="flex items-center gap-3.5">
                        {/* Eight-point star: two squares, the same motif as the page header pattern. */}
                        <span aria-hidden="true" className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0b2859]">
                          <span className="absolute h-3.5 w-3.5 bg-[#d9b45c]" />
                          <span className="absolute h-3.5 w-3.5 rotate-45 bg-[#d9b45c]" />
                        </span>
                        <p className="text-[15px] font-semibold leading-snug text-[#091c3a]">{item}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>

            <section className="grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className={H2}>What’s included</h2>
                <ul className="mt-5 space-y-3">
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
                <ul className="mt-5 space-y-3">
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
              <h2 className={H2}>Good to know</h2>
              <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.7] text-[#52647a]">{plan.goodToKnow}</p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
