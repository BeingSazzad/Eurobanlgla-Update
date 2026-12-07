import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import VisaApplication from "@/components/web-pages/visa/VisaApplication";
import { VISA_COUNTRIES } from "@/visaData";

export const dynamicParams = false;

export function generateStaticParams() {
  return VISA_COUNTRIES.map((c) => ({ country: c.slug }));
}

type Props = { params: Promise<{ country: string }> };

const findCountry = async (params: Props["params"]) => {
  const { country } = await params;
  return VISA_COUNTRIES.find((c) => c.slug === country);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = await findCountry(params);
  return country
    ? { title: `${country.name} visa | Euro Bangla Travels`, description: country.intro }
    : {};
}

export default async function VisaCountryPage({ params }: Props) {
  const country = await findCountry(params);
  if (!country) notFound();

  return (
    <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8 pb-28 pt-14">
      <nav aria-label="Breadcrumb" className="text-[14px] text-[#52647a]">
        <Link href="/visa" className="font-semibold text-[#0066cc] hover:underline">
          Visa assistance
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page">{country.name}</span>
      </nav>

      <div className="mt-6 flex items-center gap-4">
        <img
          src={`/assets/flags/${country.code}.svg`}
          alt=""
          className="h-9 w-[54px] shrink-0 rounded object-cover ring-1 ring-black/10"
        />
        <h1 className="font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#091c3a] sm:text-[44px]">
          {country.name} visa
        </h1>
      </div>
      <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-[#334155]">{country.intro}</p>

      <VisaApplication country={country} />
    </div>
  );
}
