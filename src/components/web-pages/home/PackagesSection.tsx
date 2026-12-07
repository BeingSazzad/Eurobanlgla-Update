"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Plane,
} from "lucide-react";
import { PACKAGES } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PackagesSection() {
  return (
    <section id="packages" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What we offer"
          icon={Plane}
          title="Everything for your journey"
          subtitle="Flights, Hajj and Umrah, visas, tours, hotels and bus tickets from one agency."
        />

        {/* Six equal cards: same frame, CTA pinned to the bottom, whole card is the target */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#1558b0]/14 bg-white shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-[#0066cc]/40 hover:shadow-panel motion-safe:hover:-translate-y-0.5"
            >
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img
                  src={pkg.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-[24px] font-bold leading-tight text-[#091c3a]">
                  {pkg.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
                  {pkg.description}
                </p>

                <Link
                  href={pkg.href}
                  className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-[15px] font-semibold text-[#0066cc] after:absolute after:inset-0 after:content-['']"
                >
                  <span className="underline decoration-[#0066cc]/30 underline-offset-4 transition-colors duration-200 group-hover:decoration-[#0066cc]">
                    {pkg.cta}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
