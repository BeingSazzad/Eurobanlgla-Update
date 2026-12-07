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
    <section id="packages" className="relative bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What we offer"
          icon={Plane}
          title="Everything for your journey"
          subtitle="Flights, Hajj and Umrah, and visa support from one agency."
        />

        {/* Photo-led cards: text sits on the image, whole card is the target */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {PACKAGES.slice(0, 3).map((pkg) => (
            <article
              key={pkg.id}
              className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-[#091c3a] p-6 text-white has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-[#0066cc] lg:min-h-[500px] lg:p-8"
            >
              <img
                src={pkg.image}
                alt=""
                loading="lazy"
                className={`absolute inset-0 -z-20 h-full w-full object-cover ${pkg.id === "flights" ? "object-right" : ""} transition-transform duration-700 ease-out motion-safe:group-hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071a3d] from-20% via-[#071a3d]/80 via-42% to-transparent to-65%"
              />

              <h3 className="font-display text-[26px] font-bold leading-tight lg:text-[28px]">
                {pkg.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85">
                {pkg.description}
              </p>

              <Link
                href={pkg.href}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-white/35 bg-white/10 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#091c3a] after:absolute after:inset-0 after:content-['']"
              >
                {pkg.cta}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
