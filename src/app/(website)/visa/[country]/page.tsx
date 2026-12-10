import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import { OPEN_GRAPH } from "@/config/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import VisaApplication from "@/components/web-pages/visa/VisaApplication";
import { VISA_COUNTRIES, getVisaCountry } from "@/data/visa";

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
      <BreadcrumbJsonLd trail={[["Visa", "/visa"], [country.name, `/visa/${country.slug}`]]} />
      <header className="relative isolate overflow-hidden bg-[#0b2859] text-white">
        <img
          src={`/assets/photos/visa/${country.slug}.jpg`}
          alt=""
          className={`absolute inset-0 -z-10 h-full w-full skeleton-dark object-cover ${PHOTO_FOCUS[country.slug] ?? "object-center"}`}
        />
        {/* The same navy tint and left-to-right shade on every country, so the banners match whatever the photo */}
        <div className="absolute inset-0 -z-10 bg-[#030b1c]/60 lg:bg-[#030b1c]/25 lg:bg-[linear-gradient(90deg,rgba(3,11,28,0.94)_0%,rgba(3,11,28,0.84)_38%,rgba(3,11,28,0.5)_54%,rgba(3,11,28,0.12)_72%,rgba(3,11,28,0)_86%)]" />
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[300px] lg:flex-col lg:justify-between lg:px-8 lg:pb-12 lg:pt-10">
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/visa" className="font-semibold text-white hover:underline">
              Visa assistance
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{country.name}</span>
          </nav>

          <div className="mt-10 lg:mt-0">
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

      <div className="mx-auto max-w-[1304px] px-4 pb-14 pt-4 lg:pb-24 sm:px-6 lg:px-8">
        <VisaApplication country={country} />
      </div>
    </>
  );
}
