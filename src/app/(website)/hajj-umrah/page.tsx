import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import PackageTabs from "@/components/web-pages/hajj/PackageTabs";
import Reveal from "@/components/web-pages/hajj/Reveal";
import StarPattern from "@/components/web-pages/hajj/StarPattern";
import { PILGRIM_DOCUMENTS } from "@/hajjData";

export const metadata: Metadata = {
  title: "Hajj & Umrah packages | Euro Bangla Travels",
  description: "Umrah and Hajj packages from Dhaka: group flights, visa, hotels and a Bangla-speaking guide.",
};

export default function HajjUmrahPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_90%_at_75%_40%,#1558b0_0%,transparent_70%)]" />
        {/* Tawaf at twilight fills the right side and melts into the navy, so there is no frame to compete with the heading */}
        <div className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden lg:w-[66%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_45%)]">
          <img
            src="/assets/photos/hajj/tawaf-twilight.jpg"
            alt="Pilgrims circling the Holy Kaaba in Masjid al-Haram at twilight"
            className="h-full w-full object-cover object-[50%_60%] motion-safe:animate-[hajj-zoom_14s_ease-out_both]"
          />
          <div className="absolute inset-0 bg-[#071a3d]/55 lg:bg-[#071a3d]/12" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#071a3d] to-transparent" />
        </div>
        <StarPattern className="-z-20 opacity-[0.05]" />
        <div className="mx-auto max-w-[1304px] px-4 py-16 sm:px-6 lg:flex lg:min-h-[580px] lg:items-center lg:px-8 lg:py-24">
          <div className="text-center lg:max-w-[580px] lg:text-left">
            <Reveal>
              <p lang="ar" dir="rtl" className="text-[22px] leading-relaxed text-[#bfdcfa] sm:text-[26px] lg:text-left lg:[direction:ltr]">
                لَبَّيْكَ ٱللَّٰهُمَّ لَبَّيْكَ
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <h1 className="mt-2 font-display text-[clamp(2.75rem,6.4vw,5.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
                Hajj &amp; Umrah
              </h1>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mx-auto mt-5 max-w-[42ch] text-[18px] leading-relaxed text-[#c7d9f2] sm:text-[20px] lg:mx-0">
                Flights, visa, hotels and a Bangla-speaking guide, so you can keep your mind on your worship.
              </p>
              <a
                href="#programmes"
                className="mt-9 btn btn-lg btn-light"
              >
                See the packages
              </a>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="bg-[#f4f8fc] pb-28">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <PackageTabs />

          <section className="mt-16 lg:mt-24 grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Same plain frame as the package cards; on desktop it takes the height of the list beside it */}
            <Reveal className="hidden lg:block lg:h-full">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl skeleton-dark lg:aspect-auto lg:h-full">
                <img
                  src="/assets/photos/hajj/hajj-pilgrim-supplicating.jpg"
                  alt="A pilgrim in supplication overlooking the Holy Kaaba and worshippers performing tawaf in Masjid al-Haram"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="type-h2 font-display font-bold text-[#0b2859]">
                What to bring us
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52647a]">
                Share these with us and our advisors prepare your visa and flight file.
              </p>
              <ul className="mt-6 divide-y divide-[#d4e4f7] border-y border-[#d4e4f7]">
                {PILGRIM_DOCUMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-4 text-[16px] text-[#1f3350]">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#0066cc]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/33758803516?text=Assalamu%20alaikum%2C%20I%20would%20like%20information%20about%20Hajj%20and%20Umrah."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full sm:w-auto"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href="tel:+33960419487"
                  className="btn btn-outline w-full sm:w-auto"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-[#0066cc]" />
                  <span>+33 9 60 41 94 87</span>
                </a>
              </div>
            </Reveal>
          </section>
        </div>
      </div>
    </>
  );
}
