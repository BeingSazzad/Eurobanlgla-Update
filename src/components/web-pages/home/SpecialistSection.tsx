"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeader";
import Reveal from "@/components/web-pages/hajj/Reveal";
import { ASSETS } from "@/Mockdata";

/** Home "About us": words on top, the team photograph full width under them. */
export default function SpecialistSection() {
  return (
    <section
      id="specialist"
      className="relative overflow-hidden py-20 text-white sm:py-24 lg:py-28"
      style={{
        backgroundImage:
          "radial-gradient(circle 560px at 88% 0%, rgba(56, 189, 248, 0.2), transparent 70%), linear-gradient(160deg, #071a3d 0%, #0b2859 55%, #0f3f8a 100%)",
      }}
    >
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow label="About us" icon={CalendarCheck} dark />
            <h2 className="mt-5 max-w-[16ch] text-balance font-display text-[36px] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[48px] lg:text-[56px]">
              Your travel agency in Paris since 2012
            </h2>
          </div>

          <div>
            <p className="max-w-[56ch] text-[17px] leading-relaxed text-[#dbeafe]">
              Flights, Hajj and Umrah, visas, tours, hotels and bus tickets, arranged by one team. You get a clear quote,
              honest advice on your papers and someone to call until you travel.
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-[#0b2859] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Read more about us
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <Reveal>
          <div className="group mt-12 overflow-hidden rounded-3xl lg:mt-16">
            <img
              src={ASSETS.specialistPhoto}
              alt="Euro Bangla Travels team of advisors inside the Paris agency"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-[center_55%] transition-transform duration-700 ease-out sm:aspect-[2/1] motion-safe:group-hover:scale-[1.02]"
            />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
