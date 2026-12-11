import { PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import type { Metadata } from "next";
import Link from "next/link";
import BannerPhoto from "@/components/ui/BannerPhoto";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import { MessageCircle, Phone } from "lucide-react";
import PackageTabs from "@/components/web-pages/hajj/PackageTabs";
import Reveal from "@/components/web-pages/hajj/Reveal";
import { PILGRIM_DOCUMENTS } from "@/data/hajj";

export const metadata: Metadata = {
  title: "Hajj & Umrah packages",
  description: "Umrah and Hajj packages from Dhaka with group flights, visa, hotels near the Haram and a Bangla-speaking guide. Compare packages and ask for a quote.",
};

export default function HajjUmrahPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], ["Hajj & Umrah", "/hajj-umrah"]]} />
      <header className="relative isolate overflow-hidden bg-navy-deep text-white">
        {/* The Kaaba sits on the right of the photo; the open evening sky on the left holds the heading */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <BannerPhoto
            src="/assets/photos/hajj/kaaba-dusk.jpg"
            fetchPriority="high"
            alt="The Holy Kaaba in Masjid al-Haram at dusk"
            className="h-full w-full object-cover object-[78%_88%] motion-safe:animate-[photo-settle_1.2s_cubic-bezier(0.22,1,0.36,1)_both] lg:object-[50%_88%]"
          />
          <div className="absolute inset-0 bg-navy-deep/55 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(3,11,28,0.88)_0%,rgba(3,11,28,0.72)_35%,rgba(3,11,28,0.3)_55%,rgba(3,11,28,0)_70%)]" />
        </div>
        {/* Same banner layout and type as the visa pages */}
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-center lg:px-8 lg:py-12">
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">Hajj &amp; Umrah</span>
          </nav>

          <div className="mt-4">
            <p lang="ar" dir="rtl" className="text-left text-[20px] leading-relaxed text-on-dark [direction:ltr]">
              لَبَّيْكَ ٱللَّٰهُمَّ لَبَّيْكَ
            </p>
            <h1 className="type-h1 mt-1 font-display font-bold">Hajj &amp; Umrah</h1>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-white/90">
              We arrange your flight, visa, hotel and a Bangla-speaking guide. You can focus on your prayers.
            </p>
          </div>
        </div>
      </header>

      <div className="bg-surface pb-40 lg:pb-48">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <PackageTabs />

          <section className="mt-16 lg:mt-24 grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Same plain frame as the package cards; on desktop it takes the height of the list beside it */}
            <Reveal className="hidden lg:block lg:h-full">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl skeleton-dark lg:aspect-auto lg:h-full">
                <img
                  src="/assets/photos/hajj/hajj-pilgrim-supplicating.jpg"
                  alt="A pilgrim raising both hands in dua, with the Holy Kaaba and worshippers behind"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>
            <div>
              <h2 className="type-h2 font-display font-bold text-ink">
                What to bring us
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Share these with us and our advisors prepare your visa and flight file.
              </p>
              <ul className="mt-6 divide-y divide-line-strong border-y border-line-strong">
                {PILGRIM_DOCUMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-4 text-[16px] text-body">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`${WHATSAPP_URL}?text=Assalamu%20alaikum%2C%20I%20would%20like%20information%20about%20Hajj%20and%20Umrah.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full sm:w-auto"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href={PHONE_HREF}
                  className="btn btn-outline w-full sm:w-auto"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-brand" />
                  <span>{PHONE}</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
