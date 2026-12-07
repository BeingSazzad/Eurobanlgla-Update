import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarDays,
  Clock,
  Info,
  FileText,
  Landmark,
  MessageCircle,
  Phone,
  Wallet,
} from "lucide-react";
import DocumentChecklist from "@/components/web-pages/visa/DocumentChecklist";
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

const STEPS = [
  { title: "Send your documents", text: "Share clear scans on WhatsApp or bring them to our Paris agency." },
  { title: "We review and quote", text: "We tell you what is missing and what our help costs." },
  { title: "You apply", text: "" },
  { title: "The embassy decides", text: "Approval and timing are in the mission’s hands." },
];

const H2 = "font-display text-[24px] font-bold text-[#091c3a]";

export default async function VisaCountryPage({ params }: Props) {
  const country = await findCountry(params);
  if (!country) notFound();

  const facts = [
    { Icon: FileText, term: "Visa types", value: country.visaTypes },
    { Icon: Clock, term: "Processing time", value: country.processingTime },
    { Icon: CalendarDays, term: "Stay", value: country.stay },
    { Icon: Landmark, term: "Government fee", value: country.governmentFee },
    { Icon: Wallet, term: "Our fee", value: "Quoted after file review" },
  ];
  const enquiry = encodeURIComponent(`Hello, I need help with a visa for ${country.name}.`);

  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-28 pt-10 sm:px-6 sm:pt-14">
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

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Summary and actions: first on mobile, pinned beside the checklist on desktop */}
        <aside className="overflow-hidden rounded-2xl border border-[#d4e4f7] bg-white lg:sticky lg:top-[100px] lg:order-2">
          <dl className="divide-y divide-[#eaf1fa] px-5">
            {facts.map(({ Icon, term, value }) => (
              <div key={term} className="relative py-4 pl-[52px]">
                <dt className="text-[13px] leading-5 text-[#52647a]">
                  <span className="absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef6fe]">
                    <Icon aria-hidden="true" className="h-[18px] w-[18px] text-[#0066cc]" />
                  </span>
                  {term}
                </dt>
                <dd className="text-[15px] font-semibold leading-5 text-[#091c3a]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-[#d4e4f7] bg-[#f4f8fc] p-5">
            <a
              href={`https://wa.me/33758803516?text=${enquiry}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0066cc] px-4 text-[15px] font-semibold text-white hover:brightness-110"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              Send documents on WhatsApp
            </a>
            <a
              href="tel:+33960419487"
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-semibold text-[#0066cc] hover:underline"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              Or call +33 9 60 41 94 87
            </a>
          </div>
        </aside>

        <div className="min-w-0 space-y-14 lg:order-1">
          {country.notice && (
            <p role="note" className="flex gap-3 rounded-xl border border-[#f0c36d] bg-[#fff8e8] p-4 text-[15px] leading-relaxed text-[#5c4208]">
              <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b7791f]" />
              {country.notice}
            </p>
          )}

          <section>
            <h2 className={H2}>Documents you need</h2>
            <p className="mb-5 mt-2 text-[15px] text-[#52647a]">Select how you are applying.</p>
            <DocumentChecklist />
          </section>

          <section>
            <h2 className={H2}>Also for {country.name}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-[#1f3350]">
              {country.extras.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-relaxed text-[#52647a]">
              Fees and times checked in December 2026 and can change. We confirm them with you before you apply.
            </p>
          </section>

          <section>
            <h2 className={H2}>How it works</h2>
            <ol className="mt-5 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf3fd] text-[14px] font-bold text-[#0066cc]">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-[16px] font-bold text-[#091c3a]">{step.title}</span>
                    <span className="block text-[15px] leading-relaxed text-[#52647a]">{step.text || country.apply}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
