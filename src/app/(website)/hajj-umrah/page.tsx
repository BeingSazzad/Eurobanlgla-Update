import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, ChevronRight, FileCheck, MessageCircle, Phone, Plane } from "lucide-react";
import Ornament from "@/components/web-pages/hajj/Ornament";
import Reveal from "@/components/web-pages/hajj/Reveal";
import StarPattern from "@/components/web-pages/hajj/StarPattern";
import { PILGRIM_DOCUMENTS, PILGRIMAGE_PLANS, PILGRIMAGE_TYPES } from "@/hajjData";

export const metadata: Metadata = {
  title: "Hajj & Umrah packages | Euro Bangla Travels",
  description: "Umrah and Hajj packages from Dhaka: group flights, visa, hotels and a Bangla-speaking guide.",
};

const SERVICES = [
  { Icon: Plane, title: "Group flights from Dhaka", text: "The group travels together." },
  { Icon: FileCheck, title: "Visa help", text: "We check your passport and documents." },
  { Icon: BedDouble, title: "Hotels", text: "Chosen by distance and budget." },
  { Icon: MessageCircle, title: "A person to ask", text: "Call or WhatsApp with any question." },
];

export default function HajjUmrahPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_90%_at_75%_40%,#1558b0_0%,transparent_70%)]" />
        <StarPattern className="-z-10 opacity-[0.1]" />
        <div className="mx-auto grid max-w-[1304px] items-center gap-12 px-4 py-12 sm:px-6 lg:py-20 lg:grid-cols-[1fr_0.95fr] lg:px-8">
          <div className="text-center lg:text-left">
            <Reveal>
              <p lang="ar" dir="rtl" className="text-[30px] leading-relaxed text-[#ecd391] sm:text-[38px] lg:text-left lg:[direction:ltr]">
                لَبَّيْكَ ٱللَّٰهُمَّ لَبَّيْكَ
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <h1 className="type-h1 mt-2 font-display font-bold">
                Hajj &amp; Umrah
              </h1>
              <Ornament className="mt-4 lg:!justify-start" />
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mx-auto mt-4 max-w-[46ch] text-[18px] leading-relaxed text-[#dbeafe] lg:mx-0">
                Flights, visa, hotels and a Bangla-speaking guide, so you can keep your mind on your worship.
              </p>
              <a
                href="#programmes"
                className="mt-8 inline-flex min-h-[50px] items-center rounded-lg bg-[#d9b45c] px-7 text-[15px] font-bold text-[#071a3d] transition-transform duration-200 hover:-translate-y-0.5"
              >
                See the packages
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <div className="mx-auto max-w-[500px] rounded-b-3xl rounded-t-[260px] border border-[#d9b45c]/60 bg-[#0b2859]/50 p-2.5 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[5/6] overflow-hidden rounded-b-2xl rounded-t-[250px]">
                <img
                  src="/assets/photos/hajj/kaaba-hero.jpg"
                  alt="Pilgrims circling the Holy Kaaba in Masjid al-Haram at twilight"
                  className="h-full w-full object-cover object-center motion-safe:animate-[hajj-zoom_14s_ease-out_both]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a3d]/55 via-transparent to-[#071a3d]/20"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="bg-[#f4f8fc] pb-28">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ul className="grid gap-6 border-b border-[#d4e4f7] py-10 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map(({ Icon, title, text }) => (
                <li key={title} className="group flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b2859] text-[#ecd391] ring-2 ring-[#d9b45c]/25 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-[#0b2859]">{title}</span>
                    <span className="block text-[14px] leading-snug text-[#52647a]">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div id="programmes" className="scroll-mt-[100px]">
            {PILGRIMAGE_TYPES.map(({ type, label, about }) => (
              <section key={type} id={type.toLowerCase()} className="scroll-mt-[76px] pt-12 lg:pt-20">
                <Ornament className="mb-4" />
                <h2 className="type-h2 text-center font-display font-bold text-[#0b2859]">
                  {type} packages
                </h2>
                <p className="mx-auto mt-2.5 max-w-[52ch] text-center text-[16px] text-[#52647a]">
                  {about}
                </p>

                <ul
                  className={`mt-10 grid gap-5 sm:grid-cols-2 ${
                    type === "Umrah" ? "lg:grid-cols-3" : "mx-auto max-w-[780px]"
                  }`}
                >
                  {PILGRIMAGE_PLANS.filter((plan) => plan.type === type).map((plan, i) => (
                      <li key={plan.slug}>
                        <Reveal delay={i * 0.1} className="h-full">
                          <Link
                            href={`/hajj-umrah/${plan.slug}`}
                            className="group flex h-full flex-col rounded-b-2xl rounded-t-[150px] border border-[#dce7f5] bg-white p-2 text-center shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#d9b45c] hover:shadow-[0_26px_44px_-24px_rgba(11,40,89,0.5)]"
                          >
                            <span className="relative block h-60 overflow-hidden rounded-b-lg rounded-t-[142px] bg-[#071a3d]">
                              <img
                                src={plan.image.src}
                                alt={plan.image.alt}
                                loading="lazy"
                                className="h-full w-full object-cover brightness-[0.95] transition-transform duration-700 ease-out group-hover:scale-110"
                              />
                              <span className="absolute inset-0 bg-gradient-to-t from-[#071a3d]/85 via-[#071a3d]/15 to-[#071a3d]/30" />
                              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#d9b45c] px-3.5 py-1 text-[14px] sm:text-[13px] font-bold text-[#071a3d] shadow-sm">
                                {plan.duration}
                              </span>
                            </span>
                            <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
                              <span
                          className={`mx-auto rounded-full px-3 py-1 text-[14px] sm:text-[12px] font-bold ${
                            type === "Hajj" ? "bg-[#0b2859] text-[#ecd391]" : "bg-[#e6f1fd] text-[#0b4f9e]"
                          }`}
                        >
                          {label}
                        </span>
                        <span className="mt-3 font-display text-[21px] font-bold text-[#0b2859]">{plan.name}</span>
                              <span className="mt-2 flex-1 text-[15px] leading-relaxed text-[#52647a]">{plan.summary}</span>
                              <span className="mt-4 text-[14px] sm:text-[13px] text-[#52647a]">
                                From <strong className="text-[20px] font-bold text-[#0b2859]">{plan.price}</strong> per person
                              </span>
                              <span className="mt-4 flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#0b2859]/20 bg-[#f4f8fc] text-[15px] font-semibold text-[#0b2859] transition-colors duration-300 group-hover:border-[#0b2859] group-hover:bg-[#0b2859] group-hover:text-white">
                                View details
                                <ChevronRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                              </span>
                            </span>
                          </Link>
                        </Reveal>
                      </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section className="mt-12 lg:mt-20 grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="overflow-hidden rounded-b-2xl rounded-t-[220px] border border-[#d9b45c]/70 bg-white p-2 shadow-[0_24px_50px_-28px_rgba(7,26,61,0.35)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-b-lg rounded-t-[212px] bg-[#071a3d]">
                  <img
                    src="/assets/photos/hajj/umbrellas-twilight.jpg"
                    alt="The Green Dome and illuminated umbrellas of Al-Masjid an-Nabawi at twilight"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a3d]/45 via-transparent to-[#071a3d]/15"
                  />
                </div>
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
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#b8933a]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/33758803516?text=Assalamu%20alaikum%2C%20I%20would%20like%20information%20about%20Hajj%20and%20Umrah."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg sm:w-auto bg-[#0b2859] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0066cc]"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4 text-[#ecd391]" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href="tel:+33960419487"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg sm:w-auto border border-[#d4e4f7] bg-white px-5 text-[14px] font-semibold text-[#0b2859] transition-colors hover:border-[#0066cc] hover:text-[#0066cc]"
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
