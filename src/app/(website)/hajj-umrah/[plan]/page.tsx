import { PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import type { Metadata } from "next";
import BannerPhoto from "@/components/ui/BannerPhoto";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import { OPEN_GRAPH } from "@/config/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone, X } from "lucide-react";
import { PILGRIMAGE_PLANS, PILGRIM_DOCUMENTS, getPilgrimagePlan, planFacts } from "@/data/hajj";
import DownloadCard from "@/components/ui/DownloadCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return PILGRIMAGE_PLANS.map((p) => ({ plan: p.slug }));
}

type Props = { params: Promise<{ plan: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const plan = getPilgrimagePlan((await params).plan);
  return plan
    ? {
        title: `${plan.name} package from Dhaka`,
        description: `${plan.name}, ${plan.duration} from Dhaka. ${plan.summary}`,
        openGraph: { ...OPEN_GRAPH, images: [{ url: plan.image.src, alt: plan.image.alt }] },
      }
    : {};
}

const H2 = "type-h3 font-display text-ink";

export default async function PilgrimagePlanPage({ params }: Props) {
  const plan = getPilgrimagePlan((await params).plan);
  if (!plan) notFound();

  const facts = planFacts(plan);
  const enquiry = encodeURIComponent(`Assalamu alaikum, I would like a quotation for ${plan.name}.`);

  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["Hajj & Umrah", "/hajj-umrah"], [plan.name, `/hajj-umrah/${plan.slug}`]]} />
      <header className="relative isolate overflow-hidden bg-navy-deep text-white">
        <BannerPhoto
          src="/assets/photos/hajj/plan-banner.jpg"
          fetchPriority="high"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_80%] motion-safe:animate-[photo-settle_1.2s_cubic-bezier(0.22,1,0.36,1)_both]"
        />
        <div className="absolute inset-0 -z-10 bg-[#030b1c]/55 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(3,11,28,0.88)_0%,rgba(3,11,28,0.72)_35%,rgba(3,11,28,0.3)_55%,rgba(3,11,28,0)_70%)]" />
        {/* Same banner layout as the Hajj & Umrah and visa pages */}
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-center lg:px-8 lg:py-12">
          {/* Starts at Home, like the breadcrumb on every other page */}
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link href="/hajj-umrah" className="font-semibold text-white hover:underline">
              Hajj &amp; Umrah
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{plan.name}</span>
          </nav>
          <div className="mt-4">
            <h1 className="type-h1 font-display font-bold">{plan.name}</h1>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-white/90">{plan.summary}</p>
          </div>
        </div>
      </header>

      <div className="bg-white">
        <div className="mx-auto grid max-w-[1304px] items-start gap-12 px-4 pb-footer pt-10 lg:pt-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 lg:px-8">
          {/* Side column, as on the visa pages: price and actions, then the package as a PDF */}
          <div className="space-y-6 lg:sticky lg:top-[100px] lg:order-2">
          <aside className="rounded-2xl border border-line-strong bg-white p-6">
            <p className="text-[14px] sm:text-[13px] text-muted">From, per person</p>
            <p className="font-display text-[30px] font-bold leading-tight text-navy">{plan.price}</p>
            <p className="text-[14px] sm:text-[13px] text-muted">Price can change. Ask us for the final price.</p>
            <dl className="mt-5 divide-y divide-line-strong border-y border-line-strong">
              {facts.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-3 text-[14px]">
                  <dt className="text-muted">{term}</dt>
                  <dd className="text-right font-semibold leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-5">
              <a
                href={`${WHATSAPP_URL}?text=${enquiry}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Ask for a quotation
              </a>
              <a href={PHONE_HREF} className="mt-2 flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-semibold text-brand hover:underline">
                <Phone aria-hidden="true" className="h-4 w-4" />
                Or call {PHONE}
              </a>
            </div>
          </aside>
          <DownloadCard
            title="Package details"
            href={`/hajj-umrah/${plan.slug}/pdf`}
            name={plan.name}
            meta="Price, plan and documents · PDF"
          />
          </div>

          <div className="min-w-0 divide-y divide-line lg:order-1 [&>section]:py-10 [&>section:first-child]:pt-0">
            <section>
              <h2 className={H2}>About this package</h2>
              <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.7] text-body">{plan.about}</p>
            </section>

            <section>
              <h2 className={H2}>Package highlights</h2>
              <ul className="mt-5 space-y-3.5">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-brand" />
                    <p className="text-[16px] leading-snug text-body">{item}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className={H2}>What’s included</h2>
                <ul className="mt-5 space-y-3">
                  {plan.included.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
                      <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className={H2}>Not included</h2>
                <ul className="mt-5 space-y-3">
                  {plan.notIncluded.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <X aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-subtle" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className={H2}>Documents you need</h2>
              <ul className="mt-5 space-y-3">
                {PILGRIM_DOCUMENTS.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={H2}>Good to know</h2>
              <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.7] text-muted">{plan.goodToKnow}</p>
            </section>

            <section>
              <h2 className={H2}>Terms and cancellation</h2>
              <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.7] text-muted">
                Booking and cancellation follow our{" "}
                <Link href="/terms-and-conditions" className="font-semibold text-brand underline">
                  terms and conditions
                </Link>{" "}
                and{" "}
                <Link href="/refund-policy" className="font-semibold text-brand underline">
                  refund and cancellation policy
                </Link>
                . Ask us what applies to this package before you pay.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
