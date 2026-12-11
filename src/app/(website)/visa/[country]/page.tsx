import type { Metadata } from "next";
import type { CSSProperties } from "react";
import BannerPhoto from "@/components/ui/BannerPhoto";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import Reveal from "@/components/web-pages/hajj/Reveal";
import { OPEN_GRAPH } from "@/config/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import VisaApplication from "@/components/web-pages/visa/VisaApplication";
import { VISA_COUNTRIES, getVisaCountry } from "@/data/visa";
import { CalendarCheck, FileUp, SearchCheck } from "lucide-react";

const STEPS = [
  { icon: FileUp, title: "Send your documents", text: "Share clear scans on WhatsApp or bring them to our office." },
  { icon: SearchCheck, title: "We review and quote", text: "We tell you what is missing and what our help costs." },
  { icon: CalendarCheck, title: "We file it with you", text: "We fill in the form and book your appointment. The embassy decides." },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return VISA_COUNTRIES.map((c) => ({ country: c.slug }));
}

type Props = { params: Promise<{ country: string }> };

/** Where each photo is cropped inside the wide banner (portrait shots need the subject higher up). */
const PHOTO_FOCUS: Record<string, string> = {
  switzerland: "object-[50%_25%]",
  canada: "object-[50%_32%]",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = getVisaCountry((await params).country);
  return country
    ? {
        title: `${country.name} visa from Dhaka`,
        description: `${country.name} visa help from Dhaka: ${country.visaTypes}. See the documents you need; we check your file before you apply.`,
        openGraph: { ...OPEN_GRAPH, images: [`/assets/photos/visa/${country.slug}.jpg`] },
      }
    : {};
}

export default async function VisaCountryPage({ params }: Props) {
  const country = getVisaCountry((await params).country);
  if (!country) notFound();

  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["Visa assistance", "/visa"], [country.name, `/visa/${country.slug}`]]} />
      <header className="relative isolate overflow-hidden bg-navy text-white">
        <BannerPhoto
          src={`/assets/photos/visa/${country.slug}.jpg`}
          fetchPriority="high"
          alt=""
          className={`absolute inset-0 -z-10 h-full w-full skeleton-dark object-cover motion-safe:animate-[photo-settle_1.2s_cubic-bezier(0.22,1,0.36,1)_both] ${PHOTO_FOCUS[country.slug] ?? "object-center"}`}
        />
        {/* The same navy tint and left-to-right shade on every country, so the banners match whatever the photo */}
        <div className="absolute inset-0 -z-10 bg-[#030b1c]/60 lg:bg-[#030b1c]/25 lg:bg-[linear-gradient(90deg,rgba(3,11,28,0.94)_0%,rgba(3,11,28,0.84)_38%,rgba(3,11,28,0.5)_54%,rgba(3,11,28,0.12)_72%,rgba(3,11,28,0)_86%)]" />
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-center lg:px-8 lg:py-12">
          {/* Right above the title, as on the visa page, so the banner has no empty gap */}
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link href="/visa" className="font-semibold text-white hover:underline">
              Visa assistance
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{country.name}</span>
          </nav>

          <div className="mt-4">
            <div className="flex items-center gap-4">
              <img
                src={`/assets/flags/${country.code}.svg`}
                alt=""
                className="h-9 w-[54px] shrink-0 rounded object-cover ring-1 ring-white/30"
              />
              <h1 className="type-h1 font-display font-bold">{country.name} visa</h1>
            </div>
            <p className="mt-4 max-w-[780px] text-balance text-[17px] leading-relaxed text-white/90">{country.intro}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1304px] px-4 pb-footer pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <VisaApplication country={country}>
          {/* Same column and heading as "Documents you need", so the page reads as one list of sections */}
          <section>
            <h2 className="type-h3 font-display text-ink">How it works</h2>
            {/* Each step: a line icon in a light square frame, then its title and one line.
                On scroll the frames pop in one after another and a dotted line runs down to the next step;
                on hover the frame turns blue and the icon lifts (steps are not links, so the text stays as it is). */}
            <Reveal>
            <ol className="mt-6 space-y-8">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="group relative flex items-start gap-5" style={{ "--i": i } as CSSProperties}>
                  {i < STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="step-line absolute left-[31px] top-[calc(4rem+8px)] -bottom-6 border-l-2 border-dotted border-brand/30"
                    />
                  )}
                  <span className="step-frame flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-line bg-white transition-colors duration-150 group-hover:border-brand/45 group-hover:bg-tint">
                    <Icon
                      aria-hidden="true"
                      className="h-8 w-8 text-brand transition-transform duration-150 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110"
                      strokeWidth={1.5}
                    />
                  </span>
                  <div className="pt-1.5">
                    <h3 className="type-h4 text-ink">{title}</h3>
                    <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            </Reveal>
          </section>
        </VisaApplication>
      </div>
    </>
  );
}
